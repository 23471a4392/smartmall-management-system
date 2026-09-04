import React, { useState, useEffect } from 'react';
import {
  Wrench,
  Building,
  ShieldCheck,
  CheckCircle2,
  Clock,
  DollarSign,
  Download,
  Filter,
  Search,
  Plus,
  ArrowRight,
  Activity,
  Sliders,
  RotateCcw,
  Zap,
  Tag
} from 'lucide-react';
import MetricCard from '../../components/charts/MetricCard';
import Modal from '../../components/common/Modal';
import { useNotification } from '../../context/NotificationContext';
import { useTheme } from '../../context/ThemeContext';
import mallFacilitiesAssetService, { ASSET_CATEGORIES } from '../../services/mallFacilitiesAssetService';

export default function FacilitiesAssetLifecycleHub() {
  const { showToast } = useNotification();
  const { formatPrice } = useTheme();

  const [assets, setAssets] = useState([]);
  const [summary, setSummary] = useState({});
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Register Asset Modal State
  const [showAddModal, setShowAddModal] = useState(false);
  const [name, setName] = useState('Trane High-Efficiency Rooftop Chiller Unit 3');
  const [category, setCategory] = useState('HVAC & Central Plant');
  const [location, setLocation] = useState('Roof Level North Mechanical Yard');
  const [acquisitionCost, setAcquisitionCost] = useState(320000);
  const [expectedLifespan, setExpectedLifespan] = useState(25);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    setAssets(mallFacilitiesAssetService.getAssets());
    setSummary(mallFacilitiesAssetService.getPortfolioSummary());
  };

  const handleRegisterAssetSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;

    const newAsset = mallFacilitiesAssetService.createAsset({
      name,
      category,
      location,
      acquisitionCost: Number(acquisitionCost),
      expectedLifespanYears: Number(expectedLifespan)
    });

    loadData();
    setShowAddModal(false);
    showToast(
      `Registered new facility capital asset: ${newAsset.name}! Barcode tag: ${newAsset.assetId}.`,
      'success',
      'Asset Added'
    );
  };

  const handleLogMaintenance = (assetId, assetName) => {
    mallFacilitiesAssetService.logMaintenance(assetId);
    loadData();
    showToast(
      `Certified preventive maintenance logged for ${assetName}! Health score restored to 100%.`,
      'success',
      'Maintenance Logged'
    );
  };

  const handleExportCSV = () => {
    const headers = 'Asset ID,Name,Category,Location,CapEx Cost,Depreciated Value,Health %,Last Service,Next Due,Status\n';
    const rows = assets
      .map(
        (a) =>
          `"${a.assetId}","${a.name}","${a.category}","${a.location}",${a.acquisitionCost},${a.depreciatedValue},${a.healthScore}%,"${a.lastServiceDate}","${a.nextServiceDue}","${a.status}"`
      )
      .join('\n');

    const blob = new Blob([headers + rows], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `smartmall_facilities_assets_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    showToast('Downloaded Facilities Capital Asset & Lifecycle Depreciation CSV.', 'success', 'Export Complete');
  };

  const filteredAssets = assets.filter((a) => {
    const matchesCat = activeCategory === 'all' || a.category === activeCategory;
    const matchesSearch =
      a.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.assetId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.location.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesCat && matchesSearch;
  });

  return (
    <div className="space-y-7 bg-[#171717] text-[#F5F5F5]">
      {/* Top Banner */}
      <div className="rounded-2xl bg-[#242424] border border-[#383838] p-5 sm:p-6 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-xl bg-[#1C1C1C] border border-[#C9A227]/40 text-[#D4AF37]">
              <Building size={20} />
            </span>
            <span className="text-[10px] font-black uppercase tracking-wider text-[#D4AF37] bg-[#1C1C1C] px-2.5 py-0.5 rounded-full border border-[#C9A227]/30">
              Enterprise Asset Lifecycle & CMMS
            </span>
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-[#F5F5F5]">
            Facilities Capital Assets & Maintenance Registry
          </h1>
          <p className="text-xs text-[#888888] max-w-xl">
            Asset register of heavy plant machinery, chillers, diesel backup generators, straight-line depreciation schedules, and MTBF reliability logs.
          </p>
        </div>

        <div className="flex items-center gap-2.5 flex-wrap">
          <button
            onClick={() => setShowAddModal(true)}
            className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#C9A227] to-[#D4AF37] hover:from-[#B38E1E] hover:to-[#C9A227] text-[#121212] font-black text-xs transition shadow-gold flex items-center gap-1.5"
          >
            <Plus size={14} />
            <span>Register Capital Asset</span>
          </button>

          <button
            onClick={handleExportCSV}
            className="px-4 py-2.5 rounded-xl bg-[#1C1C1C] hover:bg-[#2B2B2B] text-[#D4AF37] border border-[#C9A227]/40 text-xs font-bold transition flex items-center gap-1.5"
          >
            <Download size={14} />
            <span>Export Asset Register</span>
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Total Portfolio CapEx"
          value={formatPrice(summary.totalCapExCost || 1435000)}
          change="Historical Acquisition Value"
          icon={<DollarSign size={18} />}
          color="gold"
        />
        <MetricCard
          title="Current Net Book Value"
          value={formatPrice(summary.totalDepreciatedBookValue || 1231250)}
          change="GAAP Straight-Line Basis"
          icon={<Activity size={18} />}
          color="emerald"
        />
        <MetricCard
          title="Tracked Assets"
          value={`${summary.totalAssetsCount || 4} Heavy Units`}
          change="Tier-1 & Tier-2 Machinery"
          icon={<Building size={18} />}
          color="primary"
        />
        <MetricCard
          title="Fleet Health Index"
          value={`${summary.averageHealthScore || 97.7}%`}
          change="Zero Deferred Failures"
          icon={<CheckCircle2 size={18} />}
          color="emerald"
        />
      </div>

      {/* Filter and Search */}
      <div className="bg-[#242424] border border-[#383838] p-4 rounded-2xl shadow-sm space-y-3">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="relative w-full sm:w-80">
            <Search size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#888888]" />
            <input
              type="text"
              placeholder="Search assets by name or ID..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#1C1C1C] border border-[#383838] rounded-xl pl-9 pr-3.5 py-2 text-xs text-[#F5F5F5] outline-none focus:border-[#C9A227]"
            />
          </div>

          <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0">
            {['all', ...ASSET_CATEGORIES].map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3 py-1.5 rounded-xl text-[11px] font-bold transition whitespace-nowrap ${
                  activeCategory === cat
                    ? 'bg-[#D4AF37] text-[#121212] font-black'
                    : 'bg-[#1C1C1C] text-[#888888] border border-[#333333]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Assets Grid */}
      <div className="space-y-4">
        {filteredAssets.map((asset) => (
          <div
            key={asset.assetId}
            className="p-5 rounded-2xl bg-[#1C1C1C] border border-[#333333] hover:border-[#C9A227]/40 space-y-4 transition shadow-sm"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#2B2B2B]">
              <div className="space-y-0.5">
                <div className="flex items-center gap-2">
                  <span className="font-mono font-black text-sm text-[#D4AF37] bg-[#242424] px-2.5 py-0.5 rounded border border-[#C9A227]/30">
                    {asset.assetId}
                  </span>
                  <h3 className="font-extrabold text-sm text-[#F5F5F5]">{asset.name}</h3>
                  <span className="text-[9px] font-black bg-emerald-950/80 text-emerald-400 border border-emerald-800/40 px-2 py-0.5 rounded-full uppercase">
                    {asset.status}
                  </span>
                </div>
                <p className="text-[11px] text-[#888888]">
                  Category: <b className="text-[#B8B8B8]">{asset.category}</b> • Location: {asset.location} • SN: {asset.serialNumber}
                </p>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-sm font-black text-[#D4AF37]">{formatPrice(asset.acquisitionCost)}</span>
              </div>
            </div>

            {/* Financial & Reliability Metrics */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
              <div className="p-2.5 rounded-xl bg-[#242424] border border-[#383838]">
                <span className="text-[10px] text-[#888888] block">Depreciated Book Value:</span>
                <span className="font-bold text-emerald-400">{formatPrice(asset.depreciatedValue)}</span>
              </div>
              <div className="p-2.5 rounded-xl bg-[#242424] border border-[#383838]">
                <span className="text-[10px] text-[#888888] block">Machine Health Score:</span>
                <span className="font-bold text-[#D4AF37]">{asset.healthScore}% Nominal</span>
              </div>
              <div className="p-2.5 rounded-xl bg-[#242424] border border-[#383838]">
                <span className="text-[10px] text-[#888888] block">Last Certified Service:</span>
                <span className="font-bold text-[#F5F5F5]">{asset.lastServiceDate}</span>
              </div>
              <div className="p-2.5 rounded-xl bg-[#242424] border border-[#383838]">
                <span className="text-[10px] text-[#888888] block">Next Service Due:</span>
                <span className="font-bold text-cyan-400">{asset.nextServiceDue}</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center justify-end gap-2 pt-2 border-t border-[#2B2B2B]">
              <button
                onClick={() => handleLogMaintenance(asset.assetId, asset.name)}
                className="px-4 py-2 rounded-xl bg-[#242424] hover:bg-[#2B2B2B] text-[#D4AF37] border border-[#C9A227]/30 text-xs font-bold transition flex items-center gap-1.5"
              >
                <CheckCircle2 size={13} />
                <span>Log Preventive Maintenance & Recertify</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Register Asset Modal */}
      {showAddModal && (
        <Modal
          isOpen={showAddModal}
          onClose={() => setShowAddModal(false)}
          title="Register Facility Capital Asset"
          size="md"
        >
          <form onSubmit={handleRegisterAssetSubmit} className="space-y-4 text-xs">
            <div>
              <label className="block text-[11px] font-bold text-[#F5F5F5] uppercase tracking-wider mb-1">
                Asset Name & Model
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-[#1C1C1C] border border-[#383838] text-[#F5F5F5] p-2.5 rounded-xl text-xs outline-none focus:border-[#C9A227]"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-bold text-[#F5F5F5] uppercase tracking-wider mb-1">
                  Machinery Category
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full bg-[#1C1C1C] border border-[#383838] text-[#F5F5F5] p-2.5 rounded-xl text-xs outline-none"
                >
                  {ASSET_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-[#F5F5F5] uppercase tracking-wider mb-1">
                  Plant Location
                </label>
                <input
                  type="text"
                  required
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full bg-[#1C1C1C] border border-[#383838] text-[#F5F5F5] p-2.5 rounded-xl text-xs outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-bold text-[#F5F5F5] uppercase tracking-wider mb-1">
                  Acquisition Cost ($)
                </label>
                <input
                  type="number"
                  required
                  value={acquisitionCost}
                  onChange={(e) => setAcquisitionCost(Number(e.target.value))}
                  className="w-full bg-[#1C1C1C] border border-[#383838] text-[#F5F5F5] p-2.5 rounded-xl text-xs outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-[#F5F5F5] uppercase tracking-wider mb-1">
                  Expected Lifespan (Years)
                </label>
                <input
                  type="number"
                  required
                  value={expectedLifespan}
                  onChange={(e) => setExpectedLifespan(Number(e.target.value))}
                  className="w-full bg-[#1C1C1C] border border-[#383838] text-[#F5F5F5] p-2.5 rounded-xl text-xs outline-none"
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="px-4 py-2 rounded-xl bg-[#1C1C1C] border border-[#383838] text-[#B8B8B8] font-bold text-xs"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#C9A227] to-[#D4AF37] text-[#121212] font-black text-xs transition shadow-gold"
              >
                Add Capital Asset
              </button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
}
