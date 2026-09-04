import React, { useState } from 'react';
import { CreditCard, DollarSign, CheckCircle2, Search, Filter, ShieldCheck, ArrowUpRight } from 'lucide-react';
import { useOrder } from '../../context/OrderContext';
import { useTheme } from '../../context/ThemeContext';
import { useMallOperations } from '../../context/MallOperationsContext';
import { formatDate } from '../../utils/formatters';

export default function CustomerPayments() {
  const { orders } = useOrder();
  const { formatPrice } = useTheme();
  const { transactions } = useMallOperations();

  const [filterMethod, setFilterMethod] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Combine user orders with transaction records
  const paymentList = orders.map((o, idx) => ({
    id: `PAY-${1000 + idx}`,
    orderId: o.orderNumber || o.id,
    amount: o.totalAmount,
    method: o.paymentMethod || 'Credit Card',
    date: o.createdAt,
    status: o.paymentStatus || 'Completed',
    store: o.items?.[0]?.store || 'SmartMall Boutique'
  }));

  const filtered = paymentList.filter(p => {
    const matchesMethod = filterMethod === 'all' || p.method.toLowerCase().includes(filterMethod.toLowerCase());
    const matchesSearch = p.orderId.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          p.store.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesMethod && matchesSearch;
  });

  const totalSpent = paymentList.reduce((sum, p) => sum + (p.amount || 0), 0);

  return (
    <div className="bg-white dark:bg-slate-800/90 rounded-3xl border border-slate-200 dark:border-slate-700/80 p-6 sm:p-8 space-y-6 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100 dark:border-slate-700">
        <div>
          <h1 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2">
            <CreditCard size={22} className="text-primary-600" />
            <span>My Payment History & Transactions</span>
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            View all completed payments across UPI, Credit/Debit Cards, Cash, and SmartMall Wallet.
          </p>
        </div>

        <div className="bg-primary-50 dark:bg-primary-950/50 px-4 py-2 rounded-2xl border border-primary-200 dark:border-primary-800 flex items-center gap-2">
          <DollarSign size={18} className="text-primary-600 dark:text-primary-400" />
          <div>
            <div className="text-[10px] uppercase font-bold text-slate-400">Total Spent</div>
            <div className="text-sm font-black text-slate-900 dark:text-white">{formatPrice(totalSpent)}</div>
          </div>
        </div>
      </div>

      {/* Filter and Search */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="relative w-full sm:w-72">
          <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search by Order ID or Store..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl pl-9 pr-3.5 py-2 text-xs text-slate-900 dark:text-white outline-none focus:border-primary-500"
          />
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto pb-2 sm:pb-0">
          {['all', 'UPI', 'Credit Card', 'Debit Card', 'Cash', 'Wallet'].map((method) => (
            <button
              key={method}
              onClick={() => setFilterMethod(method)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition whitespace-nowrap ${
                filterMethod === method
                  ? 'bg-primary-600 text-white shadow-sm'
                  : 'bg-slate-100 dark:bg-slate-700/60 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              {method}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-slate-100 dark:border-slate-700 text-slate-400 uppercase text-[10px] tracking-wider">
              <th className="py-3 font-bold">Payment ID</th>
              <th className="py-3 font-bold">Order ID</th>
              <th className="py-3 font-bold">Store</th>
              <th className="py-3 font-bold">Payment Method</th>
              <th className="py-3 font-bold">Date & Time</th>
              <th className="py-3 font-bold">Amount</th>
              <th className="py-3 font-bold text-right">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-700/60">
            {filtered.map((item) => (
              <tr key={item.id} className="hover:bg-slate-50 dark:hover:bg-slate-700/40 transition">
                <td className="py-4 font-mono font-bold text-primary-600 dark:text-primary-400">
                  {item.id}
                </td>
                <td className="py-4 font-bold text-slate-900 dark:text-white">
                  {item.orderId}
                </td>
                <td className="py-4 text-slate-600 dark:text-slate-300 font-medium">
                  {item.store}
                </td>
                <td className="py-4">
                  <span className="inline-flex items-center gap-1 font-semibold text-slate-700 dark:text-slate-300">
                    <CreditCard size={13} className="text-slate-400" />
                    <span>{item.method}</span>
                  </span>
                </td>
                <td className="py-4 text-slate-500">{formatDate(item.date)}</td>
                <td className="py-4 font-black text-slate-900 dark:text-white">
                  {formatPrice(item.amount)}
                </td>
                <td className="py-4 text-right">
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                    <CheckCircle2 size={11} />
                    <span>{item.status}</span>
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
