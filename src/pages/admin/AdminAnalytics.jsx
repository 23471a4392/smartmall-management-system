import React from 'react';
import { BarChart3, TrendingUp, DollarSign, Users, ShoppingBag, Store } from 'lucide-react';
import MetricCard from '../../components/charts/MetricCard';
import LineChart from '../../components/charts/LineChart';
import BarChart from '../../components/charts/BarChart';
import DonutChart from '../../components/charts/DonutChart';

export default function AdminAnalytics() {
  const trafficData = [
    { label: 'Mon', value: 14200 },
    { label: 'Tue', value: 16800 },
    { label: 'Wed', value: 18500 },
    { label: 'Thu', value: 19400 },
    { label: 'Fri', value: 28900 },
    { label: 'Sat', value: 42000 },
    { label: 'Sun', value: 36500 }
  ];

  const salesVolume = [
    { label: 'Week 1', value: 24500 },
    { label: 'Week 2', value: 29800 },
    { label: 'Week 3', value: 34200 },
    { label: 'Week 4', value: 39950 }
  ];

  const channelDistribution = [
    { label: 'Mall Pickup Lockers', value: 48, color: '#9333ea' },
    { label: 'Standard Doorstep', value: 36, color: '#3b82f6' },
    { label: 'Express Rapid Fleet', value: 16, color: '#10b981' }
  ];

  return (
    <div className="space-y-8">
      <div className="bg-white dark:bg-slate-800/90 rounded-3xl border border-slate-200 dark:border-slate-700/80 p-6 sm:p-8 space-y-2 shadow-sm">
        <h1 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2">
          <BarChart3 size={22} className="text-purple-600" />
          <span>Mall Enterprise Analytics & Telemetry</span>
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Executive performance indicators, customer conversion pipelines, and omnichannel fulfillment metrics.
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Weekly Plaza Visitors"
          value="176,300"
          change="+14.8% vs prior week"
          icon={<Users size={20} />}
          color="primary"
        />
        <MetricCard
          title="Avg Order Basket Size"
          value="$142.80"
          change="+$8.40 lift"
          icon={<DollarSign size={20} />}
          color="emerald"
        />
        <MetricCard
          title="Locker Pickup Rate"
          value="48.2%"
          change="Saves $1.2k courier fees"
          icon={<ShoppingBag size={20} />}
          color="purple"
        />
        <MetricCard
          title="Customer Retention"
          value="68.4%"
          change="High repeat visits"
          icon={<TrendingUp size={20} />}
          color="amber"
        />
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <LineChart
          title="Daily Footfall & Digital Visitors"
          data={trafficData}
          color="#8b5cf6"
          height={220}
        />
        <BarChart
          title="Weekly Revenue Velocity ($)"
          data={salesVolume}
          color="#3b82f6"
          height={220}
        />
      </div>

      {/* Donut Chart and Channel Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-center">
        <div className="lg:col-span-1">
          <DonutChart
            title="Omnichannel Fulfillment Share"
            data={channelDistribution}
            size={180}
          />
        </div>

        <div className="lg:col-span-2 bg-white dark:bg-slate-800/90 rounded-3xl border border-slate-200 dark:border-slate-700/80 p-6 space-y-4 shadow-sm">
          <h3 className="text-base font-black text-slate-900 dark:text-white">
            Top Grossing Mall Boutiques
          </h3>

          <div className="space-y-3 text-xs">
            {[
              { name: 'Apex Electronics', floor: 'Ground Floor G-101', rev: '$48,920', growth: '+28%' },
              { name: 'Urban Fashion Boutique', floor: 'First Floor F-205', rev: '$34,180', growth: '+19%' },
              { name: 'Prestige Italian Tailors', floor: 'Ground Floor G-108', rev: '$29,400', growth: '+12%' }
            ].map((store, idx) => (
              <div key={idx} className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-900/60 flex items-center justify-between">
                <div>
                  <p className="font-bold text-slate-900 dark:text-white">{store.name}</p>
                  <span className="text-[10px] text-slate-400">{store.floor}</span>
                </div>
                <div className="text-right">
                  <span className="font-black text-purple-600 dark:text-purple-400 text-sm block">{store.rev}</span>
                  <span className="text-[10px] text-emerald-600 font-bold">{store.growth} MoM</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
