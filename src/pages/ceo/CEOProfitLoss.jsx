import React from 'react';
import { Scale, TrendingUp, TrendingDown, DollarSign, PieChart, AlertTriangle } from 'lucide-react';
import MetricCard from '../../components/charts/MetricCard';
import BarChart from '../../components/charts/BarChart';
import DonutChart from '../../components/charts/DonutChart';
import { useTheme } from '../../context/ThemeContext';

export default function CEOProfitLoss() {
  const { formatPrice } = useTheme();

  const totalIncome = 12850000;
  const totalExpenses = 4850000;
  const grossProfit = 8000000;
  const netMargin = 38.2;
  const grossMargin = 62.3;

  const expenseBreakdown = [
    { label: 'Facility Maintenance & Utilities', value: 1850000, color: '#ef4444' },
    { label: 'Staff Payroll & Operations', value: 1450000, color: '#f59e0b' },
    { label: 'Security & Surveillance', value: 650000, color: '#8b5cf6' },
    { label: 'Marketing & Digital Ads', value: 520000, color: '#3b82f6' },
    { label: 'Insurance & Taxes', value: 380000, color: '#64748b' }
  ];

  const monthlyProfitTrend = [
    { label: 'Jan', value: 580000 },
    { label: 'Feb', value: 620000 },
    { label: 'Mar', value: 650000 },
    { label: 'Apr', value: 690000 },
    { label: 'May', value: 740000 },
    { label: 'Jun', value: 780000 },
    { label: 'Jul', value: 830000 },
    { label: 'Aug', value: 890000 }
  ];

  return (
    <div className="space-y-8">
      <div className="bg-white dark:bg-slate-800/90 rounded-3xl border border-slate-200 dark:border-slate-700/80 p-6 sm:p-8 space-y-2 shadow-sm">
        <h1 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2">
          <Scale size={22} className="text-indigo-600" />
          <span>Executive Profit & Loss Statement (P&L)</span>
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Audited income statements, operational cost drivers, margin analysis, and expense management.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Total Operating Income"
          value={formatPrice(totalIncome)}
          change="+19.2% YoY Inflow"
          icon={<DollarSign size={20} />}
          color="emerald"
        />
        <MetricCard
          title="Total Operating Expenses"
          value={formatPrice(totalExpenses)}
          change="37.7% of gross income"
          icon={<TrendingDown size={20} />}
          color="rose"
        />
        <MetricCard
          title="Gross Profit Margin"
          value={`${grossMargin}%`}
          change="High operational leverage"
          icon={<TrendingUp size={20} />}
          color="primary"
        />
        <MetricCard
          title="Net Profit Margin"
          value={`${netMargin}%`}
          change={`Net: ${formatPrice(grossProfit)}`}
          icon={<Scale size={20} />}
          color="purple"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-center">
        <div className="lg:col-span-2">
          <BarChart
            title="Monthly Net Profit Growth ($)"
            data={monthlyProfitTrend}
            color="#4f46e5"
            height={220}
          />
        </div>

        <div className="lg:col-span-1">
          <DonutChart
            title="Operational Expense Drivers"
            data={expenseBreakdown}
            size={180}
          />
        </div>
      </div>

      {/* Expense Ledger */}
      <div className="bg-white dark:bg-slate-800/90 rounded-3xl border border-slate-200 dark:border-slate-700/80 p-6 space-y-4 shadow-sm">
        <h3 className="font-extrabold text-sm text-slate-900 dark:text-white">
          Cost Center Breakdown & Loss Mitigation Points
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2">
            <h4 className="font-bold text-slate-900 dark:text-white">1. HVAC & Utility Optimization</h4>
            <p className="text-slate-500 leading-relaxed">
              Solar rooftop integration lowered central cooling grid electricity consumption by 24.5%, saving $340,000 annualized.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2">
            <h4 className="font-bold text-slate-900 dark:text-white">2. Automated Parking Ticketless FastTag</h4>
            <p className="text-slate-500 leading-relaxed">
              Reduced manual barrier staffing costs by 65% while increasing vehicle entry throughput by 3.2x.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
