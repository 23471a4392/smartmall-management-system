import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  FileText,
  Truck,
  MapPin,
  CreditCard,
  Printer,
  RotateCcw,
  CheckCircle2,
  Clock,
  Store,
  ArrowRight,
  ShieldCheck
} from 'lucide-react';
import { useOrder } from '../../context/OrderContext';
import { useTheme } from '../../context/ThemeContext';
import { useNotification } from '../../context/NotificationContext';
import InvoiceModal from '../../components/invoice/InvoiceModal';
import EmptyState from '../../components/common/EmptyState';
import Breadcrumb from '../../components/common/Breadcrumb';
import { formatDateTime } from '../../utils/formatters';

export default function CustomerOrderDetails() {
  const { orderId } = useParams();
  const { getOrderById, cancelOrder } = useOrder();
  const { formatPrice } = useTheme();
  const { showToast } = useNotification();
  const navigate = useNavigate();

  const [showInvoice, setShowInvoice] = useState(false);

  const order = getOrderById(orderId);

  if (!order) {
    return (
      <div className="bg-white dark:bg-slate-800/90 rounded-3xl p-8 text-center space-y-4">
        <EmptyState
          icon="orders"
          title="Order Not Found"
          description="Could not find details for the specified order reference."
          actionText="Back to Orders"
          actionLink="/customer/orders"
        />
      </div>
    );
  }

  const canCancel = ['Placed', 'Confirmed', 'Processing'].includes(order.status);

  return (
    <div className="bg-white dark:bg-slate-800/90 rounded-3xl border border-slate-200 dark:border-slate-700/80 p-6 sm:p-8 space-y-8 shadow-sm">
      {/* Top Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100 dark:border-slate-700">
        <div className="space-y-1">
          <div className="flex items-center gap-3">
            <h1 className="text-xl font-black text-slate-900 dark:text-white">
              Order #{order.orderNumber || order.id}
            </h1>
            <span
              className={`px-3 py-0.5 rounded-full text-[10px] font-extrabold uppercase ${
                order.status === 'Delivered'
                  ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                  : order.status === 'Cancelled'
                  ? 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'
                  : 'bg-primary-100 text-primary-800 dark:bg-primary-950 dark:text-primary-300'
              }`}
            >
              {order.status}
            </span>
          </div>
          <p className="text-xs text-slate-400">
            Placed on {formatDateTime(order.createdAt)}
          </p>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-center">
          <button
            onClick={() => setShowInvoice(true)}
            className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200 transition flex items-center gap-1.5"
          >
            <Printer size={14} />
            <span>Print Tax Invoice</span>
          </button>

          <Link
            to={`/customer/orders/${order.id}/track`}
            className="px-4 py-2 rounded-xl bg-primary-600 hover:bg-primary-700 text-white text-xs font-bold transition flex items-center gap-1.5 shadow-md shadow-primary-600/20"
          >
            <Truck size={14} />
            <span>Live Tracking</span>
          </Link>
        </div>
      </div>

      {/* Items Section */}
      <div className="space-y-4">
        <h3 className="font-extrabold text-sm text-slate-900 dark:text-white">
          Order Items ({order.items.length})
        </h3>

        <div className="divide-y divide-slate-100 dark:divide-slate-700/60 border border-slate-200 dark:border-slate-700/80 rounded-2xl p-4 bg-slate-50/50 dark:bg-slate-900/30">
          {order.items.map((item, idx) => (
            <div key={idx} className="py-3.5 first:pt-0 last:pb-0 flex items-center justify-between gap-4 text-xs">
              <div className="flex items-center gap-3.5 truncate">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-12 h-12 rounded-xl object-cover bg-white dark:bg-slate-800 shrink-0"
                />
                <div className="truncate space-y-0.5">
                  <Link
                    to={`/products/${item.id}`}
                    className="font-bold text-slate-900 dark:text-white hover:text-primary-600 transition block truncate"
                  >
                    {item.name}
                  </Link>
                  <span className="text-[10px] text-slate-400 block">
                    Boutique: <b>{item.store}</b> • Quantity: <b>{item.quantity}</b>
                  </span>
                  {(item.selectedSize || item.selectedColor) && (
                    <span className="text-[10px] text-slate-500">
                      {item.selectedSize && `Size: ${item.selectedSize} `}
                      {item.selectedColor && `• Color: ${item.selectedColor}`}
                    </span>
                  )}
                </div>
              </div>

              <div className="text-right font-black text-slate-900 dark:text-white text-sm shrink-0">
                {formatPrice(item.price * item.quantity)}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Breakdown Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
        {/* Shipping & Payment summary */}
        <div className="space-y-4">
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-700 text-xs space-y-2">
            <h4 className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
              <MapPin size={15} className="text-primary-600" />
              <span>Delivery Address</span>
            </h4>
            <p className="font-semibold text-slate-800 dark:text-slate-200">{order.shippingAddress?.name}</p>
            <p className="text-slate-500">{order.shippingAddress?.street}</p>
            <p className="text-slate-500">{order.shippingAddress?.city}, {order.shippingAddress?.state} {order.shippingAddress?.zipCode}</p>
            <p className="text-slate-500">Phone: {order.shippingAddress?.phone}</p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-700 text-xs space-y-1">
            <h4 className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
              <CreditCard size={15} className="text-primary-600" />
              <span>Payment Information</span>
            </h4>
            <p className="text-slate-600 dark:text-slate-300">Method: <b>{order.paymentMethod}</b></p>
            <p className="text-emerald-600 font-bold">Status: Simulated Payment Cleared</p>
          </div>
        </div>

        {/* Cost summary table */}
        <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-700 text-xs space-y-3 flex flex-col justify-between">
          <h4 className="font-bold text-slate-900 dark:text-white">Price Breakdown</h4>

          <div className="space-y-2">
            <div className="flex justify-between text-slate-600 dark:text-slate-400">
              <span>Items Subtotal:</span>
              <span className="font-semibold text-slate-900 dark:text-white">{formatPrice(order.subtotal)}</span>
            </div>

            {order.discount > 0 && (
              <div className="flex justify-between text-rose-600 dark:text-rose-400 font-semibold">
                <span>Voucher Discount:</span>
                <span>-{formatPrice(order.discount)}</span>
              </div>
            )}

            <div className="flex justify-between text-slate-600 dark:text-slate-400">
              <span>Estimated Sales Tax (8%):</span>
              <span className="font-semibold text-slate-900 dark:text-white">{formatPrice(order.tax)}</span>
            </div>

            <div className="flex justify-between text-slate-600 dark:text-slate-400">
              <span>Fulfillment & Delivery:</span>
              <span className="font-semibold text-slate-900 dark:text-white">
                {order.deliveryFee === 0 ? <b className="text-emerald-600">FREE</b> : formatPrice(order.deliveryFee)}
              </span>
            </div>
          </div>

          <div className="flex justify-between font-black text-slate-900 dark:text-white text-base pt-3 border-t border-slate-200 dark:border-slate-700">
            <span>Total Paid:</span>
            <span className="text-primary-600 dark:text-primary-400">{formatPrice(order.totalAmount)}</span>
          </div>
        </div>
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
