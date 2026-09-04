import React, { useState } from 'react';
import {
  Leaf,
  Sun,
  Droplets,
  Award,
  Download,
  CheckCircle2,
  TrendingUp,
  Activity,
  Globe,
  Users,
  ShieldCheck,
  RotateCcw,
  Sparkles,
  BarChart2
} from 'lucide-react';
import MetricCard from '../../components/charts/MetricCard';
import LineChart from '../../components/charts/LineChart';
import Modal from '../../components/common/Modal';
import { useNotification } from '../../context/NotificationContext';
import { useTheme } from '../../context/ThemeContext';

export default function ExecutiveESGReporting() {
  const { showToast } = useNotification();
  const { formatPrice } = useTheme();

  const [esgMetrics, setEsgMetrics] = useState({
    gresbScore: 96,
    gresbStars: 5,
    leedCertification: 'LEED Platinum v4.1 (Certified)',
    annualCarbonOffsetTons: 1420.5,
    renewableEnergyPct: 48.2,
    graywaterRecycledGallons: 4850000,
    landfillWasteDiversionPct: 82.4,
    supplierDiversitySpendPct: 24.5,
    communityGrantsDisbursed: 185000.0
  });

  const carbonReductionTrend = [
    { label: '2020', value: 12400 },
    { label: '2021', value: 10800 },
    { label: '2022', value: 9200 },
    { label: '2023', value: 7400 },
    { label: '2024 (Est)', value: 5800 }
  ];

  const handleExportESGReport = () => {
    const headers = 'Metric,Value,Benchmark Target,Status\n';
    const rows = [
      `GRESB Real Estate Assessment,${esgMetrics.gresbScore}/100,Peer Top 5%,5-Star Certified`,
      `LEED Building Standard,${esgMetrics.leedCertification},Platinum,Highest Tier`,
      `Annual Carbon Offset,${esgMetrics.annualCarbonOffsetTons} Metric Tons,1200 Tons Target,Exceeded`,
      `Renewable Solar Share,${esgMetrics.renewableEnergyPct}%,40% Target,Exceeded`,
      `Graywater Reclaimed,${(esgMetrics.graywaterRecycledGallons / 1000000).toFixed(2)}M Gallons,4.0M Target,Optimal`,
      `Waste Diversion Rate,${esgMetrics.landfillWasteDiversionPct}%,80% Target,Exceeded`
    ].join('\n');

    const blob = new Blob([headers + rows], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `smartmall_esg_sustainability_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    showToast('Downloaded official GRESB & LEED Executive ESG Sustainability Audit CSV.', 'success', 'ESG Report Exported');
  };

  return (
    <div className="space-y-7 bg-[#171717] text-[#F5F5F5]">
      {/* Top Banner */}
      <div className="rounded-2xl bg-[#242424] border border-emerald-900/40 p-5 sm:p-6 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-xl bg-emerald-950/80 border border-emerald-800/50 text-emerald-400">
              <Leaf size={20} />
            </span>
            <span className="text-[10px] font-black uppercase tracking-wider text-emerald-400 bg-[#1C1C1C] px-2.5 py-0.5 rounded-full border border-emerald-800/40">
              Environmental, Social & Governance (ESG)
            </span>
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-[#F5F5F5]">
            Executive ESG Sustainability & Green Building Command
          </h1>
          <p className="text-xs text-[#888888] max-w-xl">
            LEED Platinum v4.1 operations, GRESB 5-star real estate benchmarking, closed-loop graywater recycling, and commercial solar microgrid carbon abatement.
          </p>
        </div>

        <div className="flex items-center gap-2.5 flex-wrap">
          <button
            onClick={handleExportESGReport}
            className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#C9A227] to-[#D4AF37] hover:from-[#B38E1E] hover:to-[#C9A227] text-[#121212] font-black text-xs transition shadow-gold flex items-center gap-1.5"
          >
            <Download size={14} />
            <span>Export ESG Board Report</span>
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="GRESB Score"
          value="96 / 100"
          change="5-Star Sector Leader"
          icon={<Award size={18} />}
          color="gold"
        />
        <MetricCard
          title="Carbon Abatement"
          value="1,420 Tons"
          change="Solar PV & High-COP Chillers"
          icon={<Leaf size={18} />}
          color="emerald"
        />
        <MetricCard
          title="Renewable Energy Share"
          value="48.2%"
          change="Rooftop Bifacial Solar"
          icon={<Sun size={18} />}
          color="primary"
        />
        <MetricCard
          title="Waste Diverted from Landfill"
          value="82.4%"
          change="Compost & Material Stream"
          icon={<Globe size={18} />}
          color="emerald"
        />
      </div>

      {/* 5-Year Carbon Trajectory Chart */}
      <div className="bg-[#242424] rounded-2xl border border-[#383838] p-5 sm:p-6 space-y-4 shadow-sm">
        <div className="flex items-center justify-between pb-3 border-b border-[#333333]">
          <div>
            <h3 className="font-extrabold text-sm text-[#F5F5F5] flex items-center gap-2">
              <TrendingUp size={16} className="text-[#D4AF37]" />
              <span>5-Year Scope 1 & Scope 2 Carbon Emissions Reduction (Metric Tons CO₂e)</span>
            </h3>
            <p className="text-[11px] text-[#888888]">Historical decarbonization trajectory following LEED retrofits and HVAC variable speed upgrades</p>
          </div>

          <span className="text-xs font-black text-emerald-400 bg-[#1C1C1C] px-3 py-1 rounded-xl border border-emerald-800/40">
            -53.2% Carbon Since 2020
          </span>
        </div>

        <LineChart title="Gross GHG Emissions (Tons CO₂e)" data={carbonReductionTrend} color="#10B981" height={230} />
      </div>

      {/* Sustainability Pillars Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {/* Environmental */}
        <div className="p-5 rounded-2xl bg-[#1C1C1C] border border-[#333333] space-y-3 shadow-sm flex flex-col justify-between">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm">
              <Leaf size={16} />
              <span>Environmental Performance</span>
            </div>
            <p className="text-xs text-[#888888]">Resource conservation and circular economy benchmarks</p>

            <div className="space-y-2 text-xs pt-2">
              <div className="flex justify-between">
                <span className="text-[#888888]">Graywater Harvested:</span>
                <span className="font-bold text-[#F5F5F5]">4.85 Million Gallons</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#888888]">Energy Use Intensity (EUI):</span>
                <span className="font-bold text-emerald-400">42 kBtu / sq.ft / yr</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#888888]">Composting Diversion:</span>
                <span className="font-bold text-[#F5F5F5]">280 Tons Organic Waste</span>
              </div>
            </div>
          </div>

          <div className="p-2.5 rounded-xl bg-[#242424] text-[10px] text-emerald-300">
            Certified ISO 14001 Environmental Management System
          </div>
        </div>

        {/* Social */}
        <div className="p-5 rounded-2xl bg-[#1C1C1C] border border-[#333333] space-y-3 shadow-sm flex flex-col justify-between">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-cyan-400 font-bold text-sm">
              <Users size={16} />
              <span>Social & Community Impact</span>
            </div>
            <p className="text-xs text-[#888888]">Stakeholder engagement, accessibility, and workforce safety</p>

            <div className="space-y-2 text-xs pt-2">
              <div className="flex justify-between">
                <span className="text-[#888888]">Community Grants:</span>
                <span className="font-bold text-[#D4AF37]">{formatPrice(esgMetrics.communityGrantsDisbursed)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#888888]">Supplier Diversity:</span>
                <span className="font-bold text-[#F5F5F5]">{esgMetrics.supplierDiversitySpendPct}% of Vendor Spend</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#888888]">Lost Time Injury Rate:</span>
                <span className="font-bold text-emerald-400">0.00 (Zero Incidents)</span>
              </div>
            </div>
          </div>

          <div className="p-2.5 rounded-xl bg-[#242424] text-[10px] text-cyan-300">
            Universal ADA Access & Wheelchair Wayfinding Certified
          </div>
        </div>

        {/* Governance */}
        <div className="p-5 rounded-2xl bg-[#1C1C1C] border border-[#333333] space-y-3 shadow-sm flex flex-col justify-between">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-amber-400 font-bold text-sm">
              <ShieldCheck size={16} />
              <span>Corporate Governance</span>
            </div>
            <p className="text-xs text-[#888888]">Auditing transparency, ethics, and cyber risk posture</p>

            <div className="space-y-2 text-xs pt-2">
              <div className="flex justify-between">
                <span className="text-[#888888]">Board ESG Oversight:</span>
                <span className="font-bold text-emerald-400">Quarterly Audited</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#888888]">Anti-Corruption Policy:</span>
                <span className="font-bold text-[#F5F5F5]">100% Vendor Attestation</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#888888]">SOC 2 Type II:</span>
                <span className="font-bold text-emerald-400">Certified Compliant</span>
              </div>
            </div>
          </div>

          <div className="p-2.5 rounded-xl bg-[#242424] text-[10px] text-amber-300">
            Published Annual GRI & SASB Sustainability Disclosures
          </div>
        </div>
      </div>
    </div>
  );
}
