import React from 'react';
import { LineChart, TrendingUp, Award, Building2, CheckCircle2 } from 'lucide-react';
import MetricCard from '../../components/charts/MetricCard';
import BarChart from '../../components/charts/BarChart';
import { useTheme } from '../../context/ThemeContext';

export default function CEOGrowthAnalytics() {
  const { formatPrice } = useTheme();

  const multiYearGrowth = [
    { label: '2021', value: 8200000 },
    { label: '2022', value: 9800000 },
    { label: '2023', value: 11400000 },
    { label: '2024 (E)', value: 13800000 },
    { label: '2025 (P)', value: 16500000 }
  ];

  return (
    <div className="space-y-8">
      <div className="bg-white dark:bg-slate-800/90 rounded-3xl border border-slate-200 dark:border-slate-700/80 p-6 sm:p-8 space-y-2 shadow-sm">
        <h1 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2">
          <LineChart size={22} className="text-indigo-600" />
          <span>Strategic Growth Analytics & Enterprise Projections</span>
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          5-year enterprise revenue CAGR, expansion feasibility models, and tenant waitlist pipeline.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <MetricCard
          title="Revenue 3-Year CAGR"
          value="18.9% Compound"
          change="Double industry average"
          icon={<TrendingUp size={20} />}
          color="emerald"
        />
        <MetricCard
          title="Tenant Waitlist Demand"
          value="24 Brands Waiting"
          change="3.4x oversubscribed GLA"
          icon={<Building2 size={20} />}
          color="primary"
        />
        <MetricCard
          title="Phase 2 Wing Expansion"
          value="Planned Q2 2025"
          change="+350,000 Sq.Ft Expansion"
          icon={<Award size={20} />}
          color="purple"
        />
      </div>

      <BarChart
        title="5-Year Revenue Growth Trajectory ($)"
        data={multiYearGrowth}
        color="#4f46e5"
        height={240}
      />
    </div>
  );
}
