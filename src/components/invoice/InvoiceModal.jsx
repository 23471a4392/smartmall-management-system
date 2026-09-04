import React from 'react';
import { Printer, Store, CheckCircle2, QrCode } from 'lucide-react';
import Modal from '../common/Modal';
import { useTheme } from '../../context/ThemeContext';
import { formatCurrency, formatDateTime } from '../../utils/formatters';

export default function InvoiceModal({ order, isOpen, onClose }) {
  const { formatPrice } = useTheme();

  if (!order) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Tax Invoice Receipt" maxWidth="max-w-3xl">
      <div className="space-y-6">
        {/* Printable Area */}
        <div
          id="printable-invoice"
          className="p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl text-slate-900 dark:text-slate-100 space-y-6"
        >
          {/* Header */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-700">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-primary-600 text-white flex items-center justify-center font-black text-xl shadow-md">
                <Store size={26} />
              </div>
              <div>
                <h2 className="text-xl font-black tracking-tight">SmartMall Metropolitan Plaza</h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  1000 Grand Boulevard, Metro City, CA 90210
                </p>
                <p className="text-[11px] text-slate-400">
                  Tax Registration / GSTIN: <b>SM-MALL-9842-CA</b>
                </p>
              </div>
            </div>

            <div className="text-left sm:text-right space-y-0.5">
              <span className="bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 text-[10px] font-extrabold px-2.5 py-1 rounded-full uppercase tracking-wider">
                Official Tax Receipt
              </span>
              <p className="font-extrabold text-sm text-slate-900 dark:text-white pt-1">
                {order.orderNumber || order.id}
              </p>
              <p className="text-xs text-slate-400">
                Date: {formatDateTime(order.createdAt)}
              </p>
            </div>
          </div>

          {/* Customer & Payment Info */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs">
            <div className="space-y-1">
              <h4 className="font-extrabold uppercase text-slate-400 text-[10px] tracking-wider">
                Billed To (Customer)
              </h4>
              <p className="font-bold text-sm text-slate-900 dark:text-white">
                {order.shippingAddress?.name || order.customerName}
              </p>
              <p className="text-slate-500 dark:text-slate-400">
                {order.shippingAddress?.street}
              </p>
              <p className="text-slate-500 dark:text-slate-400">
                {order.shippingAddress?.city}, {order.shippingAddress?.state} {order.shippingAddress?.zipCode}
              </p>
              <p className="text-slate-500 dark:text-slate-400">
                Phone: {order.shippingAddress?.phone || order.customerPhone}
              </p>
            </div>

            <div className="space-y-1">
              <h4 className="font-extrabold uppercase text-slate-400 text-[10px] tracking-wider">
                Payment & Fulfillment
              </h4>
              <p className="text-slate-700 dark:text-slate-300">
                Method: <b>{order.paymentMethod}</b>
              </p>
              <p className="text-slate-700 dark:text-slate-300">
                Status:{' '}
                <span className="text-emerald-600 dark:text-emerald-400 font-bold">
                  {order.paymentStatus || 'PAID IN FULL'}
                </span>
              </p>
              <p className="text-slate-700 dark:text-slate-300">
                Delivery: <b>{order.deliveryType}</b>
              </p>
              {order.trackingInfo?.trackingNumber && (
                <p className="text-slate-500">
                  Tracking Code: <b>{order.trackingInfo.trackingNumber}</b>
                </p>
              )}
            </div>
          </div>

          {/* Itemized Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b-2 border-slate-200 dark:border-slate-700 text-slate-400 uppercase text-[10px] tracking-wider">
                  <th className="py-2.5 font-bold">Item Description</th>
                  <th className="py-2.5 font-bold">Store</th>
                  <th className="py-2.5 font-bold text-center">Qty</th>
                  <th className="py-2.5 font-bold text-right">Unit Price</th>
                  <th className="py-2.5 font-bold text-right">Total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {order.items.map((item, idx) => (
                  <tr key={idx} className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                    <td className="py-3 font-semibold text-slate-900 dark:text-white">
                      <div>{item.name}</div>
                      {(item.selectedSize || item.selectedColor) && (
                        <div className="text-[10px] text-slate-400 font-normal">
                          {item.selectedSize && `Size: ${item.selectedSize} `}
                          {item.selectedColor && `• Color: ${item.selectedColor}`}
                        </div>
                      )}
                    </td>
                    <td className="py-3 text-slate-500">{item.store}</td>
                    <td className="py-3 text-center font-bold text-slate-700 dark:text-slate-300">
                      {item.quantity}
                    </td>
                    <td className="py-3 text-right text-slate-600 dark:text-slate-300">
                      {formatPrice(item.price)}
                    </td>
                    <td className="py-3 text-right font-bold text-slate-900 dark:text-white">
                      {formatPrice(item.price * item.quantity)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Totals Calculation */}
          <div className="pt-4 border-t-2 border-slate-200 dark:border-slate-700 flex flex-col sm:flex-row justify-between items-start gap-4">
            <div className="flex items-center gap-3">
              <QrCode size={52} className="text-slate-700 dark:text-slate-300" />
              <div className="text-[10px] text-slate-400 leading-tight">
                <p>Authentic Digital Stamp</p>
                <p>SmartMall Plaza Node #14</p>
                <p>All items checked before dispatch</p>
              </div>
            </div>

            <div className="w-full sm:w-64 space-y-1.5 text-xs">
              <div className="flex justify-between text-slate-500">
                <span>Subtotal:</span>
                <span>{formatPrice(order.subtotal)}</span>
              </div>
              {order.discount > 0 && (
                <div className="flex justify-between text-rose-600">
                  <span>Discount ({order.couponCode || 'Promo'}):</span>
                  <span>-{formatPrice(order.discount)}</span>
                </div>
              )}
              <div className="flex justify-between text-slate-500">
                <span>Sales Tax (8%):</span>
                <span>{formatPrice(order.tax)}</span>
              </div>
              <div className="flex justify-between text-slate-500">
                <span>Delivery Charge:</span>
                <span>
                  {order.deliveryFee === 0 ? 'FREE' : formatPrice(order.deliveryFee)}
                </span>
              </div>
              <div className="flex justify-between font-black text-slate-900 dark:text-white text-base pt-2 border-t border-slate-200 dark:border-slate-700">
                <span>Grand Total:</span>
                <span className="text-primary-600 dark:text-primary-400">
                  {formatPrice(order.totalAmount)}
                </span>
              </div>
            </div>
          </div>

          {/* Terms */}
          <div className="text-[10px] text-slate-400 text-center pt-4 border-t border-slate-100 dark:border-slate-800">
            Thank you for shopping at SmartMall! For returns or warranty claims, present this receipt at any in-mall customer concierge desk within 30 days.
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 transition"
          >
            Close
          </button>
          <button
            type="button"
            onClick={handlePrint}
            className="px-5 py-2 text-xs font-bold bg-primary-600 hover:bg-primary-700 text-white rounded-xl shadow-md transition flex items-center gap-1.5"
          >
            <Printer size={15} />
            <span>Print Invoice</span>
          </button>
        </div>
      </div>
    </Modal>
  );
}
