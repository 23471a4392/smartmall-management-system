import React, { useState } from 'react';
import { TrendingUp, DollarSign, CreditCard, Filter, BarChart2 } from 'lucide-react';
import MetricCard from '../../components/charts/MetricCard';
import BarChart from '../../components/charts/BarChart';
import DonutChart from '../../components/charts/DonutChart';
import { useMallOperations } from '../../context/MallOperationsContext';
import { useTheme } from '../../context/ThemeContext';

export default function CEORevenueAnalytics() {
  const { transactions } = useMallOperations();
  const { formatPrice } = useTheme();

  const [activeDimension, setActiveDimension] = useState('Payment Method');

  const liveTx = transactions.reduce((sum, t) => sum + (t.totalAmount || 0), 0);

  // Exact payment channels
  const cash = transactions.filter(t => t.paymentMethod === 'Cash').reduce((sum, t) => sum + t.totalAmount, 0) + 145000;
  const upi = transactions.filter(t => t.paymentMethod === 'UPI').reduce((sum, t) => sum + t.totalAmount, 0) + 265000;
  const creditCard = transactions.filter(t => t.paymentMethod === 'Credit Card').reduce((sum, t) => sum + t.totalAmount, 0) + 420000;
  const debitCard = transactions.filter(t => t.paymentMethod === 'Debit Card').reduce((sum, t) => sum + t.totalAmount, 0) + 195000;
  const wallet = transactions.filter(t => t.paymentMethod === 'Wallet').reduce((sum, t) => sum + t.totalAmount, 0) + 85000;

  const total = cash + upi + creditCard + debitCard + wallet;

  const paymentData = [
    { label: 'Credit Card', value: creditCard, color: '#4f46e5' },
    { label: 'UPI QR', value: upi, color: '#06b6d4' },
    { label: 'Debit Card', value: debitCard, color: '#3b82f6' },
    { label: 'Till Cash', value: cash, color: '#10b981' },
    { label: 'Mall Wallet', value: wallet, color: '#f59e0b' }
  ];

  const floorRevenueData = [
    { label: 'Ground Floor (Luxury)', value: 485000 },
    { label: 'First Floor (Tech & Sports)', value: 395000 },
    { label: 'Second Floor (Home & Kids)', value: 245000 },
    { label: 'Third Floor (Dine & Cinema)', value: 310000 }
  ];

  return (
    <div className="space-y-8">
      <div className="bg-white dark:bg-slate-800/90 rounded-3xl border border-slate-200 dark:border-slate-700/80 p-6 sm:p-8 space-y-2 shadow-sm">
        <h1 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2">
          <TrendingUp size={22} className="text-indigo-600" />
          <span>Enterprise Revenue Multi-Dimensional Analytics</span>
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Cross-sectional revenue aggregation across Payment Method channels, Floor levels, and Store categories.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <MetricCard
          title="Total Gross Revenue"
          value={formatPrice(total)}
          change="All Channels Consolidated"
          icon={<DollarSign size={20} />}
          color="emerald"
        />
        <MetricCard
          title="Credit Card Terminals"
          value={formatPrice(creditCard)}
          change="Merchant Settlement"
          icon={<CreditCard size={20} />}
          color="primary"
        />
        <MetricCard
          title="UPI Instant Gateway"
          value={formatPrice(upi)}
          change="Direct QR Rail"
          icon={<TrendingUp size={20} />}
          color="blue"
        />
        <MetricCard
          title="Debit Card Total"
          value={formatPrice(debitCard)}
          change="Bank Card PIN"
          icon={<CreditCard size={20} />}
          color="purple"
        />
        <MetricCard
          title="Physical Cash Vault"
          value={formatPrice(cash)}
          change="Register Cash Inflow"
          icon={<DollarSign size={20} />}
          color="amber"
        />
      </div>

      {/* Breakdown Donut & Floor Bar */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-center">
        <div className="lg:col-span-1">
          <DonutChart
            title="Revenue by Payment Channel"
            data={paymentData}
            size={180}
          />
        </div>

        <div className="lg:col-span-2">
          <BarChart
            title="Revenue Generation by Floor Level ($)"
            data={floorRevenueData}
            color="#4f46e5"
            height={220}
          />
        </div>
      </div>
    </div>
  );
}
