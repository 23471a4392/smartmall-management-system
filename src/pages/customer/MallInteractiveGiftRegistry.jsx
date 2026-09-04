import React, { useState } from 'react';
import {
  Gift,
  Heart,
  Calendar,
  Share2,
  CheckCircle2,
  Plus,
  ArrowRight,
  Download,
  ShoppingBag,
  Sparkles,
  UserCheck,
  RotateCcw,
  Copy
} from 'lucide-react';
import MetricCard from '../../components/charts/MetricCard';
import Modal from '../../components/common/Modal';
import { useNotification } from '../../context/NotificationContext';
import { useTheme } from '../../context/ThemeContext';
import { useAuth } from '../../context/AuthContext';

export default function MallInteractiveGiftRegistry() {
  const { showToast } = useNotification();
  const { formatPrice } = useTheme();
  const { currentUser } = useAuth();

  const [registries, setRegistries] = useState([
    {
      id: 'REG-WEDDING-881',
      title: 'Harrison & Vance Black-Tie Wedding Celebration',
      eventType: 'Wedding Gala',
      eventDate: '2024-12-18',
      organizer: 'Victoria Harrison & Marcus Vance',
      isPublic: true,
      items: [
        { itemId: 'ITM-01', name: 'Bespoke Espresso Machine (TechHub)', price: 850.0, requestedQty: 1, purchasedQty: 1, fundedPct: 100 },
        { itemId: 'ITM-02', name: 'Artisan Crystal Decanter & Tumbler Set (Classic Vintage)', price: 340.0, requestedQty: 2, purchasedQty: 1, fundedPct: 50 },
        { itemId: 'ITM-03', name: 'Cashmere Throw Blanket (Urban Fashion)', price: 280.0, requestedQty: 2, purchasedQty: 0, fundedPct: 0 }
      ]
    }
  ]);

  const [activeRegistry, setActiveRegistry] = useState(registries[0]);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newEventType, setNewEventType] = useState('Wedding Gala');
  const [newEventDate, setNewEventDate] = useState('2025-01-20');

  const handleCreateRegistrySubmit = (e) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    const newReg = {
      id: `REG-${Date.now().toString().slice(-4)}`,
      title: newTitle.trim(),
      eventType: newEventType,
      eventDate: newEventDate,
      organizer: currentUser?.name || 'Valued Patron',
      isPublic: true,
      items: [
        { itemId: `ITM-${Date.now()}-1`, name: 'SmartMall Luxury Digital Gift Card', price: 250.0, requestedQty: 2, purchasedQty: 0, fundedPct: 0 }
      ]
    };

    setRegistries([newReg, ...registries]);
    setActiveRegistry(newReg);
    setShowCreateModal(false);
    setNewTitle('');

    showToast(`Gift registry "${newReg.title}" created successfully!`, 'success', 'Registry Created');
  };

  const handleContributeItem = (itemId) => {
    const updatedItems = activeRegistry.items.map((i) => {
      if (i.itemId === itemId && i.purchasedQty < i.requestedQty) {
        const nextPurchased = i.purchasedQty + 1;
        return {
          ...i,
          purchasedQty: nextPurchased,
          fundedPct: Math.round((nextPurchased / i.requestedQty) * 100)
        };
      }
      return i;
    });

    const updatedReg = { ...activeRegistry, items: updatedItems };
    setActiveRegistry(updatedReg);
    setRegistries((prev) => prev.map((r) => (r.id === updatedReg.id ? updatedReg : r)));

    showToast('Item marked as gifted and fulfilled! Thank you for celebrating with the couple.', 'success', 'Gift Fulfilled');
  };

  const handleCopyLink = () => {
    navigator.clipboard?.writeText(window.location.href);
    showToast('Shareable registry link copied to clipboard!', 'info', 'Link Copied');
  };

  const handleExportCSV = () => {
    const headers = 'Item Name,Price ($),Requested Qty,Purchased Qty,Fulfillment %\n';
    const rows = activeRegistry.items
      .map((i) => `"${i.name}",${i.price},${i.requestedQty},${i.purchasedQty},${i.fundedPct}%`)
      .join('\n');

    const blob = new Blob([headers + rows], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `smartmall_registry_${activeRegistry.id}.csv`;
    a.click();
    showToast('Downloaded Gift Registry Checklist CSV.', 'success', 'Registry Exported');
  };

  const totalGoalValue = activeRegistry.items.reduce((sum, i) => sum + i.price * i.requestedQty, 0);
  const totalGiftedValue = activeRegistry.items.reduce((sum, i) => sum + i.price * i.purchasedQty, 0);

  return (
    <div className="space-y-7 bg-[#171717] text-[#F5F5F5]">
      {/* Top Banner */}
      <div className="rounded-2xl bg-[#242424] border border-[#383838] p-5 sm:p-6 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-xl bg-[#1C1C1C] border border-[#C9A227]/40 text-[#D4AF37]">
              <Gift size={20} />
            </span>
            <span className="text-[10px] font-black uppercase tracking-wider text-[#D4AF37] bg-[#1C1C1C] px-2.5 py-0.5 rounded-full border border-[#C9A227]/30">
              Celebrations & Event Registry
            </span>
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-[#F5F5F5]">
            Interactive Luxury Gift Registry & Wishlists
          </h1>
          <p className="text-xs text-[#888888] max-w-xl">
            Curate your wedding, baby shower, or housewarming gift registry from any of our 15+ mall boutiques with live fulfillment tracking and delivery scheduling.
          </p>
        </div>

        <div className="flex items-center gap-2.5 flex-wrap">
          <button
            onClick={() => setShowCreateModal(true)}
            className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#C9A227] to-[#D4AF37] hover:from-[#B38E1E] hover:to-[#C9A227] text-[#121212] font-black text-xs transition shadow-gold flex items-center gap-1.5"
          >
            <Plus size={14} />
            <span>Create New Registry</span>
          </button>

          <button
            onClick={handleCopyLink}
            className="px-4 py-2.5 rounded-xl bg-[#1C1C1C] hover:bg-[#2B2B2B] text-[#D4AF37] border border-[#C9A227]/40 text-xs font-bold transition flex items-center gap-1.5"
          >
            <Copy size={14} />
            <span>Share Registry Link</span>
          </button>

          <button
            onClick={handleExportCSV}
            className="px-4 py-2.5 rounded-xl bg-[#1C1C1C] hover:bg-[#2B2B2B] text-[#B8B8B8] border border-[#383838] text-xs font-bold transition flex items-center gap-1.5"
          >
            <Download size={14} />
            <span>Export Checklist</span>
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Total Registry Value"
          value={formatPrice(totalGoalValue)}
          change={`${activeRegistry.items.length} Curated Items`}
          icon={<ShoppingBag size={18} />}
          color="gold"
        />
        <MetricCard
          title="Gifts Fulfilled"
          value={formatPrice(totalGiftedValue)}
          change={`${Math.round((totalGiftedValue / totalGoalValue) * 100 || 0)}% Completed`}
          icon={<CheckCircle2 size={18} />}
          color="emerald"
        />
        <MetricCard
          title="Celebration Date"
          value={activeRegistry.eventDate}
          change={activeRegistry.eventType}
          icon={<Calendar size={18} />}
          color="primary"
        />
        <MetricCard
          title="Registered Guests"
          value="48 RSVPs"
          change="Contributing Patrons"
          icon={<Heart size={18} />}
          color="emerald"
        />
      </div>

      {/* Active Registry Card */}
      <div className="bg-[#242424] rounded-3xl border border-[#383838] p-6 shadow-xl space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#333333]">
          <div className="space-y-1">
            <span className="text-[10px] font-black text-[#D4AF37] uppercase tracking-wider bg-[#1C1C1C] px-2.5 py-0.5 rounded-full border border-[#C9A227]/30">
              {activeRegistry.eventType}
            </span>
            <h2 className="text-lg font-black text-[#F5F5F5]">{activeRegistry.title}</h2>
            <p className="text-xs text-[#888888]">
              Organized by <b className="text-[#B8B8B8]">{activeRegistry.organizer}</b> • Target Date: {activeRegistry.eventDate}
            </p>
          </div>

          <div className="text-right">
            <span className="text-xs text-[#888888] block">Overall Progress</span>
            <span className="text-lg font-black text-[#D4AF37]">
              {Math.round((totalGiftedValue / totalGoalValue) * 100 || 0)}% Funded
            </span>
          </div>
        </div>

        {/* Registry Items */}
        <div className="space-y-3">
          {activeRegistry.items.map((item) => (
            <div
              key={item.itemId}
              className="p-4 rounded-2xl bg-[#1C1C1C] border border-[#333333] hover:border-[#C9A227]/40 flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition text-xs shadow-sm"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <h4 className="font-bold text-sm text-[#F5F5F5]">{item.name}</h4>
                  <span
                    className={`text-[9px] font-black px-2 py-0.5 rounded-full uppercase ${
                      item.purchasedQty >= item.requestedQty
                        ? 'bg-emerald-950/80 text-emerald-400 border border-emerald-800/40'
                        : 'bg-[#242424] text-[#888888] border border-[#383838]'
                    }`}
                  >
                    {item.purchasedQty >= item.requestedQty ? 'Fully Gifted' : `${item.purchasedQty} of ${item.requestedQty} Gifted`}
                  </span>
                </div>
                <p className="text-[#888888]">Price: <b className="text-[#D4AF37]">{formatPrice(item.price)}</b> each</p>
              </div>

              <div className="flex items-center gap-3">
                {item.purchasedQty < item.requestedQty ? (
                  <button
                    onClick={() => handleContributeItem(item.itemId)}
                    className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#C9A227] to-[#D4AF37] hover:from-[#B38E1E] hover:to-[#C9A227] text-[#121212] font-black text-xs transition shadow-gold flex items-center gap-1.5"
                  >
                    <Gift size={13} />
                    <span>Gift This Item</span>
                  </button>
                ) : (
                  <span className="text-emerald-400 font-bold text-xs flex items-center gap-1">
                    <CheckCircle2 size={14} />
                    <span>Purchased</span>
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Create Registry Modal */}
      {showCreateModal && (
        <Modal
          isOpen={showCreateModal}
          onClose={() => setShowCreateModal(false)}
          title="Create New Celebratory Gift Registry"
          size="sm"
        >
          <form onSubmit={handleCreateRegistrySubmit} className="space-y-4 text-xs">
            <div>
              <label className="block text-[11px] font-bold text-[#F5F5F5] uppercase tracking-wider mb-1">
                Registry Title
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Marcus & Sophia's Housewarming Registry"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                className="w-full bg-[#1C1C1C] border border-[#383838] text-[#F5F5F5] p-2.5 rounded-xl text-xs outline-none focus:border-[#C9A227]"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-[#F5F5F5] uppercase tracking-wider mb-1">
                Occasion / Event Type
              </label>
              <select
                value={newEventType}
                onChange={(e) => setNewEventType(e.target.value)}
                className="w-full bg-[#1C1C1C] border border-[#383838] text-[#F5F5F5] p-2.5 rounded-xl text-xs outline-none"
              >
                <option value="Wedding Gala">Wedding Gala</option>
                <option value="Baby Shower">Baby Shower</option>
                <option value="New Home Housewarming">New Home Housewarming</option>
                <option value="Milestone Birthday">Milestone Birthday</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-[#F5F5F5] uppercase tracking-wider mb-1">
                Target Celebration Date
              </label>
              <input
                type="date"
                required
                value={newEventDate}
                onChange={(e) => setNewEventDate(e.target.value)}
                className="w-full bg-[#1C1C1C] border border-[#383838] text-[#F5F5F5] p-2.5 rounded-xl text-xs outline-none"
              />
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowCreateModal(false)}
                className="px-4 py-2 rounded-xl bg-[#1C1C1C] border border-[#383838] text-[#B8B8B8] font-bold text-xs"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#C9A227] to-[#D4AF37] text-[#121212] font-black text-xs transition shadow-gold"
              >
                Create Registry
              </button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
}
