import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  ShoppingBag,
  Search,
  Printer,
  Trash2,
  CheckCircle2,
  XCircle,
  Play,
  RotateCcw
} from 'lucide-react';
import { useOrder } from '../../context/OrderContext';
import { useTheme } from '../../context/ThemeContext';
import { useNotification } from '../../context/NotificationContext';
import InvoiceModal from '../../components/invoice/InvoiceModal';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import { formatDate } from '../../utils/formatters';

export default function AdminOrders() {
  const { orders, updateOrderStatus, cancelOrder } = useOrder();
  const { formatPrice } = useTheme();
  const { showToast } = useNotification();

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedInvoiceOrder, setSelectedInvoiceOrder] = useState(null);
  const [orderToCancel, setOrderToCancel] = useState(null);

  const stages = ['Placed', 'Confirmed', 'Processing', 'Packed', 'Shipped', 'Out for Delivery', 'Delivered'];

  const filtered = useMemo(() => {
    return orders.filter((o) => {
      const matchesSearch =
        o.orderNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
        o.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        o.items.some(i => i.store.toLowerCase().includes(searchQuery.toLowerCase()) || i.name.toLowerCase().includes(searchQuery.toLowerCase()));

      const matchesStatus = statusFilter === 'all' || o.status.toLowerCase() === statusFilter.toLowerCase();
      return matchesSearch && matchesStatus;
    });
  }, [orders, searchQuery, statusFilter]);

  const handleAdvance = (order) => {
    const idx = stages.indexOf(order.status);
    if (idx >= 0 && idx < stages.length - 1) {
      const next = stages[idx + 1];
      updateOrderStatus(order.id, next);
      showToast(`Advanced Order #${order.orderNumber} to "${next}".`, 'info');
    }
  };

  const handleConfirmCancel = () => {
    if (orderToCancel) {
      cancelOrder(orderToCancel.id, 'Administrative cancellation');
      showToast(`Order #${orderToCancel.orderNumber} cancelled by admin.`, 'info');
      setOrderToCancel(null);
    }
  };

  return (
    <div className="bg-white dark:bg-slate-800/90 rounded-3xl border border-slate-200 dark:border-slate-700/80 p-6 sm:p-8 space-y-6 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100 dark:border-slate-700">
        <div>
          <h1 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2">
            <ShoppingBag size={22} className="text-purple-600" />
            <span>Mall-Wide Orders & Deliveries ({orders.length})</span>
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Supervise fulfillment pipelines across all tenant boutiques and dispatch couriers.
          </p>
        </div>

        <span className="bg-purple-50 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 font-bold text-xs px-3.5 py-1.5 rounded-full border border-purple-200 dark:border-purple-800 self-start sm:self-center">
          {filtered.length} Orders
        </span>
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="relative w-full sm:w-80">
          <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search orders, shoppers, stores..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl pl-9 pr-3.5 py-2 text-xs text-slate-900 dark:text-white outline-none focus:border-purple-500"
          />
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto pb-2 sm:pb-0">
          {['all', 'placed', 'confirmed', 'processing', 'packed', 'shipped', 'out for delivery', 'delivered', 'cancelled'].map((st) => (
            <button
              key={st}
              onClick={() => setStatusFilter(st)}
              className={`px-3 py-1.5 rounded-xl text-[11px] font-bold capitalize whitespace-nowrap transition ${
                statusFilter === st
                  ? 'bg-purple-600 text-white shadow-sm'
                  : 'bg-slate-100 dark:bg-slate-700/60 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-slate-100 dark:border-slate-700 text-slate-400 uppercase text-[10px] tracking-wider">
              <th className="py-3 font-bold">Order #</th>
              <th className="py-3 font-bold">Shopper</th>
              <th className="py-3 font-bold">Boutique Store</th>
              <th className="py-3 font-bold">Date</th>
              <th className="py-3 font-bold">Total</th>
              <th className="py-3 font-bold">Status</th>
              <th className="py-3 font-bold text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-700/60">
            {filtered.map((order) => {
              const idx = stages.indexOf(order.status);
              const hasNext = idx >= 0 && idx < stages.length - 1 && order.status !== 'Cancelled';

              return (
                <tr key={order.id} className="hover:bg-slate-50 dark:hover:bg-slate-700/40 transition">
                  <td className="py-4 font-black text-slate-900 dark:text-white">
                    {order.orderNumber || order.id}
                  </td>
                  <td className="py-4 text-slate-800 dark:text-slate-200 font-medium">
                    {order.customerName}
                  </td>
                  <td className="py-4 text-purple-600 dark:text-purple-400 font-bold">
                    {order.items[0]?.store}
                  </td>
                  <td className="py-4 text-slate-500">{formatDate(order.createdAt)}</td>
                  <td className="py-4 font-black text-slate-900 dark:text-white">
                    {formatPrice(order.totalAmount)}
                  </td>
                  <td className="py-4">
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase ${
                        order.status === 'Delivered'
                          ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                          : order.status === 'Cancelled'
                          ? 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'
                          : 'bg-purple-100 text-purple-800 dark:bg-purple-950 dark:text-purple-300'
                      }`}
                    >
                      {order.status}
                    </span>
                  </td>

                  <td className="py-4 text-right space-x-1.5">
                    {hasNext && (
                      <button
                        onClick={() => handleAdvance(order)}
                        className="px-2.5 py-1 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-bold transition text-[11px] inline-flex items-center gap-1 shadow-sm"
                      >
                        <Play size={11} />
                        <span>Advance</span>
                      </button>
                    )}

                    <button
                      onClick={() => setSelectedInvoiceOrder(order)}
                      className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-700 transition"
                      title="Inspect Invoice"
                    >
                      <Printer size={14} />
                    </button>

                    {order.status !== 'Cancelled' && (
                      <button
                        onClick={() => setOrderToCancel(order)}
                        className="p-1.5 rounded-lg text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition"
                        title="Cancel Order"
                      >
                        <XCircle size={14} />
                      </button>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Invoice Modal */}
      {selectedInvoiceOrder && (
        <InvoiceModal
          order={selectedInvoiceOrder}
          isOpen={!!selectedInvoiceOrder}
          onClose={() => setSelectedInvoiceOrder(null)}
        />
      )}

      {/* Cancel Dialog */}
      {orderToCancel && (
        <ConfirmDialog
          isOpen={!!orderToCancel}
          onClose={() => setOrderToCancel(null)}
          onConfirm={handleConfirmCancel}
          title={`Administrative Cancellation of Order #${orderToCancel.orderNumber}`}
          message="Are you sure you want to cancel this order? This will mark it as cancelled across both customer and vendor portals."
          confirmText="Yes, Cancel Order"
          isDestructive={true}
        />
      )}
    </div>
  );
}
