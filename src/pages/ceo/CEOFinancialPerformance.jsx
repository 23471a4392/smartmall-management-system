import React from 'react';
import { DollarSign, TrendingUp, Scale, PieChart, ShieldCheck, ArrowUpRight } from 'lucide-react';
import MetricCard from '../../components/charts/MetricCard';
import BarChart from '../../components/charts/BarChart';
import LineChart from '../../components/charts/LineChart';
import { useMallOperations } from '../../context/MallOperationsContext';
import { useTheme } from '../../context/ThemeContext';

export default function CEOFinancialPerformance() {
  const { transactions } = useMallOperations();
  const { formatPrice } = useTheme();

  const liveTx = transactions.reduce((sum, t) => sum + (t.totalAmount || 0), 0);

  const grossRevenue = 14200000 + liveTx;
  const operatingCost = 5400000;
  const ebitda = 8800000 + (liveTx * 0.6);
  const grossProfit = 9800000 + (liveTx * 0.7);
  const netProfit = 5200000 + (liveTx * 0.42);
  const netRevenue = grossRevenue - 1200000;
  const roi = '22.8%';
  const growthRate = '+18.6% YoY';

  const ebitdaHistory = [
    { label: '2020', value: 5200000 },
    { label: '2021', value: 6100000 },
    { label: '2022', value: 7200000 },
    { label: '2023', value: 8100000 },
    { label: '2024 (F)', value: 9400000 }
  ];

  return (
    <div className="space-y-8">
      <div className="bg-white dark:bg-slate-800/90 rounded-3xl border border-slate-200 dark:border-slate-700/80 p-6 sm:p-8 space-y-2 shadow-sm">
        <h1 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2">
          <DollarSign size={22} className="text-indigo-600" />
          <span>Corporate Financial Performance & EBITDA</span>
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Audited statements of gross and net revenue, operating costs, EBITDA margins, and capital ROI.
        </p>
      </div>

      {/* Primary Financial KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Gross Corporate Revenue"
          value={formatPrice(grossRevenue)}
          change={`Growth Rate: ${growthRate}`}
          icon={<DollarSign size={20} />}
          color="emerald"
        />
        <MetricCard
          title="Consolidated EBITDA"
          value={formatPrice(ebitda)}
          change="62.0% EBITDA Margin"
          icon={<TrendingUp size={20} />}
          color="primary"
        />
        <MetricCard
          title="Net Corporate Profit"
          value={formatPrice(netProfit)}
          change="36.6% Net Margin"
          icon={<Scale size={20} />}
          color="purple"
        />
        <MetricCard
          title="Return on Investment (ROI)"
          value={roi}
          change="Exceeding 18% Target Hurdle"
          icon={<ArrowUpRight size={20} />}
          color="blue"
        />
      </div>

      {/* Secondary Financial Indicators */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="p-4 rounded-2xl bg-white dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700 space-y-1 shadow-sm">
          <span className="text-[10px] uppercase font-bold text-slate-400">Net Revenue (After Rebates)</span>
          <div className="text-lg font-black text-slate-900 dark:text-white">{formatPrice(netRevenue)}</div>
          <span className="text-[10px] text-emerald-600 font-semibold">+14.5% vs Prior Year</span>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700 space-y-1 shadow-sm">
          <span className="text-[10px] uppercase font-bold text-slate-400">Total Operating Costs</span>
          <div className="text-lg font-black text-rose-600">{formatPrice(operatingCost)}</div>
          <span className="text-[10px] text-slate-400">OPEX within budget</span>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700 space-y-1 shadow-sm">
          <span className="text-[10px] uppercase font-bold text-slate-400">Gross Operating Profit</span>
          <div className="text-lg font-black text-indigo-600 dark:text-indigo-400">{formatPrice(grossProfit)}</div>
          <span className="text-[10px] text-indigo-600 font-semibold">69.0% Gross Margin</span>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700 space-y-1 shadow-sm">
          <span className="text-[10px] uppercase font-bold text-slate-400">Capital Expenditure (CAPEX)</span>
          <div className="text-lg font-black text-slate-900 dark:text-white">{formatPrice(1850000)}</div>
          <span className="text-[10px] text-purple-600 font-semibold">Solar & EV Expansions</span>
        </div>
      </div>

      {/* EBITDA Growth Chart */}
      <BarChart
        title="5-Year Historical EBITDA Progression ($)"
        data={ebitdaHistory}
        color="#4f46e5"
        height={230}
      />
    </div>
  );
}
