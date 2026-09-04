import React, { useState } from 'react';
import { useLocation, useParams, Link } from 'react-router-dom';
import { CheckCircle2, ShoppingBag, Truck, Printer, ArrowRight, MapPin, Store } from 'lucide-react';
import { useOrder } from '../../context/OrderContext';
import { useTheme } from '../../context/ThemeContext';
import InvoiceModal from '../../components/invoice/InvoiceModal';
import { formatDateTime } from '../../utils/formatters';

export default function OrderConfirmation() {
  const { orderId } = useParams();
  const location = useLocation();
  const { getOrderById } = useOrder();
  const { formatPrice } = useTheme();

  const [showInvoice, setShowInvoice] = useState(false);

  const order = location.state?.order || getOrderById(orderId) || {
    id: orderId || 'ORD-94821',
    orderNumber: 'SM-2024-94821',
    createdAt: new Date().toISOString(),
    items: [],
    totalAmount: 347.24,
    deliveryType: 'Express Delivery (2 Hours)',
    paymentMethod: 'Credit Card (Visa ending in 4242)'
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-12 space-y-8 animate-slide-up">
      {/* Success Badge & Header */}
      <div className="text-center space-y-3">
        <div className="w-16 h-16 rounded-3xl bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto shadow-xl shadow-emerald-500/20">
          <CheckCircle2 size={36} />
        </div>
        <h1 className="text-3xl font-black text-slate-900 dark:text-white">
          Order Successfully Placed!
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-md mx-auto">
          Thank you for shopping at SmartMall! Your order <b>{order.orderNumber || order.id}</b> has been received and sent to the merchants for preparation.
        </p>
      </div>

      {/* Order Info Card */}
      <div className="bg-white dark:bg-slate-800/90 rounded-3xl border border-slate-200 dark:border-slate-700/80 p-6 sm:p-8 space-y-6 shadow-xl">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-slate-100 dark:border-slate-700 text-xs">
          <div>
            <span className="text-slate-400 block text-[10px] uppercase font-bold">Order Number</span>
            <span className="font-extrabold text-base text-slate-900 dark:text-white">
              {order.orderNumber || order.id}
            </span>
          </div>
          <div>
            <span className="text-slate-400 block text-[10px] uppercase font-bold">Date & Time</span>
            <span className="font-semibold text-slate-700 dark:text-slate-300">
              {formatDateTime(order.createdAt)}
            </span>
          </div>
          <div>
            <span className="text-slate-400 block text-[10px] uppercase font-bold">Payment Method</span>
            <span className="font-semibold text-slate-700 dark:text-slate-300">
              {order.paymentMethod}
            </span>
          </div>
        </div>

        {/* Ordered items preview */}
        <div className="space-y-3">
          <h3 className="font-bold text-xs uppercase tracking-wider text-slate-400">
            Items in this Delivery
          </h3>
          <div className="divide-y divide-slate-100 dark:divide-slate-700/50">
            {order.items.map((item, idx) => (
              <div key={idx} className="py-3 flex items-center justify-between gap-3 text-xs">
                <div className="flex items-center gap-3 truncate">
                  <img src={item.image} alt={item.name} className="w-10 h-10 rounded-xl object-cover shrink-0" />
                  <div className="truncate">
                    <p className="font-bold text-slate-900 dark:text-white truncate">{item.name}</p>
                    <span className="text-[10px] text-slate-400">{item.store} • Qty: {item.quantity}</span>
                  </div>
                </div>
                <span className="font-black text-slate-900 dark:text-white shrink-0">
                  {formatPrice(item.price * item.quantity)}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Totals */}
        <div className="pt-4 border-t border-slate-100 dark:border-slate-700 flex justify-between items-center text-sm">
          <span className="font-bold text-slate-600 dark:text-slate-300">Total Paid:</span>
          <span className="text-xl font-black text-primary-600 dark:text-primary-400">
            {formatPrice(order.totalAmount)}
          </span>
        </div>

        {/* Actions */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
          <button
            onClick={() => setShowInvoice(true)}
            className="p-3 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 transition flex items-center justify-center gap-1.5"
          >
            <Printer size={15} />
            <span>Download Invoice</span>
          </button>

          <Link
            to={`/customer/orders/${order.id}/track`}
            className="p-3 rounded-xl bg-primary-600 hover:bg-primary-700 text-white text-xs font-bold transition flex items-center justify-center gap-1.5 shadow-md shadow-primary-600/20"
          >
            <Truck size={15} />
            <span>Live Order Tracking</span>
          </Link>

          <Link
            to="/products"
            className="p-3 rounded-xl bg-slate-900 dark:bg-slate-100 hover:bg-black dark:hover:bg-white text-white dark:text-slate-900 text-xs font-bold transition flex items-center justify-center gap-1.5"
          >
            <span>Continue Shopping</span>
            <ArrowRight size={14} />
          </Link>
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
