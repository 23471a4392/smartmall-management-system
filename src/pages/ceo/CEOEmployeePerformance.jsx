import React from 'react';
import { Users, Award, TrendingUp, DollarSign, CheckCircle2, ShieldCheck } from 'lucide-react';
import MetricCard from '../../components/charts/MetricCard';
import BarChart from '../../components/charts/BarChart';
import { useTheme } from '../../context/ThemeContext';

export default function CEOEmployeePerformance() {
  const { formatPrice } = useTheme();

  const departmentSales = [
    { label: 'Fashion & Apparel', value: 420000 },
    { label: 'Electronics & Tech', value: 385000 },
    { label: 'Groceries & Gourmet', value: 295000 },
    { label: 'Dining & Hospitality', value: 210000 },
    { label: 'Beauty & Wellness', value: 165000 }
  ];

  return (
    <div className="space-y-8">
      <div className="bg-white dark:bg-slate-800/90 rounded-3xl border border-slate-200 dark:border-slate-700/80 p-6 sm:p-8 space-y-2 shadow-sm">
        <h1 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2">
          <Users size={22} className="text-indigo-600" />
          <span>Workforce Productivity & Departmental Performance</span>
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Executive human capital analytics, revenue per FTE employee, and cross-department efficiency indexes.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Total Mall Staff (FTE)"
          value="42 Active Staff"
          change="Across 15 retail tenants"
          icon={<Users size={20} />}
          color="primary"
        />
        <MetricCard
          title="Average Sales / Employee"
          value={formatPrice(35200)}
          change="+14.2% productivity index"
          icon={<DollarSign size={20} />}
          color="emerald"
        />
        <MetricCard
          title="Workforce Efficiency"
          value="95.4 / 100"
          change="Attendance & Customer Rating"
          icon={<Award size={20} />}
          color="purple"
        />
        <MetricCard
          title="Staff Retention Rate"
          value="94.8%"
          change="Industry benchmark 82%"
          icon={<ShieldCheck size={20} />}
          color="blue"
        />
      </div>

      <BarChart
        title="Revenue Output by Commercial Department ($)"
        data={departmentSales}
        color="#4f46e5"
        height={220}
      />

      {/* Top Performers */}
      <div className="bg-white dark:bg-slate-800/90 rounded-3xl border border-slate-200 dark:border-slate-700/80 p-6 space-y-4 shadow-sm">
        <h3 className="font-extrabold text-sm text-slate-900 dark:text-white">
          Executive Staff Laureates & Top Producers
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          {[
            { name: 'John Miller', role: 'Counter 04 Specialist', store: 'Urban Fashion', score: '98%', sales: '$107,000' },
            { name: 'Elena Rostova', role: 'TechZone Senior Cashier', store: 'Apex Electronics', score: '96%', sales: '$89,400' },
            { name: 'Marcus Vance', role: 'Produce Floor Lead', store: 'FreshMart Organic', score: '93%', sales: '$76,200' }
          ].map((top, idx) => (
            <div key={idx} className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-900 dark:text-white">#{idx+1} {top.name}</span>
                <span className="text-[10px] font-bold text-emerald-600 bg-emerald-100 dark:bg-emerald-950 px-2 py-0.5 rounded-full">{top.score} Score</span>
              </div>
              <p className="text-slate-400">{top.role} • {top.store}</p>
              <div className="pt-2 border-t border-slate-200/60 dark:border-slate-800 font-black text-indigo-600 text-sm">
                Generated {top.sales}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
