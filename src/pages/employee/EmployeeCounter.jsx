import React, { useState } from 'react';
import { Store, DollarSign, CreditCard, Receipt, Plus, CheckCircle2, QrCode, Sparkles } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useMallOperations } from '../../context/MallOperationsContext';
import { useTheme } from '../../context/ThemeContext';
import { useNotification } from '../../context/NotificationContext';

export default function EmployeeCounter() {
  const { currentUser } = useAuth();
  const { transactions, recordTransaction } = useMallOperations();
  const { formatPrice } = useTheme();
  const { showToast } = useNotification();

  // Filter transactions for this employee/counter
  const counterTransactions = transactions.filter(
    t => t.counterNumber === (currentUser?.counterNumber || 'Counter 04')
  );

  const totalCurrentSales = counterTransactions.reduce((sum, t) => sum + (t.totalAmount || 0), 0);
  const openingCash = currentUser?.openingCash || 10000;
  const cashSales = counterTransactions.filter(t => t.paymentMethod === 'Cash').reduce((sum, t) => sum + t.totalAmount, 0);
  const expectedClosingCash = openingCash + cashSales;

  // New POS Transaction State
  const [customerName, setCustomerName] = useState('');
  const [productName, setProductName] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [amount, setAmount] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('UPI');

  const handleCreateSale = (e) => {
    e.preventDefault();
    if (!amount || parseFloat(amount) <= 0) return;

    recordTransaction({
      customer: customerName.trim() || 'Walk-in Shopper',
      customerEmail: 'shopper@smartmall.com',
      products: [productName.trim() || 'Boutique Merchandise'],
      quantity: parseInt(quantity) || 1,
      totalAmount: parseFloat(amount),
      paymentMethod,
      counterNumber: currentUser?.counterNumber || 'Counter 04',
      employee: currentUser?.name || 'John Miller',
      employeeId: currentUser?.id || 'usr-employee-john',
      store: currentUser?.storeName || 'Urban Fashion'
    });

    showToast(`POS Sale of ${formatPrice(parseFloat(amount))} recorded via ${paymentMethod}!`, 'success', 'Transaction Settled');
    setCustomerName('');
    setProductName('');
    setAmount('');
    setQuantity(1);
  };

  return (
    <div className="bg-white dark:bg-slate-800/90 rounded-3xl border border-slate-200 dark:border-slate-700/80 p-6 sm:p-8 space-y-8 shadow-sm">
      <div className="pb-6 border-b border-slate-100 dark:border-slate-700">
        <h1 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2">
          <Store size={22} className="text-blue-600" />
          <span>My POS Counter Terminal & Till Reconciliation</span>
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
          Station hardware assignment, register drawer cash, and rapid point-of-sale checkout.
        </p>
      </div>

      {/* Counter Overview Card */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-blue-950 via-slate-900 to-indigo-950 text-white border border-blue-800/50 space-y-6 shadow-xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-blue-400">
              Assigned Retail Station
            </span>
            <h2 className="text-2xl font-black text-white">
              {currentUser?.counterNumber || 'Counter 04'} • {currentUser?.storeName || 'Urban Fashion'}
            </h2>
            <p className="text-xs text-slate-300">
              Department: <b>{currentUser?.department || 'Fashion & Retail'}</b> • Cashier: <b>{currentUser?.name || 'John Miller'}</b>
            </p>
          </div>

          <div className="bg-blue-600/30 border border-blue-500/40 px-4 py-2 rounded-2xl text-right">
            <span className="text-[10px] uppercase text-blue-200 font-bold block">Shift Timing</span>
            <span className="text-xs font-black text-white">{currentUser?.shift || '09:00 AM - 05:00 PM'}</span>
          </div>
        </div>

        {/* Till Balance Breakdown */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-blue-800/60">
          <div className="p-4 rounded-2xl bg-slate-900/80 border border-blue-900 space-y-1">
            <span className="text-[10px] font-bold uppercase text-slate-400">Opening Till Float</span>
            <div className="text-xl font-black text-white">{formatPrice(openingCash)}</div>
            <span className="text-[10px] text-slate-500">Verified at shift start</span>
          </div>

          <div className="p-4 rounded-2xl bg-slate-900/80 border border-blue-900 space-y-1">
            <span className="text-[10px] font-bold uppercase text-emerald-400">Current Shift Sales</span>
            <div className="text-xl font-black text-emerald-400">{formatPrice(totalCurrentSales)}</div>
            <span className="text-[10px] text-slate-500">{counterTransactions.length} Transactions completed</span>
          </div>

          <div className="p-4 rounded-2xl bg-slate-900/80 border border-blue-900 space-y-1">
            <span className="text-[10px] font-bold uppercase text-blue-400">Drawer Closing Cash</span>
            <div className="text-xl font-black text-blue-300">{formatPrice(expectedClosingCash)}</div>
            <span className="text-[10px] text-slate-500">Float + Physical Cash Sales</span>
          </div>
        </div>
      </div>

      {/* POS Quick Entry Form */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Form (6 Cols) */}
        <div className="lg:col-span-6 space-y-4">
          <form onSubmit={handleCreateSale} className="p-6 rounded-3xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
              <h3 className="font-extrabold text-sm text-slate-900 dark:text-white flex items-center gap-2">
                <Receipt size={16} className="text-blue-600" />
                <span>New POS Counter Transaction</span>
              </h3>
              <span className="text-[10px] text-slate-400">Instant Till Entry</span>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
                Customer Name
              </label>
              <input
                type="text"
                placeholder="e.g. Walk-in Shopper"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2 text-xs text-slate-900 dark:text-white outline-none focus:border-blue-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
                  Product / Item Title
                </label>
                <input
                  type="text"
                  placeholder="e.g. Silk Shirt"
                  value={productName}
                  onChange={(e) => setProductName(e.target.value)}
                  className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2 text-xs text-slate-900 dark:text-white outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
                  Quantity
                </label>
                <input
                  type="number"
                  min="1"
                  required
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2 text-xs text-slate-900 dark:text-white outline-none focus:border-blue-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
                  Total Amount ($ / ₹)
                </label>
                <input
                  type="number"
                  step="0.01"
                  required
                  placeholder="e.g. 5000"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2 text-xs text-slate-900 dark:text-white outline-none focus:border-blue-500 font-bold"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
                  Payment Method
                </label>
                <select
                  value={paymentMethod}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2 text-xs text-slate-900 dark:text-white outline-none focus:border-blue-500 cursor-pointer"
                >
                  <option value="Cash">Cash (Till Drawer)</option>
                  <option value="UPI">UPI QR Payment</option>
                  <option value="Credit Card">Credit Card</option>
                  <option value="Debit Card">Debit Card</option>
                  <option value="Wallet">Digital / VIP Wallet</option>
                </select>
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl transition shadow-md flex items-center justify-center gap-2 text-xs mt-2"
            >
              <CheckCircle2 size={16} />
              <span>Record POS Sale & Update Register</span>
            </button>
          </form>
        </div>

        {/* Live Station Transaction Feed (6 Cols) */}
        <div className="lg:col-span-6 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-extrabold text-sm text-slate-900 dark:text-white">
              Recent Counter Transactions ({counterTransactions.length})
            </h3>
            <span className="text-[10px] text-slate-400">Live Station Feed</span>
          </div>

          <div className="space-y-3 max-h-[360px] overflow-y-auto">
            {counterTransactions.map((tx) => (
              <div
                key={tx.id}
                className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 space-y-1.5"
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-xs text-slate-900 dark:text-white">{tx.customer}</span>
                  <span className="font-black text-sm text-emerald-600 dark:text-emerald-400">
                    {formatPrice(tx.totalAmount)}
                  </span>
                </div>
                <p className="text-xs text-slate-500 truncate">
                  {tx.products.join(', ')} (Qty: {tx.quantity})
                </p>
                <div className="pt-1.5 border-t border-slate-200/60 dark:border-slate-800 flex items-center justify-between text-[11px]">
                  <span className="text-slate-400 font-medium">Method: <b>{tx.paymentMethod}</b></span>
                  <span className="font-mono text-slate-400">{tx.transactionNumber || tx.id}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
