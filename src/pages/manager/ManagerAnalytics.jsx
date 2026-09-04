import React from 'react';
import { BarChart3, TrendingUp, Users, ShoppingBag } from 'lucide-react';
import MetricCard from '../../components/charts/MetricCard';
import LineChart from '../../components/charts/LineChart';
import BarChart from '../../components/charts/BarChart';
import DonutChart from '../../components/charts/DonutChart';

export default function ManagerAnalytics() {
  const hourlyTraffic = [
    { label: '10 AM', value: 850 },
    { label: '12 PM', value: 2400 },
    { label: '02 PM', value: 3100 },
    { label: '04 PM', value: 4200 },
    { label: '06 PM', value: 5800 },
    { label: '08 PM', value: 6200 },
    { label: '10 PM', value: 2900 }
  ];

  const zoneDensity = [
    { label: 'Central Atrium', value: 38, color: '#9333ea' },
    { label: 'Level 3 Food Court', value: 28, color: '#3b82f6' },
    { label: 'CineMax Multiplex', value: 20, color: '#10b981' },
    { label: 'North Fashion Wing', value: 14, color: '#f59e0b' }
  ];

  return (
    <div className="space-y-8">
      <div className="bg-white dark:bg-slate-800/90 rounded-3xl border border-slate-200 dark:border-slate-700/80 p-6 sm:p-8 space-y-2 shadow-sm">
        <h1 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2">
          <BarChart3 size={22} className="text-purple-600" />
          <span>Operational Traffic & Mall Footfall Analytics</span>
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Infrared entrance beam counts, zone density heatmaps, and peak customer shopping velocity.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <MetricCard
          title="Daily Mall Footfall"
          value="28,450 Visitors"
          change="+16.5% vs last week"
          icon={<Users size={20} />}
          color="purple"
        />
        <MetricCard
          title="Peak Shopping Hour"
          value="07:00 PM - 09:00 PM"
          change="6,200 concurrent guests"
          icon={<TrendingUp size={20} />}
          color="emerald"
        />
        <MetricCard
          title="Dwell Duration Average"
          value="142 Minutes"
          change="High engagement index"
          icon={<ShoppingBag size={20} />}
          color="primary"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-center">
        <div className="lg:col-span-2">
          <LineChart
            title="Hourly Footfall Distribution Today"
            data={hourlyTraffic}
            color="#9333ea"
            height={220}
          />
        </div>
        <div className="lg:col-span-1">
          <DonutChart
            title="Zone Density Share (%)"
            data={zoneDensity}
            size={180}
          />
        </div>
      </div>
    </div>
  );
}
