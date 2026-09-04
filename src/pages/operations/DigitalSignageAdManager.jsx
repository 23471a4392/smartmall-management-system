import React, { useState, useEffect } from 'react';
import {
  Tv,
  Play,
  CheckCircle2,
  Clock,
  DollarSign,
  Download,
  Filter,
  Search,
  Plus,
  ArrowRight,
  Sparkles,
  Sliders,
  RotateCcw,
  Zap
} from 'lucide-react';
import MetricCard from '../../components/charts/MetricCard';
import Modal from '../../components/common/Modal';
import { useNotification } from '../../context/NotificationContext';
import { useTheme } from '../../context/ThemeContext';
import mallAdvertisingSignageService, { AD_SCREEN_LOCATIONS } from '../../services/mallAdvertisingSignageService';

export default function DigitalSignageAdManager() {
  const { showToast } = useNotification();
  const { formatPrice } = useTheme();

  const [screens, setScreens] = useState([]);
  const [campaigns, setCampaigns] = useState([]);
  const [metrics, setMetrics] = useState({});
  const [searchQuery, setSearchQuery] = useState('');

  // Book Campaign Modal State
  const [showBookModal, setShowBookModal] = useState(false);
  const [advertiser, setAdvertiser] = useState('Prada Milan Luxury');
  const [campaignTitle, setCampaignTitle] = useState('Winter Haute Couture Collection');
  const [selectedScreenId, setSelectedScreenId] = useState('SCR-01');
  const [durationDays, setDurationDays] = useState(30);
  const [slotsPerHour, setSlotsPerHour] = useState(12);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    setScreens(mallAdvertisingSignageService.getScreens());
    setCampaigns(mallAdvertisingSignageService.getCampaigns());
    setMetrics(mallAdvertisingSignageService.getSignageTotals());
  };

  const handleBookCampaignSubmit = (e) => {
    e.preventDefault();
    if (!advertiser.trim() || !campaignTitle.trim()) return;

    const newCamp = mallAdvertisingSignageService.bookAdCampaign({
      advertiser,
      campaignTitle,
      targetScreenId: selectedScreenId,
      durationDays,
      slotsPerHour
    });

    loadData();
    setShowBookModal(false);

    showToast(
      `Booked advertising campaign for ${advertiser}! Total Contract Value: ${formatPrice(newCamp.totalContractValue)}.`,
      'success',
      'Campaign Contracted'
    );
  };

  const handleExportCSV = () => {
    const headers = 'Campaign ID,Advertiser,Title,Screen,Slots/Hr,Duration,Impressions,Value ($),Status\n';
    const rows = campaigns
      .map(
        (c) =>
          `"${c.campaignId}","${c.advertiser}","${c.campaignTitle}","${c.screenName}",${c.slotsPerHour},"${c.startDate} to ${c.endDate}",${c.impressionsDelivered},${c.totalContractValue},"${c.approvalStatus}"`
      )
      .join('\n');

    const blob = new Blob([headers + rows], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `smartmall_dooh_advertising_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    showToast('Downloaded DOOH digital billboard advertising revenue audit CSV.', 'success', 'Export Complete');
  };

  const filteredCampaigns = campaigns.filter(
    (c) =>
      c.advertiser.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.campaignTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.screenName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-7 bg-[#171717] text-[#F5F5F5]">
      {/* Top Banner */}
      <div className="rounded-2xl bg-[#242424] border border-[#383838] p-5 sm:p-6 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-xl bg-[#1C1C1C] border border-[#C9A227]/40 text-[#D4AF37]">
              <Tv size={20} />
            </span>
            <span className="text-[10px] font-black uppercase tracking-wider text-[#D4AF37] bg-[#1C1C1C] px-2.5 py-0.5 rounded-full border border-[#C9A227]/30">
              Digital Out-of-Home (DOOH) Media Network
            </span>
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-[#F5F5F5]">
            Architectural LED Megawalls & Ad Campaign Hub
          </h1>
          <p className="text-xs text-[#888888] max-w-xl">
            Broadcast scheduling across 48 indoor 4K LED billboard displays, CPM automated contract valuations, and high-frequency luxury advertising playlists.
          </p>
        </div>

        <div className="flex items-center gap-2.5 flex-wrap">
          <button
            onClick={() => setShowBookModal(true)}
            className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#C9A227] to-[#D4AF37] hover:from-[#B38E1E] hover:to-[#C9A227] text-[#121212] font-black text-xs transition shadow-gold flex items-center gap-1.5"
          >
            <Plus size={14} />
            <span>Book Advertising Campaign</span>
          </button>

          <button
            onClick={handleExportCSV}
            className="px-4 py-2.5 rounded-xl bg-[#1C1C1C] hover:bg-[#2B2B2B] text-[#D4AF37] border border-[#C9A227]/40 text-xs font-bold transition flex items-center gap-1.5"
          >
            <Download size={14} />
            <span>Export Ad Revenue Ledger</span>
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Contracted DOOH Revenue"
          value={formatPrice(metrics.totalContractRevenue || 80225)}
          change="Digital Media Bookings"
          icon={<DollarSign size={18} />}
          color="gold"
        />
        <MetricCard
          title="Live Display Screens"
          value={`${metrics.activeScreensCount || 5} Billboards`}
          change="100% 4K Pixel Health"
          icon={<Tv size={18} />}
          color="emerald"
        />
        <MetricCard
          title="Delivered Impressions"
          value={`${(metrics.totalImpressionsDelivered || 1765000).toLocaleString()}`}
          change="Verified Optical Viewers"
          icon={<Sparkles size={18} />}
          color="primary"
        />
        <MetricCard
          title="Screen Network Uptime"
          value={`${metrics.averageUptimePct || 99.92}%`}
          change="Zero Pixel Degradation"
          icon={<CheckCircle2 size={18} />}
          color="emerald"
        />
      </div>

      {/* Architectural Screens Display Grid */}
      <div className="bg-[#242424] rounded-2xl border border-[#383838] p-5 sm:p-6 space-y-4 shadow-sm">
        <div className="flex items-center justify-between pb-3 border-b border-[#333333]">
          <div>
            <h3 className="font-extrabold text-sm text-[#F5F5F5] flex items-center gap-2">
              <Tv size={16} className="text-[#D4AF37]" />
              <span>Mall DOOH Architectural Digital Screen Network</span>
            </h3>
            <p className="text-[11px] text-[#888888]">Curved LED ribbons, high-nit outdoor pylons, and transparent glass OLED displays</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {screens.map((scr) => (
            <div
              key={scr.id}
              className="p-4 rounded-2xl bg-[#1C1C1C] border border-[#333333] hover:border-[#C9A227]/40 space-y-3 transition flex flex-col justify-between"
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="font-mono font-black text-xs text-[#D4AF37] bg-[#242424] px-2.5 py-0.5 rounded border border-[#C9A227]/30">
                    {scr.id}
                  </span>
                  <span className="text-[9px] font-black bg-emerald-950/80 text-emerald-400 border border-emerald-800/40 px-2 py-0.5 rounded-full uppercase">
                    {scr.status}
                  </span>
                </div>

                <h4 className="font-bold text-xs text-[#F5F5F5]">{scr.name}</h4>
                <p className="text-[10px] text-[#888888]">Dimensions: {scr.sizeFt} • Resolution: {scr.resolution}</p>

                <div className="grid grid-cols-2 gap-2 text-[11px] pt-1 border-t border-[#2B2B2B]">
                  <div>
                    <span className="text-[#666666] block text-[10px]">CPM Rate:</span>
                    <span className="font-bold text-[#D4AF37]">${scr.cpmRate.toFixed(2)} / 1k</span>
                  </div>
                  <div>
                    <span className="text-[#666666] block text-[10px]">Daily Est. Views:</span>
                    <span className="font-bold text-emerald-400">{scr.dailyImpressionsEst.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Active Campaigns Manifest */}
      <div className="bg-[#242424] rounded-2xl border border-[#383838] p-5 sm:p-6 space-y-4 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#333333]">
          <div>
            <h3 className="font-extrabold text-sm text-[#F5F5F5] flex items-center gap-2">
              <Play size={16} className="text-[#D4AF37]" />
              <span>Active Advertising Media Contracts & Playlists</span>
            </h3>
            <p className="text-[11px] text-[#888888]">Commercial luxury brand ad rotations running on high-nit LED boards</p>
          </div>

          <div className="relative w-full sm:w-72">
            <Search size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#888888]" />
            <input
              type="text"
              placeholder="Search advertiser or campaign..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#1C1C1C] border border-[#383838] rounded-xl pl-9 pr-3.5 py-2 text-xs text-[#F5F5F5] outline-none focus:border-[#C9A227]"
            />
          </div>
        </div>

        <div className="space-y-3">
          {filteredCampaigns.map((camp) => (
            <div
              key={camp.campaignId}
              className="p-4 rounded-2xl bg-[#1C1C1C] border border-[#333333] hover:border-[#C9A227]/40 space-y-3 transition text-xs shadow-sm"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-[#2B2B2B]">
                <div className="flex items-center gap-2">
                  <span className="font-black text-[#D4AF37]">{camp.campaignId}</span>
                  <h4 className="font-bold text-sm text-[#F5F5F5]">{camp.advertiser}</h4>
                  <span className="text-[10px] text-[#888888]">("{camp.campaignTitle}")</span>
                </div>
                <span className="text-sm font-black text-[#D4AF37]">{formatPrice(camp.totalContractValue)}</span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px]">
                <div>
                  <span className="text-[#666666] block text-[10px]">Broadcasting On:</span>
                  <span className="font-bold text-[#F5F5F5]">{camp.screenName}</span>
                </div>
                <div>
                  <span className="text-[#666666] block text-[10px]">Contract Schedule:</span>
                  <span className="font-bold text-[#B8B8B8]">{camp.startDate} to {camp.endDate}</span>
                </div>
                <div>
                  <span className="text-[#666666] block text-[10px]">Broadcast Frequency:</span>
                  <span className="font-bold text-cyan-400">{camp.slotsPerHour} Spots / Hour ({camp.slotDurationSeconds}s)</span>
                </div>
                <div>
                  <span className="text-[#666666] block text-[10px]">Delivered Impressions:</span>
                  <span className="font-bold text-emerald-400">{camp.impressionsDelivered.toLocaleString()} Views</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Book Campaign Modal */}
      {showBookModal && (
        <Modal
          isOpen={showBookModal}
          onClose={() => setShowBookModal(false)}
          title="Contract Digital Billboard Media Campaign"
          size="md"
        >
          <form onSubmit={handleBookCampaignSubmit} className="space-y-4 text-xs">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-bold text-[#F5F5F5] uppercase tracking-wider mb-1">
                  Advertiser / Brand Name
                </label>
                <input
                  type="text"
                  required
                  value={advertiser}
                  onChange={(e) => setAdvertiser(e.target.value)}
                  className="w-full bg-[#1C1C1C] border border-[#383838] text-[#F5F5F5] p-2.5 rounded-xl text-xs outline-none focus:border-[#C9A227]"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-[#F5F5F5] uppercase tracking-wider mb-1">
                  Campaign Title
                </label>
                <input
                  type="text"
                  required
                  value={campaignTitle}
                  onChange={(e) => setCampaignTitle(e.target.value)}
                  className="w-full bg-[#1C1C1C] border border-[#383838] text-[#F5F5F5] p-2.5 rounded-xl text-xs outline-none focus:border-[#C9A227]"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-bold text-[#F5F5F5] uppercase tracking-wider mb-1">
                  Target Architectural Screen
                </label>
                <select
                  value={selectedScreenId}
                  onChange={(e) => setSelectedScreenId(e.target.value)}
                  className="w-full bg-[#1C1C1C] border border-[#383838] text-[#F5F5F5] p-2.5 rounded-xl text-xs outline-none"
                >
                  {screens.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name} (${s.cpmRate} CPM)
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-[#F5F5F5] uppercase tracking-wider mb-1">
                  Campaign Duration (Days)
                </label>
                <select
                  value={durationDays}
                  onChange={(e) => setDurationDays(Number(e.target.value))}
                  className="w-full bg-[#1C1C1C] border border-[#383838] text-[#F5F5F5] p-2.5 rounded-xl text-xs outline-none"
                >
                  <option value={7}>7 Days (1 Week Blitz)</option>
                  <option value={14}>14 Days (2 Weeks)</option>
                  <option value={30}>30 Days (1 Full Month)</option>
                  <option value={90}>90 Days (Quarterly Sponsorship)</option>
                </select>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowBookModal(false)}
                className="px-4 py-2 rounded-xl bg-[#1C1C1C] border border-[#383838] text-[#B8B8B8] font-bold text-xs"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#C9A227] to-[#D4AF37] text-[#121212] font-black text-xs transition shadow-gold"
              >
                Contract DOOH Campaign
              </button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
}
