import React, { useState } from 'react';
import { Store, TrendingUp, Award, Users, Search, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import MetricCard from '../../components/charts/MetricCard';
import { useStoreData } from '../../context/StoreDataContext';
import { useTheme } from '../../context/ThemeContext';

export default function CEOStorePerformance() {
  const { stores } = useStoreData();
  const { formatPrice } = useTheme();
  const [searchQuery, setSearchQuery] = useState('');

  const rankedStores = [
    { rank: 1, name: 'Urban Fashion', category: 'Fashion', floor: 'Ground Floor', revenue: 420000, footfall: '48,000', conversion: '18.4%', trend: '+24%', isTop: true },
    { rank: 2, name: 'Apex Electronics', category: 'Electronics', floor: 'First Floor', revenue: 385000, footfall: '36,000', conversion: '14.2%', trend: '+19%' },
    { rank: 3, name: 'FreshMart Organic', category: 'Groceries', floor: 'Ground Floor', revenue: 295000, footfall: '54,000', conversion: '26.8%', trend: '+15%' },
    { rank: 4, name: 'Beauty Palace', category: 'Cosmetics', floor: 'First Floor', revenue: 210000, footfall: '28,000', conversion: '16.5%', trend: '+11%' },
    { rank: 5, name: 'Footwear Lounge', category: 'Footwear', floor: 'Ground Floor', revenue: 165000, footfall: '22,000', conversion: '12.8%', trend: '+8%' },
    { rank: 6, name: 'Kids World Plaza', category: 'Toys', floor: 'Second Floor', revenue: 98000, footfall: '14,000', conversion: '9.2%', trend: '-4%', isLow: true }
  ];

  const filtered = rankedStores.filter(s =>
    s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-8">
      <div className="bg-white dark:bg-slate-800/90 rounded-3xl border border-slate-200 dark:border-slate-700/80 p-6 sm:p-8 space-y-2 shadow-sm">
        <h1 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2">
          <Store size={22} className="text-indigo-600" />
          <span>Tenant Store Performance & Sales Efficiency</span>
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Commercial lease rankings, store sales conversion rates, footfall capture, and top/low performers.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <MetricCard
          title="Top Performing Tenant"
          value="Urban Fashion"
          change="$420,000 / month (+24%)"
          icon={<Award size={20} />}
          color="emerald"
        />
        <MetricCard
          title="Highest Footfall Magnet"
          value="FreshMart Organic"
          change="54,000 Monthly Visitors"
          icon={<Users size={20} />}
          color="primary"
        />
        <MetricCard
          title="Average Conversion Rate"
          value="17.2%"
          change="Shoppers who complete purchase"
          icon={<TrendingUp size={20} />}
          color="purple"
        />
      </div>

      {/* Store Rankings Table */}
      <div className="bg-white dark:bg-slate-800/90 rounded-3xl border border-slate-200 dark:border-slate-700/80 p-6 space-y-4 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <h3 className="font-extrabold text-sm text-slate-900 dark:text-white">
            Mall Commercial Store Rankings
          </h3>

          <div className="relative w-full sm:w-72">
            <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search store or category..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl pl-9 pr-3.5 py-1.5 text-xs text-slate-900 dark:text-white outline-none focus:border-indigo-500"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-100 dark:border-slate-700 text-slate-400 uppercase text-[10px] tracking-wider">
                <th className="py-3 font-bold">Rank</th>
                <th className="py-3 font-bold">Store</th>
                <th className="py-3 font-bold">Category</th>
                <th className="py-3 font-bold">Location</th>
                <th className="py-3 font-bold">Monthly Revenue</th>
                <th className="py-3 font-bold">Monthly Footfall</th>
                <th className="py-3 font-bold">Conversion</th>
                <th className="py-3 font-bold text-right">Trend</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-700/60">
              {filtered.map((st) => (
                <tr key={st.rank} className="hover:bg-slate-50 dark:hover:bg-slate-700/40 transition">
                  <td className="py-4 font-mono font-bold text-indigo-600 dark:text-indigo-400">
                    #{st.rank}
                  </td>
                  <td className="py-4 font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
                    <span>{st.name}</span>
                    {st.isTop && (
                      <span className="bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 text-[9px] font-black px-1.5 py-0.2 rounded-full uppercase">
                        Top Performer
                      </span>
                    )}
                    {st.isLow && (
                      <span className="bg-rose-100 dark:bg-rose-950 text-rose-800 dark:text-rose-300 text-[9px] font-black px-1.5 py-0.2 rounded-full uppercase">
                        Needs Attention
                      </span>
                    )}
                  </td>
                  <td className="py-4 text-slate-600 dark:text-slate-300">{st.category}</td>
                  <td className="py-4 text-slate-500">{st.floor}</td>
                  <td className="py-4 font-black text-slate-900 dark:text-white">{formatPrice(st.revenue)}</td>
                  <td className="py-4 text-slate-600 dark:text-slate-300 font-bold">{st.footfall}</td>
                  <td className="py-4 font-bold text-indigo-600 dark:text-indigo-400">{st.conversion}</td>
                  <td className="py-4 text-right">
                    <span
                      className={`inline-flex items-center gap-1 font-bold ${
                        st.trend.startsWith('+') ? 'text-emerald-600' : 'text-rose-600'
                      }`}
                    >
                      {st.trend.startsWith('+') ? <ArrowUpRight size={13} /> : <ArrowDownRight size={13} />}
                      <span>{st.trend}</span>
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
