import React from 'react';
import { Link } from 'react-router-dom';
import {
  DollarSign,
  TrendingUp,
  Scale,
  Store,
  Users,
  Award,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Building2
} from 'lucide-react';
import MetricCard from '../../components/charts/MetricCard';
import LineChart from '../../components/charts/LineChart';
import DonutChart from '../../components/charts/DonutChart';
import BarChart from '../../components/charts/BarChart';
import { useMallOperations } from '../../context/MallOperationsContext';
import { useStoreData } from '../../context/StoreDataContext';
import { useTheme } from '../../context/ThemeContext';
import { useAuth } from '../../context/AuthContext';

export default function CEODashboard() {
  const { transactions, attendance } = useMallOperations();
  const { stores, products } = useStoreData();
  const { users } = useAuth();
  const { formatPrice } = useTheme();

  const liveTxTotal = transactions.reduce((sum, t) => sum + (t.totalAmount || 0), 0);

  const annualRevenue = 12450000 + liveTxTotal;
  const monthlyRevenue = 1040000 + liveTxTotal;
  const todayRevenue = 45200 + liveTxTotal;
  const totalProfit = 4680000 + (liveTxTotal * 0.42);
  const netMargin = '37.6%';
  const totalSalesCount = 38500 + transactions.length;

  const totalStores = stores.length;
  const totalEmployees = users.filter(u => u.role === 'employee').length;
  const totalCustomers = users.filter(u => u.role === 'customer').length + 1420;
  const mallPerformanceScore = '96.8 / 100';

  const quarterlyRevenue = [
    { label: 'Q1 2023', value: 2400000 },
    { label: 'Q2 2023', value: 2650000 },
    { label: 'Q3 2023', value: 2900000 },
    { label: 'Q4 2023', value: 3400000 },
    { label: 'Q1 2024', value: 2950000 },
    { label: 'Q2 2024', value: 3250000 },
    { label: 'Q3 2024', value: 3850000 }
  ];

  const portfolioSplit = [
    { label: 'Luxury Fashion', value: 38, color: '#4f46e5' },
    { label: 'Electronics & Tech', value: 26, color: '#06b6d4' },
    { label: 'Food & Entertainment', value: 22, color: '#10b981' },
    { label: 'Superstore & Anchor', value: 14, color: '#f59e0b' }
  ];

  return (
    <div className="space-y-8">
      {/* Executive Command Banner */}
      <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-slate-950 via-indigo-950 to-slate-900 text-white p-6 sm:p-8 border border-indigo-700/50 shadow-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2">
            <span className="bg-indigo-600 text-white text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider">
              SmartMall Executive Directorate
            </span>
            <span className="bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-[10px] font-bold px-2 py-0.5 rounded-full">
              AAA+ Investment Grade
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-white">
            Chief Executive Portal
          </h1>
          <p className="text-xs text-slate-300 max-w-lg leading-relaxed">
            Macro enterprise portfolio: {totalStores} commercial tenant stores, {totalEmployees} active employees, and {totalCustomers.toLocaleString()} registered loyalty shoppers.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            to="/ceo/strategic"
            className="bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-500 hover:to-indigo-600 text-white font-bold px-5 py-2.5 rounded-xl text-xs transition shadow-lg shadow-indigo-600/30 flex items-center gap-2"
          >
            <Sparkles size={15} />
            <span>AI Strategic Insights</span>
          </Link>
        </div>
      </div>

      {/* Primary Executive KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Annual Gross Revenue"
          value={formatPrice(annualRevenue)}
          change="+21.4% YoY Enterprise Growth"
          icon={<DollarSign size={20} />}
          color="emerald"
        />
        <MetricCard
          title="Net Operating Profit"
          value={formatPrice(totalProfit)}
          change={`Net Margin: ${netMargin}`}
          icon={<Scale size={20} />}
          color="primary"
        />
        <MetricCard
          title="Total Gross Sales Volume"
          value={`${totalSalesCount.toLocaleString()} Orders`}
          change="Across all mall registers"
          icon={<TrendingUp size={20} />}
          color="blue"
        />
        <MetricCard
          title="Mall Overall Health Score"
          value={mallPerformanceScore}
          change="Prime Tier 1 Commercial Status"
          icon={<Award size={20} />}
          color="purple"
        />
      </div>

      {/* Secondary Operational Metrics */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="p-4 rounded-2xl bg-white dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700 space-y-1 shadow-sm">
          <span className="text-[10px] uppercase font-bold text-slate-400">Today's Live Revenue</span>
          <div className="text-xl font-black text-slate-900 dark:text-white">{formatPrice(todayRevenue)}</div>
          <span className="text-[10px] text-emerald-600 font-semibold">POS till counters live</span>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700 space-y-1 shadow-sm">
          <span className="text-[10px] uppercase font-bold text-slate-400">Monthly Run Rate</span>
          <div className="text-xl font-black text-indigo-600 dark:text-indigo-400">{formatPrice(monthlyRevenue)}</div>
          <span className="text-[10px] text-slate-400 font-semibold">September Projection</span>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700 space-y-1 shadow-sm">
          <span className="text-[10px] uppercase font-bold text-slate-400">Total Commercial Stores</span>
          <div className="text-xl font-black text-slate-900 dark:text-white">{totalStores} Tenants</div>
          <span className="text-[10px] text-emerald-600 font-semibold">98.2% Leased Occupancy</span>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700 space-y-1 shadow-sm">
          <span className="text-[10px] uppercase font-bold text-slate-400">Loyalty Customer Base</span>
          <div className="text-xl font-black text-slate-900 dark:text-white">{totalCustomers.toLocaleString()}</div>
          <span className="text-[10px] text-blue-600 font-semibold">Active VIP Shoppers</span>
        </div>
      </div>

      {/* Macro Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-center">
        <div className="lg:col-span-2">
          <LineChart
            title="Quarterly Enterprise Revenue Trajectory ($)"
            data={quarterlyRevenue}
            color="#4f46e5"
            height={230}
          />
        </div>

        <div className="lg:col-span-1">
          <DonutChart
            title="Revenue Share by Sector"
            data={portfolioSplit}
            size={180}
          />
        </div>
      </div>

      {/* Executive Quick Links */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Link
          to="/ceo/financial"
          className="p-5 rounded-3xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:border-indigo-500 transition space-y-2 group"
        >
          <div className="flex items-center justify-between">
            <span className="font-extrabold text-sm text-slate-900 dark:text-white group-hover:text-indigo-600">
              Financial Performance & EBITDA
            </span>
            <ArrowRight size={14} className="text-slate-400 group-hover:translate-x-1 transition" />
          </div>
          <p className="text-xs text-slate-500">
            View capital expenditure, ROI, operating margin, and tax liabilities.
          </p>
        </Link>

        <Link
          to="/ceo/store-performance"
          className="p-5 rounded-3xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:border-indigo-500 transition space-y-2 group"
        >
          <div className="flex items-center justify-between">
            <span className="font-extrabold text-sm text-slate-900 dark:text-white group-hover:text-indigo-600">
              Tenant Store Rankings
            </span>
            <ArrowRight size={14} className="text-slate-400 group-hover:translate-x-1 transition" />
          </div>
          <p className="text-xs text-slate-500">
            Compare sales velocity, footfall per sqm, and store conversion rates.
          </p>
        </Link>

        <Link
          to="/ceo/strategic"
          className="p-5 rounded-3xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:border-indigo-500 transition space-y-2 group"
        >
          <div className="flex items-center justify-between">
            <span className="font-extrabold text-sm text-slate-900 dark:text-white group-hover:text-indigo-600">
              Strategic AI Insights & Forecasts
            </span>
            <ArrowRight size={14} className="text-slate-400 group-hover:translate-x-1 transition" />
          </div>
          <p className="text-xs text-slate-500">
            Growth opportunities, customer retention rates, and expansion models.
          </p>
        </Link>
      </div>
    </div>
  );
}
