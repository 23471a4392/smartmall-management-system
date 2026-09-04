import React from 'react';
import { PieChart, Users, Heart, Award, ArrowUpRight, DollarSign } from 'lucide-react';
import MetricCard from '../../components/charts/MetricCard';
import DonutChart from '../../components/charts/DonutChart';
import BarChart from '../../components/charts/BarChart';
import { useTheme } from '../../context/ThemeContext';

export default function CEOCustomerAnalytics() {
  const { formatPrice } = useTheme();

  const loyaltyTiers = [
    { label: 'Diamond Elite (25k+ pts)', value: 12, color: '#4f46e5' },
    { label: 'Platinum VIP (10k+ pts)', value: 24, color: '#8b5cf6' },
    { label: 'Gold Preferred (5k+ pts)', value: 36, color: '#06b6d4' },
    { label: 'Silver Member', value: 28, color: '#64748b' }
  ];

  const ageDemographics = [
    { label: '18-24 yrs', value: 22 },
    { label: '25-34 yrs', value: 42 },
    { label: '35-49 yrs', value: 24 },
    { label: '50+ yrs', value: 12 }
  ];

  return (
    <div className="space-y-8">
      <div className="bg-white dark:bg-slate-800/90 rounded-3xl border border-slate-200 dark:border-slate-700/80 p-6 sm:p-8 space-y-2 shadow-sm">
        <h1 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2">
          <PieChart size={22} className="text-indigo-600" />
          <span>Customer Cohorts, Lifetime Value (LTV) & Loyalty</span>
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Macro customer retention, demographic segmentation, and average spend per visitor.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Total Registered Shoppers"
          value="48,250 Shoppers"
          change="+22.4% YoY Member Growth"
          icon={<Users size={20} />}
          color="primary"
        />
        <MetricCard
          title="Customer Lifetime Value (LTV)"
          value={formatPrice(4250)}
          change="Average 3-year cohort spend"
          icon={<DollarSign size={20} />}
          color="emerald"
        />
        <MetricCard
          title="Repeat Purchase Rate"
          value="68.4%"
          change="High shopper loyalty"
          icon={<Heart size={20} />}
          color="purple"
        />
        <MetricCard
          title="Customer Retention Rate"
          value="84.2%"
          change="Top decile in retail malls"
          icon={<ArrowUpRight size={20} />}
          color="blue"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-center">
        <div className="lg:col-span-1">
          <DonutChart
            title="VIP Loyalty Tier Share (%)"
            data={loyaltyTiers}
            size={180}
          />
        </div>

        <div className="lg:col-span-2">
          <BarChart
            title="Customer Age Demographics (%)"
            data={ageDemographics}
            color="#4f46e5"
            height={220}
          />
        </div>
      </div>
    </div>
  );
}
