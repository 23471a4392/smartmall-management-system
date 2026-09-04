import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  FileText,
  Search,
  Filter,
  CheckCircle2,
  Clock,
  Truck,
  ArrowRight,
  Printer,
  RotateCcw,
  XCircle,
  HelpCircle,
  AlertCircle
} from 'lucide-react';
import { useOrder } from '../../context/OrderContext';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { useNotification } from '../../context/NotificationContext';
import { useMallOperations } from '../../context/MallOperationsContext';
import { formatDateTime } from '../../utils/formatters';
import InvoiceModal from '../../components/invoice/InvoiceModal';
import Modal from '../../components/common/Modal';

export default function CustomerOrders() {
  const { currentUser } = useAuth();
  const { getOrdersByCustomer, cancelOrder } = useOrder();
  const { formatPrice } = useTheme();
  const { showToast } = useNotification();
  const { reportOrderCancellation, sendDepartmentNotification } = useMallOperations();

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedInvoiceOrder, setSelectedInvoiceOrder] = useState(null);
  const [orderToCancel, setOrderToCancel] = useState(null);
  const [orderToReturn, setOrderToReturn] = useState(null);
  const [returnReason, setReturnReason] = useState('Size/Fit issue');

  const customerOrders = getOrdersByCustomer(currentUser?.id || 'usr-customer-001');

  // Filtered Orders
  const filteredOrders = useMemo(() => {
    return customerOrders.filter((order) => {
      const matchesSearch =
        order.orderNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
        order.items.some(i => i.name.toLowerCase().includes(searchQuery.toLowerCase())) ||
        (order.id && order.id.toLowerCase().includes(searchQuery.toLowerCase()));

      const matchesStatus =
        statusFilter === 'all' || order.status.toLowerCase() === statusFilter.toLowerCase();

      return matchesSearch && matchesStatus;
    });
  }, [customerOrders, searchQuery, statusFilter]);

  const handleConfirmCancel = () => {
    if (orderToCancel) {
      cancelOrder(orderToCancel.id, 'Cancelled by user request');
      reportOrderCancellation(
        orderToCancel.orderNumber || orderToCancel.id,
        orderToCancel.customerName || currentUser?.name || 'Customer',
        orderToCancel.totalAmount || 0
      );
      showToast(`Order #${orderToCancel.orderNumber} has been cancelled. Staff and cashier alerted.`, 'info', 'Order Cancelled');
      setOrderToCancel(null);
    }
  };

  const handleConfirmReturn = () => {
    if (orderToReturn) {
      sendDepartmentNotification({
        targetRole: 'store_sales',
        title: 'Customer Product Return Request',
        message: `Customer ${orderToReturn.customerName || 'Customer'} requested return for Order #${orderToReturn.orderNumber} (${returnReason})`,
        module: 'Store Sales',
        customerName: orderToReturn.customerName || currentUser?.name || 'Customer',
        referenceId: orderToReturn.orderNumber || orderToReturn.id,
        priority: 'High',
        link: '/staff/store',
        type: 'refund'
      });

      sendDepartmentNotification({
        targetRole: 'cashier',
        title: 'Refund Processing Requested',
        message: `Return request on Order #${orderToReturn.orderNumber} requires refund authorization of $${orderToReturn.totalAmount}`,
        module: 'Cashier & Till',
        customerName: orderToReturn.customerName || currentUser?.name || 'Customer',
        referenceId: orderToReturn.orderNumber || orderToReturn.id,
        priority: 'High',
        link: '/staff/cashier',
        type: 'refund'
      });

      sendDepartmentNotification({
        targetRole: 'customer',
        title: 'Return Request Submitted',
        message: `Your return request for #${orderToReturn.orderNumber} has been submitted. Store staff has been notified.`,
        module: 'Store Sales',
        customerName: orderToReturn.customerName || currentUser?.name || 'Customer',
        referenceId: orderToReturn.orderNumber || orderToReturn.id,
        priority: 'Medium',
        link: '/customer/orders',
        type: 'refund'
      });

      showToast(`Return request submitted for Order #${orderToReturn.orderNumber}! Store staff notified.`, 'success', 'Return Initiated');
      setOrderToReturn(null);
    }
  };

  return (
    <div className="bg-[#242424] rounded-2xl border border-[#383838] p-5 sm:p-7 space-y-6 shadow-xl text-[#F5F5F5]">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#333333]">
        <div>
          <h1 className="text-xl font-black text-[#F5F5F5] flex items-center gap-2">
            <FileText size={20} className="text-[#D4AF37]" />
            <span>Order History & Active Deliveries</span>
          </h1>
          <p className="text-xs text-[#888888] mt-0.5">
            Track fulfillment lifecycle, request returns, and download tax invoices.
          </p>
        </div>

        <span className="bg-[#1C1C1C] text-[#D4AF37] border border-[#C9A227]/40 font-bold text-xs px-3 py-1 rounded-full self-start sm:self-center">
          {filteredOrders.length} Orders
        </span>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="relative w-full sm:w-72">
          <Search size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#888888]" />
          <input
            type="text"
            placeholder="Search by Order # or item..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-[#1C1C1C] border border-[#383838] rounded-xl pl-9 pr-3.5 py-2 text-xs text-[#F5F5F5] outline-none focus:border-[#C9A227]/70 transition"
          />
        </div>

        {/* Status Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto pb-2 sm:pb-0">
          {['all', 'placed', 'confirmed', 'processing', 'packed', 'shipped', 'out for delivery', 'delivered', 'cancelled'].map((st) => (
            <button
              key={st}
              onClick={() => setStatusFilter(st)}
              className={`px-3 py-1.5 rounded-xl text-[11px] font-bold capitalize whitespace-nowrap transition ${
                statusFilter === st
                  ? 'bg-gradient-to-r from-[#C9A227] to-[#D4AF37] text-[#121212] shadow-gold font-black'
                  : 'bg-[#1C1C1C] text-[#B8B8B8] border border-[#333333] hover:text-[#F5F5F5]'
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* Orders Cards List */}
      {filteredOrders.length > 0 ? (
        <div className="space-y-4">
          {filteredOrders.map((order) => {
            const canCancel = ['Placed', 'Confirmed', 'Processing'].includes(order.status);
            const canReturn = order.status === 'Delivered';

            return (
              <div
                key={order.id}
                className="p-4 sm:p-5 rounded-2xl bg-[#1C1C1C] border border-[#333333] hover:border-[#C9A227]/40 space-y-4 transition shadow-sm"
              >
                {/* Order Top Bar */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-[#2B2B2B]">
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-2">
                      <Link
                        to={`/customer/orders/${order.id}`}
                        className="font-extrabold text-sm text-[#F5F5F5] hover:text-[#D4AF37] transition"
                      >
                        Order #{order.orderNumber || order.id}
                      </Link>
                    </div>
                    <span className="text-[11px] text-[#888888] block">
                      Placed on {formatDateTime(order.createdAt)}
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase ${
                        order.status === 'Delivered'
                          ? 'bg-emerald-950/70 text-emerald-400 border border-emerald-800/50'
                          : order.status === 'Cancelled'
                          ? 'bg-rose-950/70 text-rose-400 border border-rose-800/50'
                          : 'bg-[#242424] text-[#D4AF37] border border-[#C9A227]/40'
                      }`}
                    >
                      {order.status}
                    </span>

                    <span className="font-black text-[#D4AF37] text-sm">
                      {formatPrice(order.totalAmount)}
                    </span>
                  </div>
                </div>

                {/* Items preview */}
                <div className="space-y-2">
                  {order.items.map((item, i) => (
                    <div key={i} className="flex items-center justify-between text-xs">
                      <div className="flex items-center gap-3 truncate">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-10 h-10 rounded-xl object-cover bg-[#242424] shrink-0"
                        />
                        <div className="truncate">
                          <p className="font-bold text-[#F5F5F5] truncate">{item.name}</p>
                          <span className="text-[10px] text-[#888888]">{item.store} • Qty: {item.quantity}</span>
                        </div>
                      </div>
                      <span className="font-semibold text-[#F5F5F5] shrink-0">
                        {formatPrice(item.price * item.quantity)}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Bottom Actions */}
                <div className="pt-3 border-t border-[#2B2B2B] flex flex-wrap items-center justify-between gap-3 text-xs">
                  <span className="text-[#888888] text-[11px] truncate max-w-xs">
                    Delivery: <b className="text-[#B8B8B8]">{order.deliveryType}</b>
                  </span>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setSelectedInvoiceOrder(order)}
                      className="px-3 py-1.5 rounded-xl border border-[#383838] hover:bg-[#2B2B2B] font-bold transition flex items-center gap-1 text-[#B8B8B8] hover:text-[#F5F5F5]"
                    >
                      <Printer size={13} />
                      <span>Invoice</span>
                    </button>

                    <Link
                      to={`/customer/orders/${order.id}/track`}
                      className="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-[#C9A227] to-[#D4AF37] hover:from-[#B38E1E] hover:to-[#C9A227] text-[#121212] font-black transition flex items-center gap-1 shadow-gold text-xs"
                    >
                      <Truck size={13} />
                      <span>Live Track</span>
                    </Link>

                    <Link
                      to={`/customer/orders/${order.id}`}
                      className="px-3 py-1.5 rounded-xl bg-[#242424] hover:bg-[#2B2B2B] text-[#F5F5F5] border border-[#383838] font-bold transition text-xs"
                    >
                      Details
                    </Link>

                    {canCancel && (
                      <button
                        onClick={() => setOrderToCancel(order)}
                        className="px-3 py-1.5 rounded-xl text-rose-400 hover:bg-rose-950/30 border border-rose-800/40 font-bold transition"
                      >
                        Cancel
                      </button>
                    )}

                    {canReturn && (
                      <button
                        onClick={() => setOrderToReturn(order)}
                        className="px-3 py-1.5 rounded-xl text-[#D4AF37] hover:bg-[#242424] border border-[#C9A227]/40 font-bold transition flex items-center gap-1"
                      >
                        <RotateCcw size={12} />
                        <span>Return / Refund</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="text-center py-12 text-xs text-[#888888]">
          No orders found matching this filter.
        </div>
      )}

      {/* Invoice Modal */}
      {selectedInvoiceOrder && (
        <InvoiceModal
          order={selectedInvoiceOrder}
          isOpen={!!selectedInvoiceOrder}
          onClose={() => setSelectedInvoiceOrder(null)}
        />
      )}

      {/* Cancel Order Modal */}
      {orderToCancel && (
        <Modal
          isOpen={!!orderToCancel}
          onClose={() => setOrderToCancel(null)}
          title="Cancel Order Confirmation"
          size="sm"
        >
          <div className="space-y-4 text-xs">
            <div className="p-3.5 rounded-xl bg-rose-950/40 border border-rose-800/50 flex items-start gap-3">
              <AlertCircle size={18} className="text-rose-400 shrink-0 mt-0.5" />
              <div>
                <h4 className="font-bold text-rose-300">Are you sure you want to cancel?</h4>
                <p className="text-[#888888] mt-1 text-[11px]">
                  Order #{orderToCancel.orderNumber} will be cancelled immediately. Store sales staff and cashier will be alerted for inventory return and refund processing.
                </p>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setOrderToCancel(null)}
                className="px-4 py-2 rounded-xl bg-[#1C1C1C] border border-[#383838] text-[#B8B8B8] font-bold text-xs"
              >
                Keep Order
              </button>
              <button
                onClick={handleConfirmCancel}
                className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs transition"
              >
                Confirm Cancellation
              </button>
            </div>
          </div>
        </Modal>
      )}

      {/* Return Request Modal */}
      {orderToReturn && (
        <Modal
          isOpen={!!orderToReturn}
          onClose={() => setOrderToReturn(null)}
          title={`Return Request — Order #${orderToReturn.orderNumber}`}
          size="sm"
        >
          <div className="space-y-4 text-xs">
            <p className="text-[#888888]">
              Select a reason for requesting a return on Order #{orderToReturn.orderNumber} (${formatPrice(orderToReturn.totalAmount)}):
            </p>

            <div>
              <label className="block text-[11px] font-bold text-[#F5F5F5] uppercase tracking-wider mb-1">
                Return Reason
              </label>
              <select
                value={returnReason}
                onChange={(e) => setReturnReason(e.target.value)}
                className="w-full bg-[#1C1C1C] border border-[#383838] text-[#F5F5F5] p-2.5 rounded-xl text-xs outline-none"
              >
                <option value="Size/Fit issue">Size or fit issue</option>
                <option value="Item not as described">Item not as described</option>
                <option value="Defective or damaged">Defective or damaged item</option>
                <option value="Changed mind">Changed mind</option>
                <option value="Wrong item delivered">Wrong item delivered</option>
              </select>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setOrderToReturn(null)}
                className="px-4 py-2 rounded-xl bg-[#1C1C1C] border border-[#383838] text-[#B8B8B8] font-bold text-xs"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmReturn}
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#C9A227] to-[#D4AF37] text-[#121212] font-black text-xs transition shadow-gold"
              >
                Submit Return Request
              </button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
