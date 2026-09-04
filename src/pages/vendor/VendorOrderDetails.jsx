import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ShoppingBag,
  MapPin,
  Clock,
  Printer,
  Truck,
  CheckCircle2,
  ArrowRight,
  Play
} from 'lucide-react';
import { useOrder } from '../../context/OrderContext';
import { useTheme } from '../../context/ThemeContext';
import { useNotification } from '../../context/NotificationContext';
import InvoiceModal from '../../components/invoice/InvoiceModal';
import EmptyState from '../../components/common/EmptyState';
import { formatDateTime } from '../../utils/formatters';

export default function VendorOrderDetails() {
  const { orderId } = useParams();
  const { getOrderById, updateOrderStatus } = useOrder();
  const { formatPrice } = useTheme();
  const { showToast } = useNotification();

  const [showInvoice, setShowInvoice] = useState(false);

  const order = getOrderById(orderId);

  if (!order) {
    return (
      <div className="bg-white dark:bg-slate-800/90 rounded-3xl p-8 text-center space-y-4">
        <EmptyState
          icon="orders"
          title="Order Not Found"
          description="Could not find the requested order."
          actionText="Back to Store Orders"
          actionLink="/vendor/orders"
        />
      </div>
    );
  }

  const stages = ['Placed', 'Confirmed', 'Processing', 'Packed', 'Shipped', 'Out for Delivery', 'Delivered'];
  const currentIdx = stages.indexOf(order.status);

  const handleStatusChange = (newStatus) => {
    updateOrderStatus(order.id, newStatus);
    showToast(`Order status updated to "${newStatus}".`, 'success');
  };

  return (
    <div className="bg-white dark:bg-slate-800/90 rounded-3xl border border-slate-200 dark:border-slate-700/80 p-6 sm:p-8 space-y-8 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100 dark:border-slate-700">
        <div>
          <h1 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2">
            <ShoppingBag size={22} className="text-primary-600" />
            <span>Fulfillment Sheet #{order.orderNumber || order.id}</span>
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Customer: <b>{order.customerName}</b> • Received: {formatDateTime(order.createdAt)}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowInvoice(true)}
            className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200 transition flex items-center gap-1.5"
          >
            <Printer size={14} />
            <span>Packing Slip & Invoice</span>
          </button>
        </div>
      </div>

      {/* Status Pipeline Selector */}
      <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-700 space-y-3">
        <label className="text-xs font-bold uppercase tracking-wider text-slate-500 block">
          Current Order Lifecycle Stage:
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2">
          {stages.map((stage, idx) => {
            const isSelected = order.status === stage;
            return (
              <button
                key={stage}
                onClick={() => handleStatusChange(stage)}
                className={`py-2 px-1 rounded-xl text-[11px] font-bold transition text-center ${
                  isSelected
                    ? 'bg-primary-600 text-white shadow-md'
                    : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100'
                }`}
              >
                {stage}
              </button>
            );
          })}
        </div>
      </div>

      {/* Items Table */}
      <div className="space-y-3">
        <h3 className="font-extrabold text-sm text-slate-900 dark:text-white">
          Items to Pack & Dispatch
        </h3>

        <div className="divide-y divide-slate-100 dark:divide-slate-700/60 border border-slate-200 dark:border-slate-700 rounded-2xl p-4">
          {order.items.map((item, idx) => (
            <div key={idx} className="py-3 flex items-center justify-between text-xs">
              <div className="flex items-center gap-3">
                <img src={item.image} alt={item.name} className="w-10 h-10 rounded-xl object-cover shrink-0" />
                <div>
                  <p className="font-bold text-slate-900 dark:text-white">{item.name}</p>
                  <span className="text-[10px] text-slate-400">Qty: {item.quantity} units</span>
                </div>
              </div>
              <span className="font-black text-slate-900 dark:text-white">
                {formatPrice(item.price * item.quantity)}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Delivery Destination */}
      <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-700 text-xs space-y-1">
        <h4 className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
          <MapPin size={15} className="text-primary-600" />
          <span>Delivery Destination & Contact</span>
        </h4>
        <p className="font-semibold text-slate-800 dark:text-slate-200">{order.shippingAddress?.name}</p>
        <p className="text-slate-500">{order.shippingAddress?.street}, {order.shippingAddress?.city}, {order.shippingAddress?.state} {order.shippingAddress?.zipCode}</p>
        <p className="text-slate-500">Contact: {order.shippingAddress?.phone}</p>
      </div>

      {/* Invoice Modal */}
      {showInvoice && (
        <InvoiceModal
          order={order}
          isOpen={showInvoice}
          onClose={() => setShowInvoice(false)}
        />
      )}
    </div>
  );
}
