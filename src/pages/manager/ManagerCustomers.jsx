import React, { useState } from 'react';
import { Users, Search, Award, DollarSign, ShoppingBag, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';

export default function ManagerCustomers() {
  const { users } = useAuth();
  const { formatPrice } = useTheme();
  const [searchQuery, setSearchQuery] = useState('');

  const customers = users.filter(u => u.role === 'customer');

  const filtered = customers.filter(c =>
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="bg-white dark:bg-slate-800/90 rounded-3xl border border-slate-200 dark:border-slate-700/80 p-6 sm:p-8 space-y-6 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100 dark:border-slate-700">
        <div>
          <h1 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2">
            <Users size={22} className="text-purple-600" />
            <span>Mall Registered Customers & VIP Loyalty</span>
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Customer directory, loyalty points tiers, and aggregate spending history.
          </p>
        </div>

        <span className="bg-purple-50 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 font-bold text-xs px-3.5 py-1.5 rounded-full border border-purple-200 dark:border-purple-800 self-start sm:self-center">
          {customers.length} Shoppers Enrolled
        </span>
      </div>

      <div className="relative w-full sm:w-80">
        <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          placeholder="Search customer by name or email..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl pl-9 pr-3.5 py-2 text-xs text-slate-900 dark:text-white outline-none focus:border-purple-500"
        />
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-slate-100 dark:border-slate-700 text-slate-400 uppercase text-[10px] tracking-wider">
              <th className="py-3 font-bold">Customer Name</th>
              <th className="py-3 font-bold">Email Address</th>
              <th className="py-3 font-bold">Phone</th>
              <th className="py-3 font-bold">Loyalty Points</th>
              <th className="py-3 font-bold">Joined Date</th>
              <th className="py-3 font-bold text-right">Account Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-700/60">
            {filtered.map((c) => (
              <tr key={c.id} className="hover:bg-slate-50 dark:hover:bg-slate-700/40 transition">
                <td className="py-4">
                  <div className="flex items-center gap-3">
                    <img
                      src={c.avatar}
                      alt={c.name}
                      className="w-9 h-9 rounded-xl object-cover ring-1 ring-slate-200 dark:ring-slate-700"
                    />
                    <span className="font-bold text-slate-900 dark:text-white">{c.name}</span>
                  </div>
                </td>
                <td className="py-4 text-slate-600 dark:text-slate-300 font-mono">{c.email}</td>
                <td className="py-4 text-slate-500">{c.phone || '+1 (555) 000-0000'}</td>
                <td className="py-4">
                  <span className="font-bold text-purple-600 dark:text-purple-400">
                    ★ {c.loyaltyPoints || 120} Pts
                  </span>
                </td>
                <td className="py-4 text-slate-500">{c.joinedDate || '2024-01-15'}</td>
                <td className="py-4 text-right">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                    Active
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
