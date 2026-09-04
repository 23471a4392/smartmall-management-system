import React, { useState } from 'react';
import { DollarSign, CreditCard, Receipt, TrendingUp, Search, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useMallOperations } from '../../context/MallOperationsContext';
import { useTheme } from '../../context/ThemeContext';
import MetricCard from '../../components/charts/MetricCard';
import BarChart from '../../components/charts/BarChart';
import DonutChart from '../../components/charts/DonutChart';
import { formatDate } from '../../utils/formatters';

export default function EmployeeSales() {
  const { currentUser } = useAuth();
  const { transactions } = useMallOperations();
  const { formatPrice } = useTheme();

  const myTransactions = transactions.filter(
    t => t.employeeId === (currentUser?.id || 'usr-employee-john') || t.counterNumber === (currentUser?.counterNumber || 'Counter 04')
  );

  const todaySalesTotal = myTransactions.reduce((sum, t) => sum + (t.totalAmount || 0), 0);
  const cashCollected = myTransactions.filter(t => t.paymentMethod === 'Cash').reduce((sum, t) => sum + t.totalAmount, 0);
  const upiCollected = myTransactions.filter(t => t.paymentMethod === 'UPI').reduce((sum, t) => sum + t.totalAmount, 0);
  const cardCollected = myTransactions.filter(t => t.paymentMethod.includes('Card')).reduce((sum, t) => sum + t.totalAmount, 0);
  const walletCollected = myTransactions.filter(t => t.paymentMethod === 'Wallet').reduce((sum, t) => sum + t.totalAmount, 0);

  const channelData = [
    { label: 'UPI QR', value: upiCollected, color: '#3b82f6' },
    { label: 'Card Terminals', value: cardCollected, color: '#8b5cf6' },
    { label: 'Till Cash', value: cashCollected, color: '#10b981' },
    { label: 'Wallet', value: walletCollected, color: '#f59e0b' }
  ];

  return (
    <div className="space-y-8">
      <div className="bg-white dark:bg-slate-800/90 rounded-3xl border border-slate-200 dark:border-slate-700/80 p-6 sm:p-8 space-y-2 shadow-sm">
        <h1 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2">
          <DollarSign size={22} className="text-blue-600" />
          <span>Counter Sales & Real-Time Channel Revenue</span>
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Live point-of-sale telemetry across Cash drawer, UPI QR, and Card terminal channels.
        </p>
      </div>

      {/* Main KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Today's Total Sales"
          value={formatPrice(todaySalesTotal)}
          change={`${myTransactions.length} Total Sales`}
          icon={<DollarSign size={20} />}
          color="emerald"
        />
        <MetricCard
          title="Cash Collected"
          value={formatPrice(cashCollected)}
          change="Cash drawer verified"
          icon={<DollarSign size={20} />}
          color="primary"
        />
        <MetricCard
          title="UPI Digital Collected"
          value={formatPrice(upiCollected)}
          change="Instant QR settlements"
          icon={<TrendingUp size={20} />}
          color="blue"
        />
        <MetricCard
          title="Card Terminal Sales"
          value={formatPrice(cardCollected)}
          change="Credit & Debit POS"
          icon={<CreditCard size={20} />}
          color="purple"
        />
      </div>

      {/* Breakdown Donut & Info */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-center">
        <div className="lg:col-span-1">
          <DonutChart
            title="Sales by Payment Channel"
            data={channelData}
            size={180}
          />
        </div>

        <div className="lg:col-span-2 bg-white dark:bg-slate-800/90 rounded-3xl border border-slate-200 dark:border-slate-700/80 p-6 space-y-4 shadow-sm">
          <h3 className="font-extrabold text-sm text-slate-900 dark:text-white">
            Payment Method Breakdown Details
          </h3>

          <div className="space-y-3 text-xs">
            <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-900 flex items-center justify-between">
              <div>
                <span className="font-bold text-slate-900 dark:text-white block">Cash Till Register</span>
                <span className="text-[11px] text-slate-400">Physical bank notes counted in cash drawer</span>
              </div>
              <span className="font-black text-sm text-emerald-600">{formatPrice(cashCollected)}</span>
            </div>

            <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-900 flex items-center justify-between">
              <div>
                <span className="font-bold text-slate-900 dark:text-white block">UPI Gateway Payments</span>
                <span className="text-[11px] text-slate-400">Dynamic counter QR codes scanned by customers</span>
              </div>
              <span className="font-black text-sm text-blue-600">{formatPrice(upiCollected)}</span>
            </div>

            <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-900 flex items-center justify-between">
              <div>
                <span className="font-bold text-slate-900 dark:text-white block">Credit & Debit EDC Machine</span>
                <span className="text-[11px] text-slate-400">Visa, MasterCard, Amex & RuPay card dips</span>
              </div>
              <span className="font-black text-sm text-purple-600">{formatPrice(cardCollected)}</span>
            </div>

            <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-900 flex items-center justify-between">
              <div>
                <span className="font-bold text-slate-900 dark:text-white block">SmartMall Loyalty Wallet</span>
                <span className="text-[11px] text-slate-400">Redeemed VIP reward points and customer store credit</span>
              </div>
              <span className="font-black text-sm text-amber-600">{formatPrice(walletCollected)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
