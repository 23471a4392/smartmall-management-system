import React, { useState } from 'react';
import { Receipt, Search, Filter, CreditCard, DollarSign, Download, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useMallOperations } from '../../context/MallOperationsContext';
import { useTheme } from '../../context/ThemeContext';
import { formatDate } from '../../utils/formatters';

export default function EmployeeTransactions() {
  const { currentUser } = useAuth();
  const { transactions } = useMallOperations();
  const { formatPrice } = useTheme();

  const [searchQuery, setSearchQuery] = useState('');
  const [methodFilter, setMethodFilter] = useState('all');

  const myTransactions = transactions.filter(
    t => t.employeeId === (currentUser?.id || 'usr-employee-john') || t.counterNumber === (currentUser?.counterNumber || 'Counter 04')
  );

  const filtered = myTransactions.filter(t => {
    const matchesSearch = t.customer.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          t.transactionNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          t.products.some(p => p.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesMethod = methodFilter === 'all' || t.paymentMethod.toLowerCase().includes(methodFilter.toLowerCase());
    return matchesSearch && matchesMethod;
  });

  return (
    <div className="bg-white dark:bg-slate-800/90 rounded-3xl border border-slate-200 dark:border-slate-700/80 p-6 sm:p-8 space-y-6 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100 dark:border-slate-700">
        <div>
          <h1 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2">
            <Receipt size={22} className="text-blue-600" />
            <span>Counter Customer Transactions Ledger ({myTransactions.length})</span>
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Complete record of sales receipts registered at {currentUser?.counterNumber || 'Counter 04'}.
          </p>
        </div>

        <span className="bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 font-bold text-xs px-3.5 py-1.5 rounded-full border border-blue-200 dark:border-blue-800 self-start sm:self-center">
          {filtered.length} Matching Transactions
        </span>
      </div>

      {/* Filter and Search */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="relative w-full sm:w-80">
          <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search by customer, product, TXN #..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl pl-9 pr-3.5 py-2 text-xs text-slate-900 dark:text-white outline-none focus:border-blue-500"
          />
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto pb-2 sm:pb-0">
          {['all', 'Cash', 'UPI', 'Credit Card', 'Debit Card', 'Wallet'].map((m) => (
            <button
              key={m}
              onClick={() => setMethodFilter(m)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition whitespace-nowrap ${
                methodFilter === m
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'bg-slate-100 dark:bg-slate-700/60 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
              }`}
            >
              {m}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-slate-100 dark:border-slate-700 text-slate-400 uppercase text-[10px] tracking-wider">
              <th className="py-3 font-bold">TXN #</th>
              <th className="py-3 font-bold">Customer</th>
              <th className="py-3 font-bold">Products / Items</th>
              <th className="py-3 font-bold">Quantity</th>
              <th className="py-3 font-bold">Total Amount</th>
              <th className="py-3 font-bold">Payment Method</th>
              <th className="py-3 font-bold">Counter</th>
              <th className="py-3 font-bold">Date</th>
              <th className="py-3 font-bold text-right">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-700/60">
            {filtered.map((tx) => (
              <tr key={tx.id} className="hover:bg-slate-50 dark:hover:bg-slate-700/40 transition">
                <td className="py-4 font-mono font-bold text-blue-600 dark:text-blue-400">
                  {tx.transactionNumber || tx.id}
                </td>
                <td className="py-4 font-bold text-slate-900 dark:text-white">
                  {tx.customer}
                </td>
                <td className="py-4 text-slate-600 dark:text-slate-300 max-w-xs truncate">
                  {tx.products.join(', ')}
                </td>
                <td className="py-4 font-bold text-slate-800 dark:text-slate-200">{tx.quantity}</td>
                <td className="py-4 font-black text-slate-900 dark:text-white">
                  {formatPrice(tx.totalAmount)}
                </td>
                <td className="py-4">
                  <span className="inline-flex items-center gap-1 font-semibold text-slate-700 dark:text-slate-300">
                    <CreditCard size={13} className="text-slate-400" />
                    <span>{tx.paymentMethod}</span>
                  </span>
                </td>
                <td className="py-4 text-slate-500 font-medium">{tx.counterNumber}</td>
                <td className="py-4 text-slate-500">{formatDate(tx.transactionDate)}</td>
                <td className="py-4 text-right">
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                    <CheckCircle2 size={11} />
                    <span>{tx.paymentStatus || 'Completed'}</span>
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
