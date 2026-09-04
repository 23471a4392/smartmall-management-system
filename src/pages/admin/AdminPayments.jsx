import React from 'react';
import { CreditCard, DollarSign, ArrowUpRight, TrendingUp, ShieldCheck, Download } from 'lucide-react';
import MetricCard from '../../components/charts/MetricCard';
import LineChart from '../../components/charts/LineChart';
import { useOrder } from '../../context/OrderContext';
import { useTheme } from '../../context/ThemeContext';
import { formatDate } from '../../utils/formatters';

export default function AdminPayments() {
  const { orders } = useOrder();
  const { formatPrice } = useTheme();

  const totalGross = orders.reduce((sum, o) => sum + (o.totalAmount || 0), 0);
  const mallCommission = totalGross * 0.12; // 12% mall commission
  const merchantPayouts = totalGross * 0.88; // 88% merchant payout

  const revenueTrend = [
    { label: 'Week 1', value: 24500 },
    { label: 'Week 2', value: 29800 },
    { label: 'Week 3', value: 34200 },
    { label: 'Week 4', value: 39950 }
  ];

  return (
    <div className="space-y-8">
      <div className="bg-white dark:bg-slate-800/90 rounded-3xl border border-slate-200 dark:border-slate-700/80 p-6 sm:p-8 space-y-2 shadow-sm">
        <h1 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2">
          <CreditCard size={22} className="text-purple-600" />
          <span>Payment Gateway & Revenue Commission Splits</span>
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Simulated financial ledger, tenant payout settlements, and plaza platform commissions.
        </p>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <MetricCard
          title="Total Gross Processed"
          value={formatPrice(totalGross || 128450)}
          change="+18.4% vs last period"
          icon={<DollarSign size={20} />}
          color="primary"
        />
        <MetricCard
          title="Mall Platform Revenue (12%)"
          value={formatPrice(mallCommission || 15414)}
          change="Retained platform fees"
          icon={<TrendingUp size={20} />}
          color="emerald"
        />
        <MetricCard
          title="Merchant Disbursals (88%)"
          value={formatPrice(merchantPayouts || 113036)}
          change="Automated weekly ACH"
          icon={<CreditCard size={20} />}
          color="purple"
        />
      </div>

      {/* Line Chart */}
      <LineChart
        title="Weekly Transaction Volume ($)"
        data={revenueTrend}
        color="#9333ea"
        height={220}
      />

      {/* Transactions Table */}
      <div className="bg-white dark:bg-slate-800/90 rounded-3xl border border-slate-200 dark:border-slate-700/80 p-6 space-y-6 shadow-sm">
        <h3 className="text-base font-black text-slate-900 dark:text-white">
          Simulated Payment Transactions
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-100 dark:border-slate-700 text-slate-400 uppercase text-[10px] tracking-wider">
                <th className="py-3 font-bold">Transaction ID</th>
                <th className="py-3 font-bold">Order #</th>
                <th className="py-3 font-bold">Method</th>
                <th className="py-3 font-bold">Date</th>
                <th className="py-3 font-bold">Gross Total</th>
                <th className="py-3 font-bold">Mall Fee (12%)</th>
                <th className="py-3 font-bold">Merchant Net</th>
                <th className="py-3 font-bold text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-700/60">
              {orders.slice(0, 8).map((order, idx) => (
                <tr key={order.id} className="hover:bg-slate-50 dark:hover:bg-slate-700/40 transition">
                  <td className="py-4 font-mono font-bold text-purple-600 dark:text-purple-400">
                    TXN-{(948210 + idx * 77)}
                  </td>
                  <td className="py-4 font-bold text-slate-900 dark:text-white">
                    {order.orderNumber || order.id}
                  </td>
                  <td className="py-4 text-slate-500">{order.paymentMethod}</td>
                  <td className="py-4 text-slate-500">{formatDate(order.createdAt)}</td>
                  <td className="py-4 font-black text-slate-900 dark:text-white">
                    {formatPrice(order.totalAmount)}
                  </td>
                  <td className="py-4 font-semibold text-emerald-600">
                    {formatPrice(order.totalAmount * 0.12)}
                  </td>
                  <td className="py-4 font-semibold text-slate-700 dark:text-slate-300">
                    {formatPrice(order.totalAmount * 0.88)}
                  </td>
                  <td className="py-4 text-right">
                    <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                      Settled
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
