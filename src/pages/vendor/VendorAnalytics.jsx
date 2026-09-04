import React from 'react';
import { BarChart3, TrendingUp, DollarSign, ShoppingBag, Users, Eye, Sparkles } from 'lucide-react';
import MetricCard from '../../components/charts/MetricCard';
import LineChart from '../../components/charts/LineChart';
import BarChart from '../../components/charts/BarChart';
import DonutChart from '../../components/charts/DonutChart';
import { useAuth } from '../../context/AuthContext';
import { useStoreData } from '../../context/StoreDataContext';
import { useTheme } from '../../context/ThemeContext';

export default function VendorAnalytics() {
  const { currentUser } = useAuth();
  const { stores, products } = useStoreData();
  const { formatPrice } = useTheme();

  const vendorStore = stores.find(s => s.id === currentUser?.storeId || s.vendorId === currentUser?.id) || stores[0];

  const salesTrend = [
    { label: 'Jan', value: 8400 },
    { label: 'Feb', value: 9200 },
    { label: 'Mar', value: 11400 },
    { label: 'Apr', value: 10800 },
    { label: 'May', value: 13500 },
    { label: 'Jun', value: 16200 },
    { label: 'Jul', value: 18450 }
  ];

  const hourlyTraffic = [
    { label: '10 AM', value: 140 },
    { label: '12 PM', value: 380 },
    { label: '2 PM', value: 520 },
    { label: '4 PM', value: 410 },
    { label: '6 PM', value: 760 },
    { label: '8 PM', value: 890 },
    { label: '10 PM', value: 310 }
  ];

  const categoryShare = [
    { label: 'Headphones', value: 42, color: '#3b82f6' },
    { label: 'Wearables', value: 28, color: '#10b981' },
    { label: 'Smart Home', value: 18, color: '#8b5cf6' },
    { label: 'Accessories', value: 12, color: '#f59e0b' }
  ];

  return (
    <div className="space-y-8">
      <div className="bg-white dark:bg-slate-800/90 rounded-3xl border border-slate-200 dark:border-slate-700/80 p-6 sm:p-8 space-y-2 shadow-sm">
        <h1 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2">
          <BarChart3 size={22} className="text-primary-600" />
          <span>Boutique Sales & Footfall Analytics</span>
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          In-depth breakdown of boutique conversions, peak mall shopping hours, and best sellers.
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Monthly Gross Sales"
          value="$18,450"
          change="+18.2% vs last month"
          icon={<DollarSign size={20} />}
          color="emerald"
        />
        <MetricCard
          title="Average Order Value"
          value="$164.20"
          change="+$12.40"
          icon={<TrendingUp size={20} />}
          color="primary"
        />
        <MetricCard
          title="Store Page Visits"
          value="14,280"
          change="+24.5%"
          icon={<Eye size={20} />}
          color="purple"
        />
        <MetricCard
          title="Conversion Rate"
          value="4.8%"
          change="+0.6%"
          icon={<Users size={20} />}
          color="amber"
        />
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <LineChart
          title="Monthly Revenue Growth ($)"
          data={salesTrend}
          color="#3b82f6"
          height={220}
        />
        <BarChart
          title="Peak Store Footfall (Shoppers / Hour)"
          data={hourlyTraffic}
          color="#8b5cf6"
          height={220}
        />
      </div>

      {/* Category Donut & Performance */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-center">
        <div className="lg:col-span-1">
          <DonutChart
            title="Revenue by Product Segment"
            data={categoryShare}
            size={180}
          />
        </div>

        <div className="lg:col-span-2 bg-white dark:bg-slate-800/90 rounded-3xl border border-slate-200 dark:border-slate-700/80 p-6 space-y-4 shadow-sm">
          <h3 className="text-base font-black text-slate-900 dark:text-white">
            Top Performing Boutique Products
          </h3>

          <div className="space-y-3 text-xs">
            {[
              { name: 'Sony WH-1000XM5 Wireless Noise-Cancelling', sales: '84 units sold', rev: '$29,316' },
              { name: 'Apple Watch Ultra 2 Titanium GPS + Cellular', sales: '42 units sold', rev: '$33,558' },
              { name: 'Marshall Stanmore III Bluetooth Speaker', sales: '29 units sold', rev: '$10,147' }
            ].map((prod, i) => (
              <div key={i} className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-900/60 flex items-center justify-between">
                <div>
                  <p className="font-bold text-slate-900 dark:text-white">{prod.name}</p>
                  <span className="text-[10px] text-slate-400">{prod.sales}</span>
                </div>
                <span className="font-black text-primary-600 dark:text-primary-400 text-sm">{prod.rev}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
