import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  MapPin,
  Truck,
  CreditCard,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  ChevronLeft,
  Lock,
  Sparkles,
  Store,
  QrCode
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { useOrder } from '../../context/OrderContext';
import { useTheme } from '../../context/ThemeContext';
import { useNotification } from '../../context/NotificationContext';
import { useMallOperations } from '../../context/MallOperationsContext';
import Breadcrumb from '../../components/common/Breadcrumb';

export default function CustomerCheckout() {
  const {
    cartItems,
    subtotal,
    discountAmount,
    tax,
    deliveryFee,
    totalAmount,
    deliveryType,
    appliedCoupon,
    clearCart
  } = useCart();

  const { currentUser } = useAuth();
  const { createOrder } = useOrder();
  const { formatPrice } = useTheme();
  const { showToast } = useNotification();
  const { recordTransaction } = useMallOperations();
  const navigate = useNavigate();

  const [currentStep, setCurrentStep] = useState(1); // 1: Address, 2: Delivery, 3: Payment, 4: Review

  // Shipping Address
  const addresses = currentUser?.addresses || [];
  const defaultAddr = addresses.find(a => a.isDefault) || addresses[0] || {
    id: 'addr-default',
    title: 'Primary Residence',
    name: currentUser?.name || 'Samantha Reed',
    phone: currentUser?.phone || '+1 (555) 987-6543',
    street: '742 Evergreen Terrace, Apt 4B',
    city: 'Metro City',
    state: 'California',
    zipCode: '90210'
  };

  const [selectedAddress, setSelectedAddress] = useState(defaultAddr);

  // Delivery Option
  const [selectedDelivery, setSelectedDelivery] = useState(deliveryType || 'standard');

  // Payment Method
  const [paymentMethod, setPaymentMethod] = useState('credit-card'); // 'credit-card' | 'upi' | 'wallet' | 'cod'
  const [cardNumber, setCardNumber] = useState('4242 4242 4242 4242');
  const [cardExpiry, setCardExpiry] = useState('12/28');
  const [cardCvv, setCardCvv] = useState('888');
  const [cardName, setCardName] = useState(currentUser?.name || 'Samantha Reed');
  const [isPlacingOrder, setIsPlacingOrder] = useState(false);

  const handlePlaceOrder = () => {
    setIsPlacingOrder(true);

    setTimeout(() => {
      const orderPayload = {
        customerId: currentUser?.id || 'usr-customer-001',
        customerName: currentUser?.name || 'Samantha Reed',
        customerEmail: currentUser?.email || 'customer@smartmall.com',
        customerPhone: currentUser?.phone || '+1 (555) 987-6543',
        items: cartItems,
        subtotal,
        discount: discountAmount,
        couponCode: appliedCoupon?.code || null,
        tax,
        deliveryFee,
        deliveryType:
          selectedDelivery === 'pickup'
            ? 'Mall SmartLockers Pickup'
            : selectedDelivery === 'express'
            ? 'Express Delivery (2 Hours)'
            : 'Standard Doorstep Delivery',
        totalAmount,
        paymentMethod:
          paymentMethod === 'credit-card'
            ? 'Credit Card (Visa ending in 4242)'
            : paymentMethod === 'upi'
            ? 'Instant UPI Pay'
            : paymentMethod === 'wallet'
            ? 'SmartMall Loyalty Wallet'
            : 'Cash on Delivery (COD)',
        shippingAddress: selectedAddress
      };

      const newOrder = createOrder(orderPayload);

      // Record in Mall Operations Ledger (bridges customer purchase to employee counter, store sales, manager revenue, CEO analytics)
      recordTransaction({
        customer: currentUser?.name || 'Alice Jenkins',
        customerEmail: currentUser?.email || 'customer.alice@gmail.com',
        products: cartItems.map(i => i.name),
        quantity: cartItems.reduce((sum, i) => sum + (i.quantity || 1), 0),
        totalAmount,
        paymentMethod: paymentMethod === 'credit-card' ? 'Credit Card' : paymentMethod === 'upi' ? 'UPI' : paymentMethod === 'wallet' ? 'Wallet' : 'Cash',
        store: cartItems[0]?.store || 'Urban Fashion',
        counterNumber: 'Counter 04',
        employee: 'John Miller'
      });

      clearCart();
      setIsPlacingOrder(false);

      // Trigger Confetti Celebration
      try {
        confetti({
          particleCount: 120,
          spread: 70,
          origin: { y: 0.6 }
        });
      } catch (err) {
        console.log(err);
      }

      showToast(`Order #${newOrder.orderNumber} placed successfully!`, 'success', 'Order Confirmed');
      navigate(`/customer/orders/confirmation/${newOrder.id}`, { state: { order: newOrder } });
    }, 600);
  };

  if (cartItems.length === 0 && !isPlacingOrder) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-12 text-center">
        <h2 className="text-xl font-black">No items in checkout</h2>
        <Link to="/products" className="text-primary-600 font-bold underline mt-2 block">
          Return to Catalog
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-8">
      <Breadcrumb
        items={[
          { label: 'Cart', path: '/customer/cart' },
          { label: 'Multi-Step Checkout' }
        ]}
      />

      {/* Checkout Steps Progress Bar */}
      <div className="bg-white dark:bg-slate-800/90 rounded-3xl border border-slate-200 dark:border-slate-700/80 p-4 sm:p-6 shadow-sm">
        <div className="flex items-center justify-between max-w-2xl mx-auto text-xs font-bold">
          <div
            onClick={() => setCurrentStep(1)}
            className={`flex items-center gap-2 cursor-pointer transition ${
              currentStep >= 1 ? 'text-primary-600 dark:text-primary-400' : 'text-slate-400'
            }`}
          >
            <span
              className={`w-7 h-7 rounded-full flex items-center justify-center ${
                currentStep >= 1 ? 'bg-primary-600 text-white' : 'bg-slate-200 dark:bg-slate-700'
              }`}
            >
              1
            </span>
            <span className="hidden sm:inline">Address</span>
          </div>

          <div className="flex-1 h-0.5 mx-3 bg-slate-200 dark:bg-slate-700">
            <div
              className="h-full bg-primary-600 transition-all duration-300"
              style={{ width: currentStep >= 2 ? '100%' : '0%' }}
            />
          </div>

          <div
            onClick={() => setCurrentStep(2)}
            className={`flex items-center gap-2 cursor-pointer transition ${
              currentStep >= 2 ? 'text-primary-600 dark:text-primary-400' : 'text-slate-400'
            }`}
          >
            <span
              className={`w-7 h-7 rounded-full flex items-center justify-center ${
                currentStep >= 2 ? 'bg-primary-600 text-white' : 'bg-slate-200 dark:bg-slate-700'
              }`}
            >
              2
            </span>
            <span className="hidden sm:inline">Delivery</span>
          </div>

          <div className="flex-1 h-0.5 mx-3 bg-slate-200 dark:bg-slate-700">
            <div
              className="h-full bg-primary-600 transition-all duration-300"
              style={{ width: currentStep >= 3 ? '100%' : '0%' }}
            />
          </div>

          <div
            onClick={() => setCurrentStep(3)}
            className={`flex items-center gap-2 cursor-pointer transition ${
              currentStep >= 3 ? 'text-primary-600 dark:text-primary-400' : 'text-slate-400'
            }`}
          >
            <span
              className={`w-7 h-7 rounded-full flex items-center justify-center ${
                currentStep >= 3 ? 'bg-primary-600 text-white' : 'bg-slate-200 dark:bg-slate-700'
              }`}
            >
              3
            </span>
            <span className="hidden sm:inline">Payment</span>
          </div>

          <div className="flex-1 h-0.5 mx-3 bg-slate-200 dark:bg-slate-700">
            <div
              className="h-full bg-primary-600 transition-all duration-300"
              style={{ width: currentStep >= 4 ? '100%' : '0%' }}
            />
          </div>

          <div
            onClick={() => setCurrentStep(4)}
            className={`flex items-center gap-2 cursor-pointer transition ${
              currentStep >= 4 ? 'text-primary-600 dark:text-primary-400' : 'text-slate-400'
            }`}
          >
            <span
              className={`w-7 h-7 rounded-full flex items-center justify-center ${
                currentStep >= 4 ? 'bg-primary-600 text-white' : 'bg-slate-200 dark:bg-slate-700'
              }`}
            >
              4
            </span>
            <span className="hidden sm:inline">Review & Pay</span>
          </div>
        </div>
      </div>

      {/* Main Form & Order Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Step Wizard Area (7.5 Cols) */}
        <div className="lg:col-span-8 space-y-6">
          {/* STEP 1: ADDRESS */}
          {currentStep === 1 && (
            <div className="bg-white dark:bg-slate-800/90 rounded-3xl border border-slate-200 dark:border-slate-700/80 p-6 sm:p-8 space-y-6 shadow-sm animate-fade-in">
              <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-700">
                <h3 className="text-base font-black text-slate-900 dark:text-white flex items-center gap-2">
                  <MapPin size={18} className="text-primary-600" />
                  <span>Step 1: Choose Shipping & Billing Destination</span>
                </h3>
                <Link
                  to="/customer/addresses"
                  className="text-xs font-bold text-primary-600 dark:text-primary-400 hover:underline"
                >
                  Manage Addresses
                </Link>
              </div>

              <div className="space-y-3">
                {addresses.map((addr) => {
                  const isSelected = selectedAddress?.id === addr.id;
                  return (
                    <div
                      key={addr.id}
                      onClick={() => setSelectedAddress(addr)}
                      className={`p-4 rounded-2xl border cursor-pointer transition flex items-start justify-between gap-4 ${
                        isSelected
                          ? 'bg-primary-50/50 dark:bg-primary-950/30 border-primary-500 ring-2 ring-primary-500/20'
                          : 'bg-slate-50 dark:bg-slate-900/50 border-slate-200 dark:border-slate-700'
                      }`}
                    >
                      <div className="space-y-1 text-xs">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-slate-900 dark:text-white">{addr.title}</span>
                          {addr.isDefault && (
                            <span className="bg-primary-100 text-primary-700 text-[10px] font-bold px-2 py-0.2 rounded-full">
                              Default
                            </span>
                          )}
                        </div>
                        <p className="font-semibold text-slate-800 dark:text-slate-200">{addr.name}</p>
                        <p className="text-slate-500">{addr.street}, {addr.city}, {addr.state} {addr.zipCode}</p>
                        <p className="text-slate-500">Phone: {addr.phone}</p>
                      </div>

                      <div
                        className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${
                          isSelected ? 'border-primary-600 bg-primary-600' : 'border-slate-400'
                        }`}
                      >
                        {isSelected && <CheckCircle2 size={14} className="text-white" />}
                      </div>
                    </div>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => setCurrentStep(2)}
                className="w-full bg-primary-600 hover:bg-primary-700 text-white font-bold py-3.5 rounded-xl transition flex items-center justify-center gap-2 text-xs shadow-md"
              >
                <span>Continue to Delivery Options</span>
                <ArrowRight size={15} />
              </button>
            </div>
          )}

          {/* STEP 2: DELIVERY */}
          {currentStep === 2 && (
            <div className="bg-white dark:bg-slate-800/90 rounded-3xl border border-slate-200 dark:border-slate-700/80 p-6 sm:p-8 space-y-6 shadow-sm animate-fade-in">
              <h3 className="text-base font-black text-slate-900 dark:text-white flex items-center gap-2 pb-4 border-b border-slate-100 dark:border-slate-700">
                <Truck size={18} className="text-primary-600" />
                <span>Step 2: Choose Fulfillment Speed</span>
              </h3>

              <div className="space-y-3">
                <div
                  onClick={() => setSelectedDelivery('standard')}
                  className={`p-4 rounded-2xl border cursor-pointer transition flex items-center justify-between ${
                    selectedDelivery === 'standard'
                      ? 'bg-primary-50/50 dark:bg-primary-950/30 border-primary-500 ring-2 ring-primary-500/20'
                      : 'bg-slate-50 dark:bg-slate-900/50 border-slate-200 dark:border-slate-700'
                  }`}
                >
                  <div className="space-y-0.5 text-xs">
                    <div className="font-bold text-slate-900 dark:text-white">Standard Delivery (1-2 Days)</div>
                    <p className="text-slate-400">Direct courier delivery to your doorstep</p>
                  </div>
                  <span className="font-black text-xs text-emerald-600">
                    {subtotal >= 75 ? 'FREE' : '$4.99'}
                  </span>
                </div>

                <div
                  onClick={() => setSelectedDelivery('express')}
                  className={`p-4 rounded-2xl border cursor-pointer transition flex items-center justify-between ${
                    selectedDelivery === 'express'
                      ? 'bg-primary-50/50 dark:bg-primary-950/30 border-primary-500 ring-2 ring-primary-500/20'
                      : 'bg-slate-50 dark:bg-slate-900/50 border-slate-200 dark:border-slate-700'
                  }`}
                >
                  <div className="space-y-0.5 text-xs">
                    <div className="font-bold text-slate-900 dark:text-white">Express Rapid Delivery (2 Hours)</div>
                    <p className="text-slate-400">Same-day courier dispatch across metropolitan area</p>
                  </div>
                  <span className="font-black text-xs text-primary-600">$9.99</span>
                </div>

                <div
                  onClick={() => setSelectedDelivery('pickup')}
                  className={`p-4 rounded-2xl border cursor-pointer transition flex items-center justify-between ${
                    selectedDelivery === 'pickup'
                      ? 'bg-primary-50/50 dark:bg-primary-950/30 border-primary-500 ring-2 ring-primary-500/20'
                      : 'bg-slate-50 dark:bg-slate-900/50 border-slate-200 dark:border-slate-700'
                  }`}
                >
                  <div className="space-y-0.5 text-xs">
                    <div className="font-bold text-slate-900 dark:text-white">SmartLockers Pickup (Level 1 Bay A)</div>
                    <p className="text-slate-400">Collect securely 24/7 with your 4-digit SMS OTP</p>
                  </div>
                  <span className="font-black text-xs text-emerald-600">FREE</span>
                </div>
              </div>

              <div className="flex items-center justify-between pt-2">
                <button
                  type="button"
                  onClick={() => setCurrentStep(1)}
                  className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-300"
                >
                  ← Back to Address
                </button>
                <button
                  type="button"
                  onClick={() => setCurrentStep(3)}
                  className="bg-primary-600 hover:bg-primary-700 text-white font-bold py-2.5 px-6 rounded-xl transition text-xs shadow-md"
                >
                  Continue to Payment →
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: PAYMENT METHOD */}
          {currentStep === 3 && (
            <div className="bg-white dark:bg-slate-800/90 rounded-3xl border border-slate-200 dark:border-slate-700/80 p-6 sm:p-8 space-y-6 shadow-sm animate-fade-in">
              <h3 className="text-base font-black text-slate-900 dark:text-white flex items-center gap-2 pb-4 border-b border-slate-100 dark:border-slate-700">
                <CreditCard size={18} className="text-primary-600" />
                <span>Step 3: Select Simulated Payment Gateway</span>
              </h3>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                  { id: 'credit-card', label: 'Credit Card', icon: <CreditCard size={16} /> },
                  { id: 'upi', label: 'Instant UPI', icon: <QrCode size={16} /> },
                  { id: 'wallet', label: 'Loyalty Wallet', icon: <Sparkles size={16} /> },
                  { id: 'cod', label: 'Cash on Delivery', icon: <Truck size={16} /> }
                ].map((pm) => (
                  <button
                    key={pm.id}
                    type="button"
                    onClick={() => setPaymentMethod(pm.id)}
                    className={`p-3.5 rounded-2xl border text-center transition flex flex-col items-center justify-center gap-1.5 ${
                      paymentMethod === pm.id
                        ? 'bg-primary-50 dark:bg-primary-950/60 border-primary-500 text-primary-600 font-bold ring-2 ring-primary-500/20'
                        : 'bg-slate-50 dark:bg-slate-900/50 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    {pm.icon}
                    <span className="text-xs">{pm.label}</span>
                  </button>
                ))}
              </div>

              {/* Payment Fields (Card simulation) */}
              {paymentMethod === 'credit-card' && (
                <div className="space-y-4 p-5 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-700">
                  <div>
                    <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-1">
                      Card Number
                    </label>
                    <input
                      type="text"
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value)}
                      className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2 text-xs font-mono text-slate-900 dark:text-white outline-none focus:border-primary-500"
                    />
                  </div>

                  <div className="grid grid-cols-3 gap-3">
                    <div>
                      <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-1">
                        Expires
                      </label>
                      <input
                        type="text"
                        value={cardExpiry}
                        onChange={(e) => setCardExpiry(e.target.value)}
                        className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs font-mono text-slate-900 dark:text-white outline-none focus:border-primary-500"
                      />
                    </div>
                    <div>
                      <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-1">
                        CVV / CVC
                      </label>
                      <input
                        type="password"
                        value={cardCvv}
                        onChange={(e) => setCardCvv(e.target.value)}
                        className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs font-mono text-slate-900 dark:text-white outline-none focus:border-primary-500"
                      />
                    </div>
                    <div>
                      <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-1">
                        Cardholder
                      </label>
                      <input
                        type="text"
                        value={cardName}
                        onChange={(e) => setCardName(e.target.value)}
                        className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-white outline-none focus:border-primary-500"
                      />
                    </div>
                  </div>
                </div>
              )}

              {paymentMethod === 'upi' && (
                <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-700 text-center space-y-2">
                  <QrCode size={56} className="mx-auto text-primary-600" />
                  <p className="text-xs font-bold text-slate-900 dark:text-white">SmartMall Instant UPI QR Active</p>
                  <p className="text-[11px] text-slate-500">Scan using any UPI App (GPay / PhonePe / Paytm)</p>
                </div>
              )}

              {paymentMethod === 'wallet' && (
                <div className="p-5 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-xs space-y-1">
                  <div className="font-bold text-amber-800 dark:text-amber-300">SmartMall VIP Loyalty Points Balance</div>
                  <p className="text-amber-700 dark:text-amber-400">You have 1,450 points available ($29.00 credit applicable).</p>
                </div>
              )}

              <div className="flex items-center justify-between pt-2">
                <button
                  type="button"
                  onClick={() => setCurrentStep(2)}
                  className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-300"
                >
                  ← Back to Delivery
                </button>
                <button
                  type="button"
                  onClick={() => setCurrentStep(4)}
                  className="bg-primary-600 hover:bg-primary-700 text-white font-bold py-2.5 px-6 rounded-xl transition text-xs shadow-md"
                >
                  Review Order Details →
                </button>
              </div>
            </div>
          )}

          {/* STEP 4: REVIEW & PLACE ORDER */}
          {currentStep === 4 && (
            <div className="bg-white dark:bg-slate-800/90 rounded-3xl border border-slate-200 dark:border-slate-700/80 p-6 sm:p-8 space-y-6 shadow-sm animate-fade-in">
              <h3 className="text-base font-black text-slate-900 dark:text-white flex items-center gap-2 pb-4 border-b border-slate-100 dark:border-slate-700">
                <ShieldCheck size={18} className="text-primary-600" />
                <span>Step 4: Final Review & Order Placement</span>
              </h3>

              {/* Delivery Destination Summary */}
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-700 text-xs space-y-1">
                <div className="flex justify-between items-center font-bold text-slate-900 dark:text-white">
                  <span>Delivering to: {selectedAddress.name}</span>
                  <button onClick={() => setCurrentStep(1)} className="text-primary-600 hover:underline">Change</button>
                </div>
                <p className="text-slate-500">{selectedAddress.street}, {selectedAddress.city}, {selectedAddress.state} {selectedAddress.zipCode}</p>
                <p className="text-slate-500">Phone: {selectedAddress.phone}</p>
              </div>

              {/* Items List */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold uppercase text-slate-400 tracking-wider">
                  Purchased Items ({cartItems.length})
                </h4>
                {cartItems.map((item, idx) => (
                  <div key={idx} className="flex items-center justify-between text-xs py-2 border-b border-slate-100 dark:border-slate-700/50">
                    <div className="flex items-center gap-2.5 truncate max-w-sm">
                      <img src={item.image} alt={item.name} className="w-9 h-9 rounded-lg object-cover" />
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

              {/* Place Order CTA */}
              <button
                type="button"
                disabled={isPlacingOrder}
                onClick={handlePlaceOrder}
                className="w-full bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white font-bold py-4 rounded-2xl transition shadow-xl shadow-emerald-600/25 flex items-center justify-center gap-2 text-sm"
              >
                {isPlacingOrder ? (
                  <span>Authorizing Simulated Payment...</span>
                ) : (
                  <>
                    <CheckCircle2 size={18} />
                    <span>Pay {formatPrice(totalAmount)} & Confirm Order</span>
                  </>
                )}
              </button>
            </div>
          )}
        </div>

        {/* Right Sticky Summary (4.5 Cols) */}
        <div className="lg:col-span-4 space-y-5 sticky top-24">
          <div className="bg-white dark:bg-slate-800/90 rounded-3xl border border-slate-200 dark:border-slate-700/80 p-6 space-y-4 shadow-sm text-xs">
            <h3 className="text-sm font-black text-slate-900 dark:text-white">
              Order Summary
            </h3>

            <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-700">
              <div className="flex justify-between text-slate-600 dark:text-slate-400">
                <span>Subtotal:</span>
                <span className="font-semibold text-slate-900 dark:text-white">{formatPrice(subtotal)}</span>
              </div>

              {discountAmount > 0 && (
                <div className="flex justify-between text-rose-600 dark:text-rose-400 font-semibold">
                  <span>Discount ({appliedCoupon?.code || 'Promo'}):</span>
                  <span>-{formatPrice(discountAmount)}</span>
                </div>
              )}

              <div className="flex justify-between text-slate-600 dark:text-slate-400">
                <span>Tax (8%):</span>
                <span className="font-semibold text-slate-900 dark:text-white">{formatPrice(tax)}</span>
              </div>

              <div className="flex justify-between text-slate-600 dark:text-slate-400">
                <span>Delivery:</span>
                <span className="font-semibold text-slate-900 dark:text-white">
                  {deliveryFee === 0 ? <b className="text-emerald-600">FREE</b> : formatPrice(deliveryFee)}
                </span>
              </div>

              <div className="flex justify-between font-black text-slate-900 dark:text-white text-base pt-3 border-t border-slate-200 dark:border-slate-700">
                <span>Total Due:</span>
                <span className="text-primary-600 dark:text-primary-400">
                  {formatPrice(totalAmount)}
                </span>
              </div>
            </div>

            <div className="pt-2 text-[10px] text-slate-400 flex items-center gap-1.5">
              <ShieldCheck size={14} className="text-emerald-500 shrink-0" />
              <span>Simulated Payment Node • 100% Safe Demo Mode</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
