import React, { useState } from 'react';
import { DollarSign, TrendingUp, TrendingDown, CreditCard, ShieldCheck, Filter, Search } from 'lucide-react';
import { useMallOperations } from '../../context/MallOperationsContext';
import { useTheme } from '../../context/ThemeContext';
import MetricCard from '../../components/charts/MetricCard';
import BarChart from '../../components/charts/BarChart';
import { formatDate } from '../../utils/formatters';

export default function ManagerFinancial() {
  const { transactions } = useMallOperations();
  const { formatPrice } = useTheme();

  const [periodFilter, setPeriodFilter] = useState('Monthly');

  // Calculate live financial figures
  const txTotal = transactions.reduce((sum, t) => sum + (t.totalAmount || 0), 0);
  const totalRevenue = txTotal + 1850000;
  const dailyRevenue = txTotal > 0 ? txTotal : 45200;
  const weeklyRevenue = 285400 + txTotal;
  const monthlyRevenue = 840000 + txTotal;
  const yearlyRevenue = 9650000 + txTotal;

  const totalExpenses = 420000;
  const netRevenue = monthlyRevenue - totalExpenses;
  const profitMargin = ((netRevenue / monthlyRevenue) * 100).toFixed(1);
  const pendingPayments = 14500;

  const financialTransactions = [
    { id: 'FIN-8801', date: '2024-09-02', category: 'Retail Sales', revenue: txTotal || 12450, expense: 0, method: 'Multi-POS', store: 'Urban Fashion', status: 'Settled' },
    { id: 'FIN-8802', date: '2024-09-02', category: 'Tenant Lease Rental', revenue: 45000, expense: 0, method: 'Direct Bank Wire', store: 'Apex Electronics', status: 'Settled' },
    { id: 'FIN-8803', date: '2024-09-01', category: 'Plaza Maintenance & HVAC', revenue: 0, expense: 12500, method: 'Corporate Cheque', store: 'Central Facilities', status: 'Settled' },
    { id: 'FIN-8804', date: '2024-09-01', category: 'Food Court Concession', revenue: 18400, expense: 0, method: 'UPI Settlement', store: 'Spice Route Atrium', status: 'Settled' },
    { id: 'FIN-8805', date: '2024-08-31', category: 'Security & Housekeeping', revenue: 0, expense: 18000, method: 'Bank Transfer', store: 'Mall Operations', status: 'Settled' },
    { id: 'FIN-8806', date: '2024-08-31', category: 'Parking Fee Revenue', revenue: 9800, expense: 0, method: 'Automated FastTag', store: 'Underground Parking', status: 'Settled' },
    { id: 'FIN-8807', date: '2024-08-30', category: 'Cinema Box Office Royalty', revenue: 26500, expense: 0, method: 'Credit Card Merchant', store: 'CineMax IMAX', status: 'Settled' }
  ];

  const barChartData = [
    { label: 'Jan', value: 720000 },
    { label: 'Feb', value: 780000 },
    { label: 'Mar', value: 810000 },
    { label: 'Apr', value: 840000 },
    { label: 'May', value: 890000 },
    { label: 'Jun', value: 920000 },
    { label: 'Jul', value: 960000 },
    { label: 'Aug', value: 1040000 }
  ];

  return (
    <div className="space-y-8">
      <div className="bg-white dark:bg-slate-800/90 rounded-3xl border border-slate-200 dark:border-slate-700/80 p-6 sm:p-8 space-y-2 shadow-sm">
        <h1 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2">
          <DollarSign size={22} className="text-purple-600" />
          <span>Financial Management & Profit Ledger</span>
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Executive income statements, operational expenses, gross profit, and tenant lease settlements.
        </p>
      </div>

      {/* Main KPI Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Total Yearly Revenue"
          value={formatPrice(yearlyRevenue)}
          change="+14.2% YoY"
          icon={<DollarSign size={20} />}
          color="emerald"
        />
        <MetricCard
          title="Monthly Gross Revenue"
          value={formatPrice(monthlyRevenue)}
          change="+8.9% MoM"
          icon={<TrendingUp size={20} />}
          color="primary"
        />
        <MetricCard
          title="Net Operating Profit"
          value={formatPrice(netRevenue)}
          change={`${profitMargin}% Net Margin`}
          icon={<TrendingUp size={20} />}
          color="purple"
        />
        <MetricCard
          title="Operating Expenses"
          value={formatPrice(totalExpenses)}
          change="Facilities, Power & Staff"
          icon={<TrendingDown size={20} />}
          color="rose"
        />
      </div>

      {/* Period Revenue Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="p-4 rounded-2xl bg-white dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700 space-y-1">
          <span className="text-[10px] uppercase font-bold text-slate-400">Daily Revenue</span>
          <div className="text-lg font-black text-slate-900 dark:text-white">{formatPrice(dailyRevenue)}</div>
          <span className="text-[10px] text-emerald-600 font-semibold">Today's settlements</span>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700 space-y-1">
          <span className="text-[10px] uppercase font-bold text-slate-400">Weekly Revenue</span>
          <div className="text-lg font-black text-slate-900 dark:text-white">{formatPrice(weeklyRevenue)}</div>
          <span className="text-[10px] text-emerald-600 font-semibold">Last 7 calendar days</span>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700 space-y-1">
          <span className="text-[10px] uppercase font-bold text-slate-400">Monthly Revenue</span>
          <div className="text-lg font-black text-purple-600 dark:text-purple-400">{formatPrice(monthlyRevenue)}</div>
          <span className="text-[10px] text-purple-600 font-semibold">Active billing cycle</span>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700 space-y-1">
          <span className="text-[10px] uppercase font-bold text-slate-400">Pending Receivables</span>
          <div className="text-lg font-black text-amber-600">{formatPrice(pendingPayments)}</div>
          <span className="text-[10px] text-amber-600 font-semibold">Tenant clearing balance</span>
        </div>
      </div>

      {/* Chart */}
      <BarChart
        title="2024 Monthly Revenue Inflow ($)"
        data={barChartData}
        color="#9333ea"
        height={220}
      />

      {/* Financial Transactions Table */}
      <div className="bg-white dark:bg-slate-800/90 rounded-3xl border border-slate-200 dark:border-slate-700/80 p-6 space-y-4 shadow-sm">
        <h3 className="font-extrabold text-sm text-slate-900 dark:text-white">
          Financial Ledger Entries & Inflow/Outflow
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-100 dark:border-slate-700 text-slate-400 uppercase text-[10px] tracking-wider">
                <th className="py-3 font-bold">Transaction ID</th>
                <th className="py-3 font-bold">Date</th>
                <th className="py-3 font-bold">Category</th>
                <th className="py-3 font-bold">Store / Entity</th>
                <th className="py-3 font-bold">Revenue In</th>
                <th className="py-3 font-bold">Expense Out</th>
                <th className="py-3 font-bold">Payment Method</th>
                <th className="py-3 font-bold text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-700/60">
              {financialTransactions.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50 dark:hover:bg-slate-700/40 transition">
                  <td className="py-4 font-mono font-bold text-purple-600 dark:text-purple-400">{item.id}</td>
                  <td className="py-4 text-slate-500">{item.date}</td>
                  <td className="py-4 font-bold text-slate-900 dark:text-white">{item.category}</td>
                  <td className="py-4 text-slate-600 dark:text-slate-300">{item.store}</td>
                  <td className="py-4 font-black text-emerald-600">
                    {item.revenue > 0 ? formatPrice(item.revenue) : '-'}
                  </td>
                  <td className="py-4 font-black text-rose-600">
                    {item.expense > 0 ? formatPrice(item.expense) : '-'}
                  </td>
                  <td className="py-4 text-slate-600 dark:text-slate-300">{item.method}</td>
                  <td className="py-4 text-right">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                      {item.status}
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
