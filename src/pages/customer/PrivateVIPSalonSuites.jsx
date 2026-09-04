import React, { useState } from 'react';
import {
  Sparkles,
  Crown,
  Wine,
  ShieldCheck,
  CheckCircle2,
  Clock,
  Download,
  Calendar,
  Plus,
  ArrowRight,
  UserCheck,
  Star,
  Users
} from 'lucide-react';
import MetricCard from '../../components/charts/MetricCard';
import Modal from '../../components/common/Modal';
import { useNotification } from '../../context/NotificationContext';
import { useTheme } from '../../context/ThemeContext';
import { useAuth } from '../../context/AuthContext';

export default function PrivateVIPSalonSuites() {
  const { showToast } = useNotification();
  const { formatPrice } = useTheme();
  const { currentUser } = useAuth();

  const [suites] = useState([
    {
      id: 'SUITE-01',
      name: 'The Imperial Gold Presidential Salon',
      level: 'Level 2 Executive Mezzanine',
      capacity: 'Up to 8 Guests',
      features: ['Private Champagne Bar', 'Dedicated Fitting Runway', 'Jewelry Vault Staging', 'Discrete Limousine Egress'],
      pricing: 1500,
      status: 'Available for Reservation'
    },
    {
      id: 'SUITE-02',
      name: 'The Onyx Haute Couture Atelier',
      level: 'Level 2 Executive Mezzanine',
      capacity: 'Up to 4 Guests',
      features: ['Private Sommelier Tasting', 'Bespoke Tailoring Bench', 'Bang & Olufsen Acoustic Studio', 'Chauffeur Lounge'],
      pricing: 950,
      status: 'Available for Reservation'
    }
  ]);

  const [reservations, setReservations] = useState([
    {
      resId: 'VIP-RES-9901',
      suiteName: 'The Imperial Gold Presidential Salon',
      guestName: 'Lady Genevieve Sterling',
      date: '2024-10-25',
      timeSlot: '14:00 - 18:00',
      sommelierRequested: true,
      securityEscort: true,
      status: 'Confirmed'
    }
  ]);

  const [selectedSuite, setSelectedSuite] = useState(null);
  const [resDate, setResDate] = useState('2024-11-02');
  const [timeSlot, setTimeSlot] = useState('14:00 - 18:00');
  const [sommelier, setSommelier] = useState(true);
  const [security, setSecurity] = useState(true);

  const handleBookSuiteSubmit = (e) => {
    e.preventDefault();
    if (!selectedSuite) return;

    const newRes = {
      resId: `VIP-RES-${Math.floor(1000 + Math.random() * 9000)}`,
      suiteName: selectedSuite.name,
      guestName: currentUser?.name || 'Valued VIP Patron',
      date: resDate,
      timeSlot,
      sommelierRequested: sommelier,
      securityEscort: security,
      status: 'Confirmed'
    };

    setReservations([newRes, ...reservations]);
    setSelectedSuite(null);
    showToast(
      `Private suite reserved for ${newRes.date} (${timeSlot})! Concierge butler assigned.`,
      'success',
      'VIP Salon Reserved'
    );
  };

  const handleExportReservations = () => {
    const headers = 'Reservation ID,Suite,Guest,Date,Time,Sommelier,Security,Status\n';
    const rows = reservations
      .map((r) => `"${r.resId}","${r.suiteName}","${r.guestName}","${r.date}","${r.timeSlot}",${r.sommelierRequested},${r.securityEscort},"${r.status}"`)
      .join('\n');

    const blob = new Blob([headers + rows], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `smartmall_vip_salon_reservations_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    showToast('Downloaded VIP Salon reservations manifest CSV.', 'success', 'Export Complete');
  };

  return (
    <div className="space-y-7 bg-[#171717] text-[#F5F5F5]">
      {/* Top Banner */}
      <div className="rounded-2xl bg-[#242424] border border-[#383838] p-5 sm:p-6 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-xl bg-[#1C1C1C] border border-[#C9A227]/40 text-[#D4AF37]">
              <Crown size={20} />
            </span>
            <span className="text-[10px] font-black uppercase tracking-wider text-[#D4AF37] bg-[#1C1C1C] px-2.5 py-0.5 rounded-full border border-[#C9A227]/30">
              Ultra-High-Net-Worth Experience
            </span>
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-[#F5F5F5]">
            Private VIP Fitting Salons & Executive Suites
          </h1>
          <p className="text-xs text-[#888888] max-w-xl">
            Bespoke private luxury dressing salons with in-suite sommelier champagne tastings, private runway lighting, and high-jewelry vault viewings.
          </p>
        </div>

        <div className="flex items-center gap-2.5 flex-wrap">
          <button
            onClick={handleExportReservations}
            className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#C9A227] to-[#D4AF37] hover:from-[#B38E1E] hover:to-[#C9A227] text-[#121212] font-black text-xs transition shadow-gold flex items-center gap-1.5"
          >
            <Download size={14} />
            <span>Export VIP Schedule</span>
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Private Salons"
          value="2 Suites"
          change="Acoustically Isolated"
          icon={<Crown size={18} />}
          color="gold"
        />
        <MetricCard
          title="Grand Cru Sommelier"
          value="On-Call"
          change="Cellar Vintage Selection"
          icon={<Wine size={18} />}
          color="emerald"
        />
        <MetricCard
          title="Armed Escort Security"
          value="Available"
          change="High-Jewelry Staging"
          icon={<ShieldCheck size={18} />}
          color="primary"
        />
        <MetricCard
          title="VIP Patron Rating"
          value="5.0 / 5.0"
          change="Flawless Discretion"
          icon={<Star size={18} />}
          color="gold"
        />
      </div>

      {/* Suites Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {suites.map((suite) => (
          <div
            key={suite.id}
            className="p-6 rounded-3xl bg-[#242424] border border-[#383838] hover:border-[#C9A227]/50 space-y-4 transition flex flex-col justify-between shadow-xl"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-black text-xs text-[#D4AF37] bg-[#1C1C1C] px-3 py-1 rounded-xl border border-[#C9A227]/30">
                  {suite.level}
                </span>
                <span className="text-lg font-black text-[#D4AF37]">
                  {formatPrice(suite.pricing)} <span className="text-xs text-[#888888] font-normal">/ session</span>
                </span>
              </div>

              <h3 className="font-extrabold text-base text-[#F5F5F5]">{suite.name}</h3>
              <p className="text-xs text-[#888888] flex items-center gap-1">
                <Users size={12} className="text-[#D4AF37]" />
                <span>Capacity: {suite.capacity}</span>
              </p>

              <div className="space-y-1.5 pt-2 border-t border-[#333333]">
                <span className="text-[10px] font-bold text-[#888888] uppercase tracking-wider block">In-Suite Amenities</span>
                {suite.features.map((feat, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-xs text-[#B8B8B8]">
                    <CheckCircle2 size={13} className="text-emerald-400 shrink-0" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            <button
              onClick={() => setSelectedSuite(suite)}
              className="w-full py-3 rounded-2xl bg-gradient-to-r from-[#C9A227] to-[#D4AF37] hover:from-[#B38E1E] hover:to-[#C9A227] text-[#121212] font-black text-xs transition shadow-gold flex items-center justify-center gap-1.5"
            >
              <Crown size={14} />
              <span>Reserve {suite.name}</span>
            </button>
          </div>
        ))}
      </div>

      {/* Confirmed VIP Reservations */}
      <div className="bg-[#242424] rounded-2xl border border-[#383838] p-5 sm:p-6 space-y-4 shadow-sm">
        <div className="flex items-center justify-between pb-3 border-b border-[#333333]">
          <div>
            <h3 className="font-extrabold text-sm text-[#F5F5F5] flex items-center gap-2">
              <Calendar size={16} className="text-[#D4AF37]" />
              <span>Confirmed VIP Salon Bookings</span>
            </h3>
            <p className="text-[11px] text-[#888888]">Scheduled confidential sessions with private butler and concierge hospitality</p>
          </div>
        </div>

        <div className="space-y-3">
          {reservations.map((r) => (
            <div
              key={r.resId}
              className="p-4 rounded-2xl bg-[#1C1C1C] border border-[#333333] hover:border-[#C9A227]/40 space-y-2.5 transition text-xs shadow-sm"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-[#2B2B2B]">
                <div className="flex items-center gap-2">
                  <span className="font-black text-[#D4AF37]">{r.resId}</span>
                  <span className="font-bold text-[#F5F5F5]">{r.suiteName}</span>
                  <span className="text-[9px] font-black bg-emerald-950/80 text-emerald-400 border border-emerald-800/40 px-2 py-0.5 rounded-full uppercase">
                    {r.status}
                  </span>
                </div>
                <span className="text-[11px] text-[#888888]">Date: <b className="text-[#F5F5F5]">{r.date}</b> ({r.timeSlot})</span>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#888888]">
                <span>Patron: <b className="text-[#F5F5F5]">{r.guestName}</b></span>
                <span>Sommelier: <b className="text-emerald-400">{r.sommelierRequested ? 'Requested' : 'No'}</b></span>
                <span>Security Escort: <b className="text-[#D4AF37]">{r.securityEscort ? 'Assigned' : 'No'}</b></span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Reservation Modal */}
      {selectedSuite && (
        <Modal
          isOpen={!!selectedSuite}
          onClose={() => setSelectedSuite(null)}
          title={`Reserve ${selectedSuite.name}`}
          size="sm"
        >
          <form onSubmit={handleBookSuiteSubmit} className="space-y-4 text-xs">
            <div>
              <label className="block text-[11px] font-bold text-[#F5F5F5] uppercase tracking-wider mb-1">
                Reservation Date
              </label>
              <input
                type="date"
                required
                value={resDate}
                onChange={(e) => setResDate(e.target.value)}
                className="w-full bg-[#1C1C1C] border border-[#383838] text-[#F5F5F5] p-2.5 rounded-xl text-xs outline-none focus:border-[#C9A227]"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-[#F5F5F5] uppercase tracking-wider mb-1">
                Time Slot
              </label>
              <select
                value={timeSlot}
                onChange={(e) => setTimeSlot(e.target.value)}
                className="w-full bg-[#1C1C1C] border border-[#383838] text-[#F5F5F5] p-2.5 rounded-xl text-xs outline-none"
              >
                <option value="10:00 - 13:00">Morning Session (10:00 - 13:00)</option>
                <option value="14:00 - 18:00">Afternoon Session (14:00 - 18:00)</option>
                <option value="19:00 - 23:00">Evening Gala Session (19:00 - 23:00)</option>
              </select>
            </div>

            <div className="space-y-2 pt-2 border-t border-[#333333]">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={sommelier}
                  onChange={(e) => setSommelier(e.target.checked)}
                  className="accent-[#D4AF37] w-4 h-4 rounded"
                />
                <span>Include Grand Cru Sommelier & Champagne Service</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={security}
                  onChange={(e) => setSecurity(e.target.checked)}
                  className="accent-[#D4AF37] w-4 h-4 rounded"
                />
                <span>Include Discreet Security Escort for High Jewelry</span>
              </label>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setSelectedSuite(null)}
                className="px-4 py-2 rounded-xl bg-[#1C1C1C] border border-[#383838] text-[#B8B8B8] font-bold text-xs"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#C9A227] to-[#D4AF37] text-[#121212] font-black text-xs transition shadow-gold"
              >
                Confirm Suite Booking
              </button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
}
