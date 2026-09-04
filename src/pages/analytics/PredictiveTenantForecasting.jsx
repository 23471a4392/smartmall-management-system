import React, { useState } from 'react';
import {
  TrendingUp,
  Sliders,
  DollarSign,
  AlertTriangle,
  Download,
  Calendar,
  Layers,
  Sparkles,
  PieChart,
  BarChart2,
  CheckCircle2,
  RotateCcw,
  Building,
  Target
} from 'lucide-react';
import MetricCard from '../../components/charts/MetricCard';
import LineChart from '../../components/charts/LineChart';
import Modal from '../../components/common/Modal';
import { useNotification } from '../../context/NotificationContext';
import { useTheme } from '../../context/ThemeContext';
import leasingContractService from '../../services/leasingContractService';

export default function PredictiveTenantForecasting() {
  const { showToast } = useNotification();
  const { formatPrice } = useTheme();

  // Predictive Variables State
  const [footfallGrowthPct, setFootfallGrowthPct] = useState(6.5);
  const [inflationRatePct, setInflationRatePct] = useState(3.2);
  const [onlineCannibalizationPct, setOnlineCannibalizationPct] = useState(2.1);
  const [showSimModal, setShowSimModal] = useState(false);

  const baselineAnnualGrossSales = 128450000; // $128.45M
  const netGrowthFactor = (footfallGrowthPct + inflationRatePct - onlineCannibalizationPct) / 100;
  const simulatedGrossSales = baselineAnnualGrossSales * (1 + netGrowthFactor);

  const forecastMonths = [
    { label: 'Jan', value: Math.round(9200000 * (1 + netGrowthFactor)) },
    { label: 'Feb', value: Math.round(8900000 * (1 + netGrowthFactor)) },
    { label: 'Mar', value: Math.round(10100000 * (1 + netGrowthFactor)) },
    { label: 'Apr', value: Math.round(10800000 * (1 + netGrowthFactor)) },
    { label: 'May', value: Math.round(11200000 * (1 + netGrowthFactor)) },
    { label: 'Jun', value: Math.round(11500000 * (1 + netGrowthFactor)) },
    { label: 'Jul', value: Math.round(12400000 * (1 + netGrowthFactor)) },
    { label: 'Aug', value: Math.round(12800000 * (1 + netGrowthFactor)) }, // Back-to-school
    { label: 'Sep', value: Math.round(11100000 * (1 + netGrowthFactor)) },
    { label: 'Oct', value: Math.round(11800000 * (1 + netGrowthFactor)) },
    { label: 'Nov', value: Math.round(15600000 * (1 + netGrowthFactor)) }, // Black Friday spike
    { label: 'Dec', value: Math.round(18200000 * (1 + netGrowthFactor)) }  // Holiday season spike
  ];

  const tenantRiskMatrix = [
    {
      tenantName: 'Urban Fashion Co.',
      category: 'Fashion & Apparel',
      annualSales: 31400000,
      totalRent: 2215000,
      rentToSalesRatio: 7.05,
      churnRisk: 'Low (Star Performer)',
      action: 'Target for Flagship Expansion'
    },
    {
      tenantName: 'TechHub Electronics',
      category: 'Consumer Electronics',
      annualSales: 48200000,
      totalRent: 2980000,
      rentToSalesRatio: 6.18,
      churnRisk: 'Low (Anchor Tenant)',
      action: 'Secure Early 5-Year Renewal'
    },
    {
      tenantName: 'Luxe Fragrance & Cosmetics Bar',
      category: 'Beauty & Lifestyle',
      annualSales: 16900000,
      totalRent: 1650000,
      rentToSalesRatio: 9.76,
      churnRisk: 'Moderate (Monitored)',
      action: 'Schedule Visual Audit Re-Inspection'
    },
    {
      tenantName: 'Classic Vintage Timepieces',
      category: 'Jewelry & Watches',
      annualSales: 6200000,
      totalRent: 940000,
      rentToSalesRatio: 15.16,
      churnRisk: 'Elevated Churn Risk',
      action: 'Offer CAM Relief / Re-negotiation'
    }
  ];

  const handleApplySimVariables = (e) => {
    e.preventDefault();
    setShowSimModal(false);
    showToast(
      `Re-calculated 12-month predictive revenue forecast with ${footfallGrowthPct}% footfall growth and ${inflationRatePct}% inflation!`,
      'success',
      'Simulation Updated'
    );
  };

  const handleExportDeck = () => {
    const headers = 'Month,Projected Gross Revenue ($)\n';
    const rows = forecastMonths.map((m) => `"${m.label}",${m.value}`).join('\n');
    const blob = new Blob([headers + rows], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `smartmall_predictive_forecast_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    showToast('Downloaded 12-Month Predictive Financial Forecast CSV for Board Deck.', 'success', 'Forecast Exported');
  };

  return (
    <div className="space-y-7 bg-[#171717] text-[#F5F5F5]">
      {/* Top Banner */}
      <div className="rounded-2xl bg-[#242424] border border-[#383838] p-5 sm:p-6 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-xl bg-[#1C1C1C] border border-[#C9A227]/40 text-[#D4AF37]">
              <Target size={20} />
            </span>
            <span className="text-[10px] font-black uppercase tracking-wider text-[#D4AF37] bg-[#1C1C1C] px-2.5 py-0.5 rounded-full border border-[#C9A227]/30">
              Machine Learning Econometrics
            </span>
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-[#F5F5F5]">
            Predictive Tenant Sales & 12-Month Forecasting
          </h1>
          <p className="text-xs text-[#888888] max-w-xl">
            Multi-variable econometric simulation modeling footfall elasticity, inflation indexing, Black Friday / Q4 holiday spikes, and tenant rent-to-sales occupancy health.
          </p>
        </div>

        <div className="flex items-center gap-2.5 flex-wrap">
          <button
            onClick={() => setShowSimModal(true)}
            className="px-4 py-2.5 rounded-xl bg-[#1C1C1C] hover:bg-[#2B2B2B] text-[#D4AF37] border border-[#C9A227]/40 text-xs font-bold transition flex items-center gap-1.5"
          >
            <Sliders size={14} />
            <span>Adjust Variables</span>
          </button>

          <button
            onClick={handleExportDeck}
            className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#C9A227] to-[#D4AF37] hover:from-[#B38E1E] hover:to-[#C9A227] text-[#121212] font-black text-xs transition shadow-gold flex items-center gap-1.5"
          >
            <Download size={14} />
            <span>Download Board Deck Data</span>
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Projected FY Gross Sales"
          value={formatPrice(simulatedGrossSales)}
          change={`+${(netGrowthFactor * 100).toFixed(1)}% YoY Projected`}
          icon={<TrendingUp size={18} />}
          color="emerald"
        />
        <MetricCard
          title="Turnover Rent Overage"
          value={formatPrice(simulatedGrossSales * 0.065 * 0.18)}
          change="Variable Lease Overages"
          icon={<DollarSign size={18} />}
          color="gold"
        />
        <MetricCard
          title="Q4 Holiday Peak Forecast"
          value={formatPrice(forecastMonths[10].value + forecastMonths[11].value)}
          change="Nov - Dec Consumer Surge"
          icon={<Sparkles size={18} />}
          color="primary"
        />
        <MetricCard
          title="Healthy Rent-to-Sales"
          value="7.8% Average"
          change="Target < 10% Industry Cap"
          icon={<CheckCircle2 size={18} />}
          color="emerald"
        />
      </div>

      {/* Predictive 12-Month Line Chart */}
      <div className="bg-[#242424] rounded-2xl border border-[#383838] p-5 sm:p-6 space-y-4 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#333333]">
          <div>
            <h3 className="font-extrabold text-sm text-[#F5F5F5] flex items-center gap-2">
              <TrendingUp size={16} className="text-[#D4AF37]" />
              <span>12-Month Simulated Gross Tenant Revenue Trajectory ($)</span>
            </h3>
            <p className="text-[11px] text-[#888888]">
              Simulated with {footfallGrowthPct}% footfall expansion, {inflationRatePct}% inflation indexing, and {onlineCannibalizationPct}% e-commerce friction
            </p>
          </div>

          <span className="text-xs font-black text-[#D4AF37] bg-[#1C1C1C] px-3 py-1 rounded-xl border border-[#C9A227]/30">
            Net Index: +{(netGrowthFactor * 100).toFixed(1)}% Growth
          </span>
        </div>

        <LineChart title="Projected Monthly Revenue ($)" data={forecastMonths} color="#D4AF37" height={240} />
      </div>

      {/* Tenant Churn & Health Risk Matrix */}
      <div className="bg-[#242424] rounded-2xl border border-[#383838] p-5 sm:p-6 space-y-4 shadow-sm">
        <div className="flex items-center justify-between pb-3 border-b border-[#333333]">
          <div>
            <h3 className="font-extrabold text-sm text-[#F5F5F5] flex items-center gap-2">
              <Building size={16} className="text-[#D4AF37]" />
              <span>Tenant Occupancy Cost & Churn Risk Matrix (OCR)</span>
            </h3>
            <p className="text-[11px] text-[#888888]">
              Rent-to-sales occupancy cost ratio (OCR) scoring. Over 12% indicates margin distress.
            </p>
          </div>
        </div>

        <div className="space-y-3">
          {tenantRiskMatrix.map((t, idx) => (
            <div
              key={idx}
              className="p-4 rounded-2xl bg-[#1C1C1C] border border-[#333333] hover:border-[#C9A227]/40 space-y-2.5 transition text-xs shadow-sm"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-[#2B2B2B]">
                <div className="space-y-0.5">
                  <div className="flex items-center gap-2">
                    <h4 className="font-bold text-sm text-[#F5F5F5]">{t.tenantName}</h4>
                    <span className="text-[10px] text-[#888888]">({t.category})</span>
                  </div>
                  <span
                    className={`text-[9px] font-black px-2 py-0.5 rounded-full uppercase inline-block ${
                      t.rentToSalesRatio > 12
                        ? 'bg-rose-950/80 text-rose-400 border border-rose-800/40 animate-pulse'
                        : t.rentToSalesRatio > 9
                        ? 'bg-amber-950/80 text-amber-400 border border-amber-800/40'
                        : 'bg-emerald-950/80 text-emerald-400 border border-emerald-800/40'
                    }`}
                  >
                    {t.churnRisk}
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <span className="text-[10px] text-[#888888] block">Occupancy Cost Ratio:</span>
                    <span
                      className={`font-black text-sm ${
                        t.rentToSalesRatio > 12 ? 'text-rose-400' : 'text-[#D4AF37]'
                      }`}
                    >
                      {t.rentToSalesRatio}%
                    </span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-[11px]">
                <div>
                  <span className="text-[#666666] block text-[10px]">Annual Gross Sales:</span>
                  <span className="font-bold text-[#F5F5F5]">{formatPrice(t.annualSales)}</span>
                </div>
                <div>
                  <span className="text-[#666666] block text-[10px]">Annual Total Rent (Base + CAM):</span>
                  <span className="font-bold text-[#F5F5F5]">{formatPrice(t.totalRent)}</span>
                </div>
                <div>
                  <span className="text-[#666666] block text-[10px]">Strategic Recommendation:</span>
                  <span className="font-bold text-emerald-400">{t.action}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Adjust Simulation Variables Modal */}
      {showSimModal && (
        <Modal
          isOpen={showSimModal}
          onClose={() => setShowSimModal(false)}
          title="Adjust Econometric Forecasting Variables"
          size="sm"
        >
          <form onSubmit={handleApplySimVariables} className="space-y-4 text-xs">
            <div>
              <div className="flex justify-between text-[#888888] mb-1">
                <span>Annual Footfall Growth Rate:</span>
                <span className="font-bold text-[#D4AF37]">+{footfallGrowthPct}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="15"
                step="0.5"
                value={footfallGrowthPct}
                onChange={(e) => setFootfallGrowthPct(Number(e.target.value))}
                className="w-full accent-[#D4AF37]"
              />
            </div>

            <div>
              <div className="flex justify-between text-[#888888] mb-1">
                <span>Consumer Price Inflation Index:</span>
                <span className="font-bold text-cyan-400">+{inflationRatePct}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="10"
                step="0.2"
                value={inflationRatePct}
                onChange={(e) => setInflationRatePct(Number(e.target.value))}
                className="w-full accent-cyan-400"
              />
            </div>

            <div>
              <div className="flex justify-between text-[#888888] mb-1">
                <span>E-Commerce Cannibalization Friction:</span>
                <span className="font-bold text-rose-400">-{onlineCannibalizationPct}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="8"
                step="0.1"
                value={onlineCannibalizationPct}
                onChange={(e) => setOnlineCannibalizationPct(Number(e.target.value))}
                className="w-full accent-rose-400"
              />
            </div>

            <div className="p-3 rounded-xl bg-[#1C1C1C] border border-[#383838] flex items-center justify-between text-xs">
              <span className="text-[#888888]">Calculated Net Growth Index:</span>
              <span className="font-black text-sm text-emerald-400">+{(netGrowthFactor * 100).toFixed(1)}%</span>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowSimModal(false)}
                className="px-4 py-2 rounded-xl bg-[#1C1C1C] border border-[#383838] text-[#B8B8B8] font-bold text-xs"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#C9A227] to-[#D4AF37] text-[#121212] font-black text-xs transition shadow-gold"
              >
                Re-Run Simulation
              </button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
}
