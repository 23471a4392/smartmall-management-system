import React, { useState } from 'react';
import { ShoppingBag, TrendingUp, Store, Filter, Search } from 'lucide-react';
import { useMallOperations } from '../../context/MallOperationsContext';
import { useStoreData } from '../../context/StoreDataContext';
import { useTheme } from '../../context/ThemeContext';
import MetricCard from '../../components/charts/MetricCard';
import BarChart from '../../components/charts/BarChart';

export default function ManagerSales() {
  const { transactions } = useMallOperations();
  const { stores } = useStoreData();
  const { formatPrice } = useTheme();

  const totalSalesCount = transactions.length + 3420;
  const totalSalesVolume = transactions.reduce((sum, t) => sum + (t.totalAmount || 0), 0) + 482000;
  const avgOrderValue = totalSalesVolume / totalSalesCount;

  const salesByStoreData = [
    { label: 'Urban Fashion', value: 920 },
    { label: 'Apex Electronics', value: 740 },
    { label: 'FreshMart Organic', value: 1150 },
    { label: 'Beauty Palace', value: 680 },
    { label: 'Footwear Lounge', value: 520 }
  ];

  return (
    <div className="space-y-8">
      <div className="bg-white dark:bg-slate-800/90 rounded-3xl border border-slate-200 dark:border-slate-700/80 p-6 sm:p-8 space-y-2 shadow-sm">
        <h1 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2">
          <ShoppingBag size={22} className="text-purple-600" />
          <span>Mall Sales & Order Volumes Analytics</span>
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Track sales unit velocity across all tenant stores, floor levels, and POS counter terminals.
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <MetricCard
          title="Total Units Sold"
          value={`${totalSalesCount.toLocaleString()} Orders`}
          change="+12.8% this month"
          icon={<ShoppingBag size={20} />}
          color="emerald"
        />
        <MetricCard
          title="Gross Sales Volume"
          value={formatPrice(totalSalesVolume)}
          change="Across all tenant stores"
          icon={<TrendingUp size={20} />}
          color="purple"
        />
        <MetricCard
          title="Average Transaction Value"
          value={formatPrice(avgOrderValue)}
          change="Per customer basket"
          icon={<Store size={20} />}
          color="primary"
        />
      </div>

      <BarChart
        title="Sales Order Volume by Tenant Store (Units)"
        data={salesByStoreData}
        color="#9333ea"
        height={220}
      />
    </div>
  );
}
