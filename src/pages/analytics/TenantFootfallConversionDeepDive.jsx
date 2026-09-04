import React, { useState } from 'react';
import {
  TrendingUp,
  GitMerge,
  ShoppingBag,
  Users,
  Download,
  Filter,
  Search,
  Sparkles,
  BarChart2,
  PieChart,
  CheckCircle2,
  RotateCcw,
  ArrowRight
} from 'lucide-react';
import MetricCard from '../../components/charts/MetricCard';
import Modal from '../../components/common/Modal';
import { useNotification } from '../../context/NotificationContext';
import { useTheme } from '../../context/ThemeContext';

export default function TenantFootfallConversionDeepDive() {
  const { showToast } = useNotification();
  const { formatPrice } = useTheme();

  const [activeCategory, setActiveCategory] = useState('all');
  const [showSimModal, setShowSimModal] = useState(false);
  const [selectedPair, setSelectedPair] = useState(null);

  const crossStoreCorrelations = [
    {
      primaryStore: 'CineMax IMAX Multiplex',
      secondaryStore: 'Food Court Dining Pavilion',
      correlationPct: 78.4,
      coShoppingVolume: '14,200 Shoppers / mo',
      avgDwellIntervalMins: 38,
      recommendedAction: 'Joint Movie + Meal Ticket Bundle'
    },
    {
      primaryStore: 'Urban Fashion Co.',
      secondaryStore: 'Luxe Fragrance & Cosmetics Bar',
      correlationPct: 62.1,
      coShoppingVolume: '8,450 Shoppers / mo',
      avgDwellIntervalMins: 22,
      recommendedAction: 'Co-Branded Gift with Purchase'
    },
    {
      primaryStore: 'TechHub Electronics',
      secondaryStore: 'Classic Vintage Timepieces',
      correlationPct: 44.8,
      coShoppingVolume: '4,100 Shoppers / mo',
      avgDwellIntervalMins: 45,
      recommendedAction: 'Gadget & Luxury Horology Showcase'
    },
    {
      primaryStore: 'Athleisure Performance Hub',
      secondaryStore: 'Organic Smoothie & Protein Bar',
      correlationPct: 84.6,
      coShoppingVolume: '9,800 Shoppers / mo',
      avgDwellIntervalMins: 15,
      recommendedAction: 'Post-Workout Loyalty Cross-Punch'
    }
  ];

  const cohortRetentionData = [
    { cohort: 'Day 1 Return', rate: 14.2, label: 'Frequent Commuters / Daily Diners' },
    { cohort: 'Day 7 Return', rate: 42.8, label: 'Weekly Grocery & Weekend Shoppers' },
    { cohort: 'Day 14 Return', rate: 68.5, label: 'Bi-Weekly Movie & Apparel Buyers' },
    { cohort: 'Day 30 Return', rate: 84.1, label: 'Monthly Lifestyle Shoppers' }
  ];

  const handleSimulateCoPromotion = (pair) => {
    setSelectedPair(pair);
    setShowSimModal(true);
  };

  const handleConfirmSimulation = () => {
    setShowSimModal(false);
    showToast(
      `Cross-promotional simulation modeled! Estimated +18.4% co-basket lift for ${selectedPair.primaryStore} & ${selectedPair.secondaryStore}.`,
      'success',
      'Simulation Calculated'
    );
  };

  const handleExportCSV = () => {
    const headers = 'Primary Store,Secondary Store,Correlation %,Co-Shopping Volume,Dwell Interval,Action\n';
    const rows = crossStoreCorrelations
      .map(
        (c) =>
          `"${c.primaryStore}","${c.secondaryStore}",${c.correlationPct}%,"${c.coShoppingVolume}",${c.avgDwellIntervalMins}m,"${c.recommendedAction}"`
      )
      .join('\n');

    const blob = new Blob([headers + rows], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `smartmall_cross_shopping_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    showToast('Downloaded cross-store correlation deep dive CSV.', 'success', 'Report Exported');
  };

  return (
    <div className="space-y-7 bg-[#171717] text-[#F5F5F5]">
      {/* Top Banner */}
      <div className="rounded-2xl bg-[#242424] border border-[#383838] p-5 sm:p-6 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-xl bg-[#1C1C1C] border border-[#C9A227]/40 text-[#D4AF37]">
              <GitMerge size={20} />
            </span>
            <span className="text-[10px] font-black uppercase tracking-wider text-[#D4AF37] bg-[#1C1C1C] px-2.5 py-0.5 rounded-full border border-[#C9A227]/30">
              Basket Affinity & Cross-Shopping AI
            </span>
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-[#F5F5F5]">
            Tenant Correlation, Basket Affinity & Cohort Retention
          </h1>
          <p className="text-xs text-[#888888] max-w-xl">
            Machine learning cross-shopping affinity models, entrance-to-store conversion journeys, and longitudinal patron retention curves.
          </p>
        </div>

        <div className="flex items-center gap-2.5 flex-wrap">
          <button
            onClick={handleExportCSV}
            className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#C9A227] to-[#D4AF37] hover:from-[#B38E1E] hover:to-[#C9A227] text-[#121212] font-black text-xs transition shadow-gold flex items-center gap-1.5"
          >
            <Download size={14} />
            <span>Export Affinity Matrix</span>
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Multi-Store Basket Rate"
          value="64.8%"
          change="Visit 2+ Stores per Trip"
          icon={<ShoppingBag size={18} />}
          color="emerald"
        />
        <MetricCard
          title="Top Cross-Affinity"
          value="84.6% Match"
          change="Fitness + Healthy Dining"
          icon={<GitMerge size={18} />}
          color="gold"
        />
        <MetricCard
          title="30-Day Retention"
          value="84.1%"
          change="Monthly Repeat Visitors"
          icon={<Users size={18} />}
          color="primary"
        />
        <MetricCard
          title="Cross-Basket Lift"
          value="+$42.50"
          change="Incremental Spend per Dual Visit"
          icon={<TrendingUp size={18} />}
          color="emerald"
        />
      </div>

      {/* Cross-Store Correlation Cards */}
      <div className="bg-[#242424] rounded-2xl border border-[#383838] p-5 sm:p-6 space-y-4 shadow-sm">
        <div className="flex items-center justify-between pb-3 border-b border-[#333333]">
          <div>
            <h3 className="font-extrabold text-sm text-[#F5F5F5] flex items-center gap-2">
              <GitMerge size={16} className="text-[#D4AF37]" />
              <span>Cross-Store Footfall Affinity Pairs (Bi-Directional Flow)</span>
            </h3>
            <p className="text-[11px] text-[#888888]">Optical turnstiles & BLE beacons tracking joint store visits in the same session</p>
          </div>
        </div>

        <div className="space-y-3.5">
          {crossStoreCorrelations.map((pair, idx) => (
            <div
              key={idx}
              className="p-5 rounded-2xl bg-[#1C1C1C] border border-[#333333] hover:border-[#C9A227]/40 space-y-3 transition shadow-sm"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2 border-b border-[#2B2B2B]">
                <div className="flex items-center gap-2 text-sm font-bold text-[#F5F5F5]">
                  <span>{pair.primaryStore}</span>
                  <ArrowRight size={14} className="text-[#D4AF37]" />
                  <span>{pair.secondaryStore}</span>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-xs text-[#888888]">Affinity Index:</span>
                  <span className="text-base font-black text-[#D4AF37] bg-[#242424] px-3 py-0.5 rounded-xl border border-[#C9A227]/30">
                    {pair.correlationPct}%
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <div>
                  <span className="text-[#666666] block text-[10px]">Monthly Co-Shoppers:</span>
                  <span className="font-bold text-[#F5F5F5]">{pair.coShoppingVolume}</span>
                </div>
                <div>
                  <span className="text-[#666666] block text-[10px]">Avg Inter-Store Dwell:</span>
                  <span className="font-bold text-cyan-400">{pair.avgDwellIntervalMins} Minutes</span>
                </div>
                <div>
                  <span className="text-[#666666] block text-[10px]">Merchandising Recommendation:</span>
                  <span className="font-bold text-emerald-400">{pair.recommendedAction}</span>
                </div>
              </div>

              <div className="flex justify-end pt-2 border-t border-[#2B2B2B]">
                <button
                  onClick={() => handleSimulateCoPromotion(pair)}
                  className="px-3.5 py-1.5 rounded-xl bg-[#242424] hover:bg-[#2B2B2B] text-[#D4AF37] border border-[#C9A227]/30 text-xs font-bold transition flex items-center gap-1"
                >
                  <Sparkles size={12} />
                  <span>Simulate Joint Campaign</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Longitudinal Cohort Retention */}
      <div className="bg-[#242424] rounded-2xl border border-[#383838] p-5 sm:p-6 space-y-4 shadow-sm">
        <div className="flex items-center justify-between pb-3 border-b border-[#333333]">
          <div>
            <h3 className="font-extrabold text-sm text-[#F5F5F5] flex items-center gap-2">
              <Users size={16} className="text-[#D4AF37]" />
              <span>Shopper Cohort Retention Curves (Return Frequency)</span>
            </h3>
            <p className="text-[11px] text-[#888888]">Anonymous Wi-Fi MAC hash retention over a 90-day window</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {cohortRetentionData.map((c, idx) => (
            <div key={idx} className="p-4 rounded-2xl bg-[#1C1C1C] border border-[#333333] space-y-2 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-bold text-[#F5F5F5]">{c.cohort}</span>
                <span className="font-black text-sm text-[#D4AF37]">{c.rate}%</span>
              </div>
              <div className="w-full bg-[#2B2B2B] h-2 rounded-full overflow-hidden">
                <div className="bg-gradient-to-r from-[#C9A227] to-[#D4AF37] h-full rounded-full" style={{ width: `${c.rate}%` }} />
              </div>
              <p className="text-[10px] text-[#888888]">{c.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Co-Promotion Simulation Modal */}
      {showSimModal && selectedPair && (
        <Modal
          isOpen={showSimModal}
          onClose={() => setShowSimModal(false)}
          title={`Simulate Joint Cross-Promotion Campaign`}
          size="sm"
        >
          <div className="space-y-4 text-xs">
            <div className="p-3.5 rounded-xl bg-[#1C1C1C] border border-[#383838] space-y-1">
              <span className="text-[10px] text-[#D4AF37] font-black uppercase">Affinity Store Pair</span>
              <p className="font-bold text-[#F5F5F5]">{selectedPair.primaryStore} + {selectedPair.secondaryStore}</p>
              <p className="text-[#888888]">Baseline Monthly Traffic: {selectedPair.coShoppingVolume}</p>
            </div>

            <div className="space-y-2 border-y border-[#333333] py-3">
              <div className="flex justify-between text-[#888888]">
                <span>Projected Combined Footfall Lift:</span>
                <span className="font-bold text-emerald-400">+18.4%</span>
              </div>
              <div className="flex justify-between text-[#888888]">
                <span>Incremental Gross Sales:</span>
                <span className="font-bold text-[#D4AF37]">+$148,500 / month</span>
              </div>
              <div className="flex justify-between text-[#888888]">
                <span>Turnover Rent Yield Increase:</span>
                <span className="font-bold text-[#F5F5F5]">+$9,650 / month</span>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setShowSimModal(false)}
                className="px-4 py-2 rounded-xl bg-[#1C1C1C] border border-[#383838] text-[#B8B8B8] font-bold text-xs"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmSimulation}
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#C9A227] to-[#D4AF37] text-[#121212] font-black text-xs transition shadow-gold"
              >
                Apply Campaign Model
              </button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
