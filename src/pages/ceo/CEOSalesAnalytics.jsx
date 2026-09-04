import React from 'react';
import { ShoppingBag, TrendingUp, DollarSign, Clock, Store } from 'lucide-react';
import MetricCard from '../../components/charts/MetricCard';
import LineChart from '../../components/charts/LineChart';
import BarChart from '../../components/charts/BarChart';
import { useTheme } from '../../context/ThemeContext';

export default function CEOSalesAnalytics() {
  const { formatPrice } = useTheme();

  const hourlySalesVolume = [
    { label: '10 AM', value: 12000 },
    { label: '12 PM', value: 34000 },
    { label: '02 PM', value: 48000 },
    { label: '04 PM', value: 65000 },
    { label: '06 PM', value: 92000 },
    { label: '08 PM', value: 110000 },
    { label: '10 PM', value: 42000 }
  ];

  return (
    <div className="space-y-8">
      <div className="bg-white dark:bg-slate-800/90 rounded-3xl border border-slate-200 dark:border-slate-700/80 p-6 sm:p-8 space-y-2 shadow-sm">
        <h1 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2">
          <ShoppingBag size={22} className="text-indigo-600" />
          <span>Macro Sales Analytics & Purchase Velocity</span>
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Executive transaction velocity, average basket sizes, and peak shopping conversion windows.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <MetricCard
          title="Daily Average Gross Sales"
          value={formatPrice(403000)}
          change="Consistent weekday run rate"
          icon={<DollarSign size={20} />}
          color="emerald"
        />
        <MetricCard
          title="Average Basket Size"
          value="$124.50 / Transaction"
          change="+8.4% YoY item depth"
          icon={<ShoppingBag size={20} />}
          color="primary"
        />
        <MetricCard
          title="Peak Sales Window"
          value="06:30 PM - 08:45 PM"
          change="42% of daily revenue"
          icon={<Clock size={20} />}
          color="purple"
        />
      </div>

      <LineChart
        title="Hourly Mall-Wide Sales Revenue Progression ($)"
        data={hourlySalesVolume}
        color="#4f46e5"
        height={240}
      />
    </div>
  );
}
