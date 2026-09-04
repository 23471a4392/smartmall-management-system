import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  ShoppingBag,
  Search,
  Printer,
  Truck,
  CheckCircle2,
  Clock,
  Play
} from 'lucide-react';
import { useStoreData } from '../../context/StoreDataContext';
import { useAuth } from '../../context/AuthContext';
import { useOrder } from '../../context/OrderContext';
import { useTheme } from '../../context/ThemeContext';
import { useNotification } from '../../context/NotificationContext';
import InvoiceModal from '../../components/invoice/InvoiceModal';
import EmptyState from '../../components/common/EmptyState';
import { formatDate } from '../../utils/formatters';

export default function VendorOrders() {
  const { stores } = useStoreData();
  const { currentUser } = useAuth();
  const { orders, updateOrderStatus } = useOrder();
  const { formatPrice } = useTheme();
  const { showToast } = useNotification();

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedInvoiceOrder, setSelectedInvoiceOrder] = useState(null);

  const vendorStore = stores.find(s => s.id === currentUser?.storeId || s.vendorId === currentUser?.id) || stores[0];

  const vendorOrders = orders.filter(o =>
    o.items.some(i => i.storeId === vendorStore?.id || i.store === vendorStore?.name)
  );

  const filteredOrders = useMemo(() => {
    return vendorOrders.filter((order) => {
      const matchesSearch =
        order.orderNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
        order.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        order.items.some(i => i.name.toLowerCase().includes(searchQuery.toLowerCase()));

      const matchesStatus =
        statusFilter === 'all' || order.status.toLowerCase() === statusFilter.toLowerCase();

      return matchesSearch && matchesStatus;
    });
  }, [vendorOrders, searchQuery, statusFilter]);

  const stages = ['Placed', 'Confirmed', 'Processing', 'Packed', 'Shipped', 'Out for Delivery', 'Delivered'];

  const handleAdvanceStatus = (order) => {
    const idx = stages.indexOf(order.status);
    if (idx >= 0 && idx < stages.length - 1) {
      const nextStatus = stages[idx + 1];
      updateOrderStatus(order.id, nextStatus);
      showToast(`Order #${order.orderNumber} advanced to "${nextStatus}"!`, 'success');
    }
  };

  return (
    <div className="bg-white dark:bg-slate-800/90 rounded-3xl border border-slate-200 dark:border-slate-700/80 p-6 sm:p-8 space-y-6 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100 dark:border-slate-700">
        <div>
          <h1 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2">
            <ShoppingBag size={22} className="text-primary-600" />
            <span>Store Order Fulfillment ({vendorOrders.length})</span>
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Advance order status, mark items as packed, dispatch to mall courier fleet.
          </p>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="relative w-full sm:w-80">
          <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search orders by customer or ID..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl pl-9 pr-3.5 py-2 text-xs text-slate-900 dark:text-white outline-none focus:border-primary-500"
          />
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto pb-2 sm:pb-0">
          {['all', 'placed', 'confirmed', 'processing', 'packed', 'shipped', 'out for delivery', 'delivered', 'cancelled'].map((st) => (
            <button
              key={st}
              onClick={() => setStatusFilter(st)}
              className={`px-3 py-1.5 rounded-xl text-[11px] font-bold capitalize whitespace-nowrap transition ${
                statusFilter === st
                  ? 'bg-primary-600 text-white shadow-sm'
                  : 'bg-slate-100 dark:bg-slate-700/60 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* Orders Table */}
      {filteredOrders.length > 0 ? (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-100 dark:border-slate-700 text-slate-400 uppercase text-[10px] tracking-wider">
                <th className="py-3 font-bold">Order Number</th>
                <th className="py-3 font-bold">Customer</th>
                <th className="py-3 font-bold">Item Count</th>
                <th className="py-3 font-bold">Date</th>
                <th className="py-3 font-bold">Total</th>
                <th className="py-3 font-bold">Status</th>
                <th className="py-3 font-bold text-right">Fulfillment Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-700/60">
              {filteredOrders.map((order) => {
                const idx = stages.indexOf(order.status);
                const hasNext = idx >= 0 && idx < stages.length - 1 && order.status !== 'Cancelled';

                return (
                  <tr key={order.id} className="hover:bg-slate-50 dark:hover:bg-slate-700/40 transition">
                    <td className="py-4 font-black text-slate-900 dark:text-white">
                      <Link to={`/vendor/orders/${order.id}`} className="hover:text-primary-600">
                        {order.orderNumber || order.id}
                      </Link>
                    </td>

                    <td className="py-4 font-medium text-slate-800 dark:text-slate-200">
                      {order.customerName}
                    </td>

                    <td className="py-4 text-slate-600 dark:text-slate-400">
                      {order.items.length} item(s)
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
                            : 'bg-primary-100 text-primary-800 dark:bg-primary-950 dark:text-primary-300'
                        }`}
                      >
                        {order.status}
                      </span>
                    </td>

                    <td className="py-4 text-right space-x-2">
                      {hasNext && (
                        <button
                          onClick={() => handleAdvanceStatus(order)}
                          className="px-2.5 py-1.5 rounded-xl bg-primary-600 hover:bg-primary-700 text-white font-bold transition text-[11px] inline-flex items-center gap-1 shadow-sm"
                          title={`Advance to ${stages[idx + 1]}`}
                        >
                          <Play size={11} />
                          <span>Advance ({stages[idx + 1]})</span>
                        </button>
                      )}

                      <button
                        onClick={() => setSelectedInvoiceOrder(order)}
                        className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-700 transition"
                        title="Print Invoice"
                      >
                        <Printer size={14} />
                      </button>

                      <Link
                        to={`/vendor/orders/${order.id}`}
                        className="p-1.5 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 font-bold transition"
                      >
                        Details
                      </Link>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      ) : (
        <EmptyState
          icon="orders"
          title="No Orders Found"
          description="No orders match your filter criteria."
          actionText="Clear Filter"
          onActionClick={() => {
            setSearchQuery('');
            setStatusFilter('all');
          }}
        />
      )}

      {/* Invoice Modal */}
      {selectedInvoiceOrder && (
        <InvoiceModal
          order={selectedInvoiceOrder}
          isOpen={!!selectedInvoiceOrder}
          onClose={() => setSelectedInvoiceOrder(null)}
        />
      )}
    </div>
  );
}
