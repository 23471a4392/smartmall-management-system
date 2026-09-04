import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ShoppingBag,
  Trash2,
  Tag,
  ArrowRight,
  Truck,
  Package,
  ShieldCheck,
  CheckCircle2,
  X,
  Store
} from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useTheme } from '../../context/ThemeContext';
import { useNotification } from '../../context/NotificationContext';
import EmptyState from '../../components/common/EmptyState';
import Breadcrumb from '../../components/common/Breadcrumb';

export default function CustomerCart() {
  const {
    cartItems,
    totalItemsCount,
    appliedCoupon,
    deliveryType,
    setDeliveryType,
    subtotal,
    discountAmount,
    tax,
    deliveryFee,
    totalAmount,
    updateQuantity,
    removeFromCart,
    clearCart,
    applyCoupon,
    removeCoupon
  } = useCart();

  const { formatPrice } = useTheme();
  const { showToast } = useNotification();
  const navigate = useNavigate();

  const [couponInput, setCouponInput] = useState('');

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    if (!couponInput.trim()) return;

    const res = applyCoupon(couponInput);
    if (res.success) {
      showToast(res.message, 'success', 'Coupon Applied');
      setCouponInput('');
    } else {
      showToast(res.message, 'error', 'Coupon Error');
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-12">
        <EmptyState
          icon="cart"
          title="Your Shopping Cart is Empty"
          description="Explore our 15+ boutiques and add your favorite luxury items, fashion, electronics, or gourmet foods."
          actionText="Start Shopping Mall Catalog"
          actionLink="/products"
        />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Cart Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
        <div>
          <h1 className="text-2xl font-black text-slate-900 dark:text-white flex items-center gap-2">
            <ShoppingBag size={24} className="text-primary-600" />
            <span>Shopping Cart ({totalItemsCount} Items)</span>
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Review items from multiple mall stores before proceeding to checkout.
          </p>
        </div>

        <button
          onClick={() => {
            clearCart();
            showToast('All items cleared from cart.', 'info');
          }}
          className="text-xs font-bold text-rose-600 hover:underline flex items-center gap-1 self-start sm:self-center"
        >
          <Trash2 size={13} />
          <span>Clear Cart</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Cart Item List (7.5 Cols) */}
        <div className="lg:col-span-8 space-y-4">
          <div className="bg-white dark:bg-slate-800/90 rounded-3xl border border-slate-200 dark:border-slate-700/80 p-5 divide-y divide-slate-100 dark:divide-slate-700/60 shadow-sm">
            {cartItems.map((item, idx) => (
              <div
                key={`${item.id}-${item.selectedSize}-${item.selectedColor}-${idx}`}
                className="py-4 first:pt-0 last:pb-0 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
              >
                {/* Item Thumbnail & Info */}
                <div className="flex items-center gap-3.5 min-w-0 flex-1">
                  <img
                    src={item.image || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=200&q=80'}
                    alt={item.name}
                    className="w-16 h-16 rounded-2xl object-cover bg-slate-100 dark:bg-slate-700 shrink-0"
                  />
                  <div className="min-w-0 space-y-0.5">
                    <span className="text-[10px] font-bold text-primary-600 dark:text-primary-400 flex items-center gap-1 truncate">
                      <Store size={11} />
                      <span>{item.store}</span>
                    </span>
                    <Link
                      to={`/products/${item.id}`}
                      className="font-bold text-sm text-slate-900 dark:text-white hover:text-primary-600 transition block truncate"
                    >
                      {item.name}
                    </Link>
                    {(item.selectedSize || item.selectedColor) && (
                      <div className="text-[11px] text-slate-400">
                        {item.selectedSize && `Size: ${item.selectedSize} `}
                        {item.selectedColor && `• Color: ${item.selectedColor}`}
                      </div>
                    )}
                    <div className="font-extrabold text-xs text-slate-900 dark:text-white sm:hidden pt-1">
                      {formatPrice(item.price)}
                    </div>
                  </div>
                </div>

                {/* Quantity Modifier & Subtotal */}
                <div className="flex items-center justify-between sm:justify-end gap-5 w-full sm:w-auto pt-2 sm:pt-0">
                  <div className="flex items-center border border-slate-200 dark:border-slate-700 rounded-xl bg-slate-50 dark:bg-slate-900 px-1.5 py-0.5">
                    <button
                      type="button"
                      onClick={() =>
                        updateQuantity(
                          item.id,
                          item.quantity - 1,
                          item.selectedSize,
                          item.selectedColor
                        )
                      }
                      className="w-6 h-6 flex items-center justify-center font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg text-xs"
                    >
                      -
                    </button>
                    <span className="w-8 text-center font-bold text-xs text-slate-900 dark:text-white">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        updateQuantity(
                          item.id,
                          item.quantity + 1,
                          item.selectedSize,
                          item.selectedColor
                        )
                      }
                      className="w-6 h-6 flex items-center justify-center font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg text-xs"
                    >
                      +
                    </button>
                  </div>

                  <div className="text-right font-black text-sm text-slate-900 dark:text-white min-w-[70px]">
                    {formatPrice(item.price * item.quantity)}
                  </div>

                  <button
                    onClick={() =>
                      removeFromCart(item.id, item.selectedSize, item.selectedColor)
                    }
                    className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition"
                    title="Remove item"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Delivery Method Selection */}
          <div className="bg-white dark:bg-slate-800/90 rounded-3xl border border-slate-200 dark:border-slate-700/80 p-5 space-y-3 shadow-sm">
            <h3 className="font-bold text-xs text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
              <Truck size={15} className="text-primary-600" />
              <span>Select Fulfillment / Delivery Option</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div
                onClick={() => setDeliveryType('standard')}
                className={`p-3.5 rounded-2xl border cursor-pointer transition space-y-1 ${
                  deliveryType === 'standard'
                    ? 'bg-primary-50/50 dark:bg-primary-950/30 border-primary-500 ring-2 ring-primary-500/20'
                    : 'bg-slate-50 dark:bg-slate-900/50 border-slate-200 dark:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-xs text-slate-900 dark:text-white">Standard Delivery</span>
                  <span className="text-[11px] font-bold text-emerald-600">
                    {subtotal >= 75 ? 'FREE' : '$4.99'}
                  </span>
                </div>
                <p className="text-[10px] text-slate-400">Arrives in 1-2 business days</p>
              </div>

              <div
                onClick={() => setDeliveryType('express')}
                className={`p-3.5 rounded-2xl border cursor-pointer transition space-y-1 ${
                  deliveryType === 'express'
                    ? 'bg-primary-50/50 dark:bg-primary-950/30 border-primary-500 ring-2 ring-primary-500/20'
                    : 'bg-slate-50 dark:bg-slate-900/50 border-slate-200 dark:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-xs text-slate-900 dark:text-white">Express Delivery</span>
                  <span className="text-[11px] font-bold text-primary-600">$9.99</span>
                </div>
                <p className="text-[10px] text-slate-400">Same-day within 2 hours</p>
              </div>

              <div
                onClick={() => setDeliveryType('pickup')}
                className={`p-3.5 rounded-2xl border cursor-pointer transition space-y-1 ${
                  deliveryType === 'pickup'
                    ? 'bg-primary-50/50 dark:bg-primary-950/30 border-primary-500 ring-2 ring-primary-500/20'
                    : 'bg-slate-50 dark:bg-slate-900/50 border-slate-200 dark:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-xs text-slate-900 dark:text-white">Mall Locker Pickup</span>
                  <span className="text-[11px] font-bold text-emerald-600">FREE</span>
                </div>
                <p className="text-[10px] text-slate-400">SmartLockers Level 1 Bay A</p>
              </div>
            </div>
          </div>
        </div>

        {/* Order Summary Right (4.5 Cols) */}
        <div className="lg:col-span-4 space-y-5 sticky top-24">
          <div className="bg-white dark:bg-slate-800/90 rounded-3xl border border-slate-200 dark:border-slate-700/80 p-6 space-y-5 shadow-sm">
            <h3 className="text-base font-black text-slate-900 dark:text-white">
              Order Cost Breakdown
            </h3>

            {/* Coupon Code Box */}
            <div className="space-y-2">
              <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">
                Have a Voucher or Coupon Code?
              </label>

              {appliedCoupon ? (
                <div className="p-3 bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-300 dark:border-emerald-800 rounded-2xl flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2 text-emerald-800 dark:text-emerald-300 font-bold">
                    <Tag size={15} />
                    <span>{appliedCoupon.code} Applied</span>
                  </div>
                  <button
                    type="button"
                    onClick={removeCoupon}
                    className="p-1 rounded-lg text-slate-400 hover:text-rose-600 transition"
                  >
                    <X size={15} />
                  </button>
                </div>
              ) : (
                <form onSubmit={handleApplyCoupon} className="flex items-center gap-2">
                  <input
                    type="text"
                    placeholder="e.g. WELCOME10, SAVE20"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    className="flex-1 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-white uppercase outline-none focus:border-primary-500"
                  />
                  <button
                    type="submit"
                    className="bg-slate-900 dark:bg-slate-100 hover:bg-black dark:hover:bg-white text-white dark:text-slate-900 font-bold px-4 py-2 rounded-xl text-xs transition"
                  >
                    Apply
                  </button>
                </form>
              )}
            </div>

            {/* Pricing details */}
            <div className="space-y-2 pt-3 border-t border-slate-100 dark:border-slate-700/80 text-xs">
              <div className="flex justify-between text-slate-600 dark:text-slate-400">
                <span>Items Subtotal:</span>
                <span className="font-semibold text-slate-900 dark:text-white">{formatPrice(subtotal)}</span>
              </div>

              {discountAmount > 0 && (
                <div className="flex justify-between text-rose-600 dark:text-rose-400 font-semibold">
                  <span>Voucher Discount:</span>
                  <span>-{formatPrice(discountAmount)}</span>
                </div>
              )}

              <div className="flex justify-between text-slate-600 dark:text-slate-400">
                <span>Estimated Sales Tax (8%):</span>
                <span className="font-semibold text-slate-900 dark:text-white">{formatPrice(tax)}</span>
              </div>

              <div className="flex justify-between text-slate-600 dark:text-slate-400">
                <span>Delivery Charge:</span>
                <span className="font-semibold text-slate-900 dark:text-white">
                  {deliveryFee === 0 ? <b className="text-emerald-600">FREE</b> : formatPrice(deliveryFee)}
                </span>
              </div>

              <div className="flex justify-between font-black text-slate-900 dark:text-white text-lg pt-3 border-t border-slate-200 dark:border-slate-700">
                <span>Estimated Total:</span>
                <span className="text-primary-600 dark:text-primary-400">
                  {formatPrice(totalAmount)}
                </span>
              </div>
            </div>

            {/* Checkout Button */}
            <button
              onClick={() => navigate('/customer/checkout')}
              className="w-full bg-primary-600 hover:bg-primary-700 text-white font-bold py-3.5 rounded-2xl transition shadow-lg shadow-primary-600/25 flex items-center justify-center gap-2 text-xs"
            >
              <span>Proceed to Multi-Step Checkout</span>
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
