import React, { useState } from 'react';
import {
  HelpCircle,
  Search,
  MapPin,
  Clock,
  CheckCircle2,
  AlertTriangle,
  Plus,
  ArrowRight,
  ShieldCheck,
  Download,
  Smartphone,
  Tag,
  Key,
  Briefcase
} from 'lucide-react';
import MetricCard from '../../components/charts/MetricCard';
import Modal from '../../components/common/Modal';
import { useNotification } from '../../context/NotificationContext';
import { useMallOperations } from '../../context/MallOperationsContext';

export default function ShopperLostAndFoundHub() {
  const { showToast } = useNotification();
  const { sendDepartmentNotification } = useMallOperations();

  const [items, setItems] = useState([
    {
      id: 'LF-8801',
      category: 'Electronics',
      title: 'iPhone 15 Pro Max (Titanium Blue)',
      foundLocation: 'Level 3 Food Court Seating Area B',
      foundTime: '13:15 Today',
      finder: 'Housekeeping Associate Maria Gomez',
      secureLocation: 'Central Concierge Safe Locker 01',
      status: 'Secured in Vault'
    },
    {
      id: 'LF-8802',
      category: 'Personal Accessories',
      title: 'Prada Saffiano Leather Cardholder (Black)',
      foundLocation: 'Level 1 Central Atrium Fountain Bench',
      foundTime: '11:45 Today',
      finder: 'Patron Turned-In',
      secureLocation: 'Central Concierge Safe Locker 02',
      status: 'Secured in Vault'
    },
    {
      id: 'LF-8803',
      category: 'Keys & Automotive',
      title: 'BMW Key Fob with Carbon Fiber Keychain',
      foundLocation: 'Basement 1 Valet Ingress Vestibule',
      foundTime: '10:30 Today',
      finder: 'Valet Porter Leo Vance',
      secureLocation: 'Central Concierge Safe Locker 03',
      status: 'Secured in Vault'
    }
  ]);

  const [activeCategoryFilter, setActiveCategoryFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Report Form State
  const [showReportModal, setShowReportModal] = useState(false);
  const [reportTitle, setReportTitle] = useState('');
  const [reportCategory, setReportCategory] = useState('Electronics');
  const [reportLocation, setReportLocation] = useState('');
  const [reportContact, setReportContact] = useState('');

  // Claim Modal State
  const [selectedClaimItem, setSelectedClaimItem] = useState(null);
  const [claimantName, setClaimantName] = useState('');
  const [identifyingProof, setIdentifyingProof] = useState('');

  const handleReportSubmit = (e) => {
    e.preventDefault();
    if (!reportTitle.trim()) return;

    sendDepartmentNotification({
      targetRole: 'support_staff',
      title: `Lost Property Report Filed: ${reportTitle}`,
      message: `Shopper reported lost ${reportCategory} near ${reportLocation}. Contact: ${reportContact}`,
      module: 'Customer Care',
      customerName: 'Mall Patron',
      referenceId: `REP-${Math.floor(100 + Math.random() * 900)}`,
      priority: 'Medium',
      link: '/staff/support',
      type: 'service'
    });

    setShowReportModal(false);
    showToast(`Your lost item report for "${reportTitle}" has been logged! Concierge notified.`, 'success', 'Report Registered');
  };

  const handleClaimSubmit = (e) => {
    e.preventDefault();
    if (!selectedClaimItem) return;

    sendDepartmentNotification({
      targetRole: 'support_staff',
      title: `Lost Property Claim Filed: ${selectedClaimItem.id}`,
      message: `${claimantName} submitted verification claim for ${selectedClaimItem.title}. Proof details provided.`,
      module: 'Customer Care',
      customerName: claimantName,
      referenceId: selectedClaimItem.id,
      priority: 'High',
      link: '/staff/support',
      type: 'service'
    });

    setSelectedClaimItem(null);
    showToast(`Claim verification submitted for ${selectedClaimItem.title}! Please present ID at Central Concierge.`, 'success', 'Claim Submitted');
  };

  const filteredItems = items.filter((i) => {
    const matchesCat = activeCategoryFilter === 'all' || i.category.toLowerCase().includes(activeCategoryFilter.toLowerCase());
    const matchesSearch =
      i.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      i.foundLocation.toLowerCase().includes(searchQuery.toLowerCase()) ||
      i.id.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesCat && matchesSearch;
  });

  return (
    <div className="space-y-7 bg-[#171717] text-[#F5F5F5]">
      {/* Top Banner */}
      <div className="rounded-2xl bg-[#242424] border border-[#383838] p-5 sm:p-6 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-xl bg-[#1C1C1C] border border-[#C9A227]/40 text-[#D4AF37]">
              <HelpCircle size={20} />
            </span>
            <span className="text-[10px] font-black uppercase tracking-wider text-[#D4AF37] bg-[#1C1C1C] px-2.5 py-0.5 rounded-full border border-[#C9A227]/30">
              Customer Property Custody
            </span>
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-[#F5F5F5]">
            Shopper Lost & Found Registry & Verification
          </h1>
          <p className="text-xs text-[#888888] max-w-xl">
            Live catalog of lost property secured in central safe lockers, online claim verification, and instant concierge dispatch reports.
          </p>
        </div>

        <div className="flex items-center gap-2.5 flex-wrap">
          <button
            onClick={() => setShowReportModal(true)}
            className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#C9A227] to-[#D4AF37] hover:from-[#B38E1E] hover:to-[#C9A227] text-[#121212] font-black text-xs transition shadow-gold flex items-center gap-1.5"
          >
            <Plus size={14} />
            <span>Report a Lost Item</span>
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Secured Items"
          value={`${items.length} Items`}
          change="In Concierge Vault"
          icon={<ShieldCheck size={18} />}
          color="emerald"
        />
        <MetricCard
          title="Return Success Rate"
          value="94.2%"
          change="Reunited with Owners"
          icon={<CheckCircle2 size={18} />}
          color="gold"
        />
        <MetricCard
          title="Average Claim Time"
          value="45 Mins"
          change="Fast Verification"
          icon={<Clock size={18} />}
          color="primary"
        />
        <MetricCard
          title="24/7 Concierge Desk"
          value="Open"
          change="Ground Floor Central"
          icon={<HelpCircle size={18} />}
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
              placeholder="Search lost items by keyword..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#1C1C1C] border border-[#383838] rounded-xl pl-9 pr-3.5 py-2 text-xs text-[#F5F5F5] outline-none focus:border-[#C9A227]"
            />
          </div>

          <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0">
            {['all', 'electronics', 'accessories', 'keys'].map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategoryFilter(cat)}
                className={`px-3 py-1.5 rounded-xl text-[11px] font-bold uppercase transition ${
                  activeCategoryFilter === cat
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

      {/* Lost Items Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {filteredItems.map((item) => (
          <div
            key={item.id}
            className="p-5 rounded-2xl bg-[#1C1C1C] border border-[#333333] hover:border-[#C9A227]/40 space-y-3.5 transition flex flex-col justify-between shadow-sm"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-mono font-black text-xs text-[#D4AF37] bg-[#242424] px-2.5 py-0.5 rounded border border-[#C9A227]/30">
                  {item.id}
                </span>
                <span className="text-[9px] font-black bg-emerald-950/80 text-emerald-400 border border-emerald-800/40 px-2 py-0.5 rounded-full uppercase">
                  {item.status}
                </span>
              </div>

              <h4 className="font-bold text-sm text-[#F5F5F5]">{item.title}</h4>
              <p className="text-[11px] text-[#888888] flex items-center gap-1">
                <MapPin size={11} className="text-[#D4AF37]" />
                <span>Found at: {item.foundLocation}</span>
              </p>

              <div className="space-y-1 text-xs text-[#888888] pt-1 border-t border-[#2B2B2B]">
                <div>Found: <b className="text-[#F5F5F5]">{item.foundTime}</b></div>
                <div>Storage: <b className="text-cyan-400">{item.secureLocation}</b></div>
              </div>
            </div>

            <button
              onClick={() => setSelectedClaimItem(item)}
              className="w-full py-2.5 rounded-xl bg-gradient-to-r from-[#C9A227] to-[#D4AF37] text-[#121212] font-black text-xs transition shadow-gold flex items-center justify-center gap-1.5"
            >
              <CheckCircle2 size={13} />
              <span>This Belongs to Me (Verify & Claim)</span>
            </button>
          </div>
        ))}
      </div>

      {/* Claim Modal */}
      {selectedClaimItem && (
        <Modal
          isOpen={!!selectedClaimItem}
          onClose={() => setSelectedClaimItem(null)}
          title={`Claim Property — ${selectedClaimItem.title}`}
          size="sm"
        >
          <form onSubmit={handleClaimSubmit} className="space-y-4 text-xs">
            <div className="p-3 rounded-xl bg-[#1C1C1C] border border-[#383838] space-y-1">
              <span className="text-[10px] text-[#888888] uppercase block">Item Reference</span>
              <p className="font-bold text-[#F5F5F5]">{selectedClaimItem.title} ({selectedClaimItem.id})</p>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-[#F5F5F5] uppercase tracking-wider mb-1">
                Your Full Name
              </label>
              <input
                type="text"
                required
                value={claimantName}
                onChange={(e) => setClaimantName(e.target.value)}
                className="w-full bg-[#1C1C1C] border border-[#383838] text-[#F5F5F5] p-2.5 rounded-xl text-xs outline-none focus:border-[#C9A227]"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-[#F5F5F5] uppercase tracking-wider mb-1">
                Identifying Features / Proof of Ownership
              </label>
              <textarea
                rows={3}
                required
                placeholder="e.g. Lock screen wallpaper description, unique scratch, serial number, cards inside..."
                value={identifyingProof}
                onChange={(e) => setIdentifyingProof(e.target.value)}
                className="w-full bg-[#1C1C1C] border border-[#383838] text-[#F5F5F5] p-2.5 rounded-xl text-xs outline-none focus:border-[#C9A227]"
              />
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setSelectedClaimItem(null)}
                className="px-4 py-2 rounded-xl bg-[#1C1C1C] border border-[#383838] text-[#B8B8B8] font-bold text-xs"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#C9A227] to-[#D4AF37] text-[#121212] font-black text-xs transition shadow-gold"
              >
                Submit Ownership Verification
              </button>
            </div>
          </form>
        </Modal>
      )}

      {/* Report Modal */}
      {showReportModal && (
        <Modal
          isOpen={showReportModal}
          onClose={() => setShowReportModal(false)}
          title="File Lost Property Report"
          size="sm"
        >
          <form onSubmit={handleReportSubmit} className="space-y-4 text-xs">
            <div>
              <label className="block text-[11px] font-bold text-[#F5F5F5] uppercase tracking-wider mb-1">
                Item Description
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Black leather Ray-Ban sunglasses in hard case"
                value={reportTitle}
                onChange={(e) => setReportTitle(e.target.value)}
                className="w-full bg-[#1C1C1C] border border-[#383838] text-[#F5F5F5] p-2.5 rounded-xl text-xs outline-none focus:border-[#C9A227]"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-[#F5F5F5] uppercase tracking-wider mb-1">
                Estimated Location Lost
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Level 2 near Apple Store"
                value={reportLocation}
                onChange={(e) => setReportLocation(e.target.value)}
                className="w-full bg-[#1C1C1C] border border-[#383838] text-[#F5F5F5] p-2.5 rounded-xl text-xs outline-none"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-[#F5F5F5] uppercase tracking-wider mb-1">
                Contact Phone / Email
              </label>
              <input
                type="text"
                required
                placeholder="+1 (555) 000-0000"
                value={reportContact}
                onChange={(e) => setReportContact(e.target.value)}
                className="w-full bg-[#1C1C1C] border border-[#383838] text-[#F5F5F5] p-2.5 rounded-xl text-xs outline-none"
              />
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowReportModal(false)}
                className="px-4 py-2 rounded-xl bg-[#1C1C1C] border border-[#383838] text-[#B8B8B8] font-bold text-xs"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#C9A227] to-[#D4AF37] text-[#121212] font-black text-xs transition shadow-gold"
              >
                File Report
              </button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
}
