import React, { useState } from 'react';
import {
  Sparkles,
  Award,
  Calendar,
  Clock,
  User,
  Coffee,
  ShoppingBag,
  CheckCircle2,
  QrCode,
  Wine,
  ShieldCheck,
  Send,
  Star,
  MapPin,
  ChevronRight
} from 'lucide-react';
import MetricCard from '../../components/charts/MetricCard';
import Modal from '../../components/common/Modal';
import { useNotification } from '../../context/NotificationContext';
import { useAuth } from '../../context/AuthContext';
import { useMallOperations } from '../../context/MallOperationsContext';

export default function VIPPersonalShopper() {
  const { showToast } = useNotification();
  const { currentUser } = useAuth();
  const { sendDepartmentNotification } = useMallOperations();

  const [activeTab, setActiveTab] = useState('stylists'); // 'stylists' | 'suites' | 'cloakroom' | 'lounge'

  // Stylist Booking State
  const [selectedStylist, setSelectedStylist] = useState(null);
  const [sessionDate, setSessionDate] = useState('2024-11-02');
  const [sessionTime, setSessionTime] = useState('02:00 PM');
  const [stylePreference, setStylePreference] = useState('Black Tie & Gala Evening');
  const [confirmedBooking, setConfirmedBooking] = useState(null);

  // Cloakroom State
  const [bagCount, setBagCount] = useState(3);
  const [activeClaimTag, setActiveClaimTag] = useState(null);

  // Lounge Refreshment State
  const [selectedBeverage, setSelectedBeverage] = useState('Veuve Clicquot Brut Champagne');

  const stylists = [
    {
      id: 'STY-01',
      name: 'Genevieve Laurent',
      specialty: 'Haute Couture & Red Carpet Eveningwear',
      experience: '12 Years (Paris / Milan Fashion Week)',
      rating: 4.9,
      reviewCount: 142,
      brandsCovered: ['Urban Fashion', 'Luxe Cosmetics', 'Italian Leather'],
      image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
      hourlyRate: 'Complimentary for VIP Members'
    },
    {
      id: 'STY-02',
      name: 'Alexander Sterling',
      specialty: 'Bespoke Tailoring & Luxury Horology',
      experience: '9 Years (Savile Row / Zurich Luxury)',
      rating: 4.95,
      reviewCount: 188,
      brandsCovered: ['Swiss Watch Vault', 'Classic Suiting', 'Silk Accessories'],
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
      hourlyRate: 'Complimentary for VIP Members'
    },
    {
      id: 'STY-03',
      name: 'Seraphina Vance',
      specialty: 'Contemporary Streetwear & Sneaker Grail Curation',
      experience: '7 Years (Tokyo / New York Style Consultant)',
      rating: 4.88,
      reviewCount: 96,
      brandsCovered: ['TechHub Wearables', 'Urban Kicks', 'Designer Denim'],
      image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80',
      hourlyRate: 'Complimentary for VIP Members'
    }
  ];

  const suites = [
    {
      id: 'SUITE-01',
      name: 'The Obsidian Salon',
      capacity: 'Up to 4 Guests',
      features: ['Private Champagne & Macaron Bar', '360° Smart Digital Mirror with Runway Lighting', 'En-Suite Lavatory & Dressing Valet'],
      status: 'Available Today'
    },
    {
      id: 'SUITE-02',
      name: 'The Champagne Penthouse Suite',
      capacity: 'Up to 8 Guests',
      features: ['Panoramic Skyline Terrace', 'Dedicated White-Glove Butler', 'Multi-Brand Wardrobe Trunk Staging'],
      status: 'Reserved until 4:00 PM'
    }
  ];

  const handleBookStylistSubmit = (e) => {
    e.preventDefault();
    if (!selectedStylist) return;

    const pass = {
      bookingId: `VIP-STY-${Math.floor(1000 + Math.random() * 9000)}`,
      stylistName: selectedStylist.name,
      stylistImage: selectedStylist.image,
      date: sessionDate,
      time: sessionTime,
      styleFocus: stylePreference,
      clientName: currentUser?.name || 'Samantha Reed',
      location: 'VIP Lounge Level 2 Private Suites'
    };

    setConfirmedBooking(pass);
    setSelectedStylist(null);

    // Alert Store Sales and Support Staff
    sendDepartmentNotification({
      targetRole: 'store_sales',
      title: `VIP Personal Stylist Session: ${selectedStylist.name}`,
      message: `${pass.clientName} booked personal styling consultation for ${pass.date} at ${pass.time} (${pass.styleFocus}).`,
      module: 'VIP Lounge',
      customerName: pass.clientName,
      referenceId: pass.bookingId,
      priority: 'High',
      link: '/staff/store',
      type: 'reservation'
    });

    showToast(
      `Private styling appointment confirmed with ${pass.stylistName}! Concierge alerted.`,
      'success',
      'Styling Reserved'
    );
  };

  const handleCheckInBags = (e) => {
    e.preventDefault();
    const tag = {
      claimTagId: `BAG-CHK-${Math.floor(10000 + Math.random() * 90000)}`,
      bagCount,
      checkInTime: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      lockerBay: `Cloakroom Bay C-${Math.floor(10 + Math.random() * 89)}`,
      clientName: currentUser?.name || 'Samantha Reed'
    };

    setActiveClaimTag(tag);

    sendDepartmentNotification({
      targetRole: 'support_staff',
      title: `Cloakroom Luggage Check-In: ${bagCount} Bags`,
      message: `${tag.clientName} checked in ${bagCount} shopping bags into ${tag.lockerBay}. Digital claim tag generated.`,
      module: 'Customer Care',
      customerName: tag.clientName,
      referenceId: tag.claimTagId,
      priority: 'Medium',
      link: '/staff/support',
      type: 'service'
    });

    showToast(`Checked in ${bagCount} shopping bags to secure VIP cloakroom!`, 'success', 'Bags Checked In');
  };

  const handleOrderLoungeBeverage = () => {
    sendDepartmentNotification({
      targetRole: 'foodcourt_staff',
      title: `VIP Lounge Refreshment Order: ${selectedBeverage}`,
      message: `Butler delivery requested to Level 2 VIP Executive Lounge for ${currentUser?.name || 'Samantha Reed'}.`,
      module: 'VIP Lounge',
      customerName: currentUser?.name || 'Samantha Reed',
      referenceId: `BEV-${Math.floor(100 + Math.random() * 900)}`,
      priority: 'High',
      link: '/staff/foodcourt',
      type: 'order'
    });

    showToast(`Butler alerted for ${selectedBeverage} delivery to VIP Lounge!`, 'success', 'Refreshment Ordered');
  };

  return (
    <div className="space-y-7 bg-[#171717] text-[#F5F5F5]">
      {/* Top Banner */}
      <div className="rounded-2xl bg-[#242424] border border-[#383838] p-5 sm:p-6 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-xl bg-[#1C1C1C] border border-[#C9A227]/40 text-[#D4AF37]">
              <Sparkles size={20} />
            </span>
            <span className="text-[10px] font-black uppercase tracking-wider text-[#D4AF37] bg-[#1C1C1C] px-2.5 py-0.5 rounded-full border border-[#C9A227]/30">
              VIP Club Noir Experience
            </span>
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-[#F5F5F5]">
            Personal Shopper, Luxury Fitting Suites & Concierge Cloakroom
          </h1>
          <p className="text-xs text-[#888888] max-w-xl">
            Complimentary one-on-one styling with Paris & Milan runway consultants, private Champagne fitting salons, and white-glove hands-free bag cloakroom services.
          </p>
        </div>

        <div className="flex items-center gap-2 bg-[#1C1C1C] p-1 rounded-2xl border border-[#383838]">
          {[
            { id: 'stylists', label: 'Stylists' },
            { id: 'suites', label: 'Fitting Suites' },
            { id: 'cloakroom', label: 'Bag Cloakroom' },
            { id: 'lounge', label: 'VIP Lounge' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
                activeTab === tab.id
                  ? 'bg-gradient-to-r from-[#C9A227] to-[#D4AF37] text-[#121212] font-black shadow-gold'
                  : 'text-[#888888] hover:text-[#F5F5F5]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Confirmed Stylist Pass Banner */}
      {confirmedBooking && (
        <div className="bg-gradient-to-r from-emerald-950/80 via-[#242424] to-emerald-950/80 border border-emerald-700/60 rounded-2xl p-5 text-[#F5F5F5] shadow-xl flex flex-col sm:flex-row items-center justify-between gap-5">
          <div className="flex items-center gap-4">
            <img
              src={confirmedBooking.stylistImage}
              alt={confirmedBooking.stylistName}
              className="w-14 h-14 rounded-2xl object-cover border border-emerald-500/50 shrink-0"
            />
            <div className="space-y-0.5">
              <div className="flex items-center gap-2">
                <CheckCircle2 size={16} className="text-emerald-400" />
                <h3 className="font-extrabold text-sm">Personal Styling Appointment Confirmed</h3>
              </div>
              <p className="text-xs text-[#B8B8B8]">
                Stylist: <b className="text-[#F5F5F5]">{confirmedBooking.stylistName}</b> on <b>{confirmedBooking.date} ({confirmedBooking.time})</b>
              </p>
              <p className="text-[11px] text-emerald-300">
                Focus: {confirmedBooking.styleFocus} • {confirmedBooking.location}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 bg-[#1C1C1C] border border-[#383838] p-3 rounded-xl shrink-0">
            <QrCode size={36} className="text-emerald-400" />
            <div className="text-xs">
              <span className="text-[10px] text-[#888888] uppercase block">VIP Access Pass</span>
              <span className="font-black text-emerald-300">{confirmedBooking.bookingId}</span>
            </div>
          </div>
        </div>
      )}

      {/* Confirmed Bag Cloakroom Tag Banner */}
      {activeClaimTag && (
        <div className="bg-gradient-to-r from-cyan-950/80 via-[#242424] to-cyan-950/80 border border-cyan-700/60 rounded-2xl p-5 text-[#F5F5F5] shadow-xl flex flex-col sm:flex-row items-center justify-between gap-5">
          <div className="space-y-0.5">
            <div className="flex items-center gap-2">
              <CheckCircle2 size={16} className="text-cyan-400" />
              <h3 className="font-extrabold text-sm">Hands-Free Shopping Bags Checked In</h3>
            </div>
            <p className="text-xs text-[#B8B8B8]">
              <b>{activeClaimTag.bagCount} Bags</b> checked into <b>{activeClaimTag.lockerBay}</b> at {activeClaimTag.checkInTime}.
            </p>
            <p className="text-[11px] text-cyan-300">
              Present digital QR barcode at Central Concierge for instant retrieval.
            </p>
          </div>

          <div className="flex items-center gap-3 bg-[#1C1C1C] border border-[#383838] p-3 rounded-xl shrink-0">
            <QrCode size={36} className="text-cyan-400" />
            <div className="text-xs">
              <span className="text-[10px] text-[#888888] uppercase block">Claim Tag</span>
              <span className="font-black text-cyan-300">{activeClaimTag.claimTagId}</span>
            </div>
          </div>
        </div>
      )}

      {/* Tab 1: Stylists */}
      {activeTab === 'stylists' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {stylists.map((s) => (
            <div
              key={s.id}
              className="rounded-2xl bg-[#242424] border border-[#383838] hover:border-[#C9A227]/40 overflow-hidden shadow-sm flex flex-col justify-between transition"
            >
              <div className="relative h-52 overflow-hidden bg-[#1C1C1C]">
                <img src={s.image} alt={s.name} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1C1C1C] via-[#1C1C1C]/30 to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs">
                  <span className="bg-[#1C1C1C]/90 backdrop-blur-md text-[#D4AF37] font-bold px-2 py-0.5 rounded-lg flex items-center gap-1">
                    <Star size={12} className="fill-[#D4AF37]" />
                    <span>{s.rating}</span>
                  </span>
                  <span className="bg-[#1C1C1C]/90 backdrop-blur-md text-[#F5F5F5] font-semibold px-2 py-0.5 rounded-lg text-[11px]">
                    {s.experience}
                  </span>
                </div>
              </div>

              <div className="p-4 space-y-3">
                <div>
                  <h3 className="font-bold text-sm text-[#F5F5F5]">{s.name}</h3>
                  <p className="text-xs text-[#D4AF37] mt-0.5">{s.specialty}</p>
                </div>

                <div className="space-y-1">
                  <span className="text-[10px] text-[#888888] uppercase font-bold block">Brand Portfolios:</span>
                  <div className="flex flex-wrap gap-1">
                    {s.brandsCovered.map((b, idx) => (
                      <span key={idx} className="text-[10px] bg-[#1C1C1C] border border-[#333333] text-[#B8B8B8] px-2 py-0.5 rounded-md">
                        {b}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-2 border-t border-[#2B2B2B] flex items-center justify-between text-xs">
                  <span className="text-[11px] text-emerald-400 font-semibold">{s.hourlyRate}</span>
                  <button
                    onClick={() => setSelectedStylist(s)}
                    className="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-[#C9A227] to-[#D4AF37] text-[#121212] font-black text-xs transition shadow-gold"
                  >
                    Book Session
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Tab 2: Fitting Suites */}
      {activeTab === 'suites' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {suites.map((st) => (
            <div
              key={st.id}
              className="p-5 rounded-2xl bg-[#242424] border border-[#383838] space-y-4 flex flex-col justify-between shadow-sm"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-base text-[#F5F5F5]">{st.name}</h3>
                  <span className="text-[10px] font-black bg-[#1C1C1C] text-[#D4AF37] border border-[#C9A227]/40 px-2 py-0.5 rounded-full">
                    {st.status}
                  </span>
                </div>
                <p className="text-xs text-[#888888]">Capacity: <b className="text-[#F5F5F5]">{st.capacity}</b></p>

                <div className="space-y-1.5 pt-2">
                  <span className="text-[10px] uppercase font-bold text-[#D4AF37] block">Suite Amenities</span>
                  {st.features.map((f, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs text-[#B8B8B8]">
                      <CheckCircle2 size={13} className="text-emerald-400 shrink-0" />
                      <span>{f}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button
                onClick={() => {
                  showToast(`Reserved ${st.name} for 2 hours! Suite keycard available at Level 2 Lounge.`, 'success', 'Suite Reserved');
                }}
                className="w-full py-2.5 rounded-xl bg-gradient-to-r from-[#C9A227] to-[#D4AF37] text-[#121212] font-black text-xs transition shadow-gold"
              >
                Reserve Private Suite
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Tab 3: Bag Cloakroom */}
      {activeTab === 'cloakroom' && (
        <div className="bg-[#242424] rounded-2xl border border-[#383838] p-6 max-w-xl mx-auto space-y-5 shadow-sm">
          <div className="text-center space-y-1">
            <div className="w-12 h-12 rounded-2xl bg-[#1C1C1C] border border-[#C9A227]/40 text-[#D4AF37] mx-auto flex items-center justify-center">
              <ShoppingBag size={22} />
            </div>
            <h3 className="font-extrabold text-base text-[#F5F5F5]">VIP Hands-Free Bag Cloakroom</h3>
            <p className="text-xs text-[#888888]">Drop your shopping bags at any participating boutique or central concierge</p>
          </div>

          <form onSubmit={handleCheckInBags} className="space-y-4 text-xs">
            <div>
              <label className="block text-[11px] font-bold text-[#F5F5F5] uppercase tracking-wider mb-1">
                Number of Shopping Bags to Check In
              </label>
              <select
                value={bagCount}
                onChange={(e) => setBagCount(Number(e.target.value))}
                className="w-full bg-[#1C1C1C] border border-[#383838] text-[#F5F5F5] p-2.5 rounded-xl text-xs outline-none"
              >
                <option value={1}>1 Bag</option>
                <option value={2}>2 Bags</option>
                <option value={3}>3 Bags (Standard)</option>
                <option value={5}>5 Bags (Full Wardrobe)</option>
                <option value={8}>8+ Bags (Luxury Shopping Spree)</option>
              </select>
            </div>

            <div className="p-3.5 rounded-xl bg-[#1C1C1C] border border-[#383838] space-y-1 text-xs text-[#888888]">
              <div className="flex items-center gap-2 text-emerald-400 font-bold">
                <ShieldCheck size={14} />
                <span>Security & Temperature Controlled</span>
              </div>
              <p className="text-[11px]">Bags are stored in climate-controlled lockers monitored by 4K CCTV cameras.</p>
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-gradient-to-r from-[#C9A227] to-[#D4AF37] text-[#121212] font-black text-xs transition shadow-gold"
            >
              Generate Digital Claim Barcode
            </button>
          </form>
        </div>
      )}

      {/* Tab 4: VIP Lounge Refreshments */}
      {activeTab === 'lounge' && (
        <div className="bg-[#242424] rounded-2xl border border-[#383838] p-6 max-w-xl mx-auto space-y-5 shadow-sm">
          <div className="text-center space-y-1">
            <div className="w-12 h-12 rounded-2xl bg-[#1C1C1C] border border-[#C9A227]/40 text-[#D4AF37] mx-auto flex items-center justify-center">
              <Wine size={22} />
            </div>
            <h3 className="font-extrabold text-base text-[#F5F5F5]">Level 2 Executive Lounge Bar</h3>
            <p className="text-xs text-[#888888]">Complimentary artisanal beverages delivered to your seat by white-glove butlers</p>
          </div>

          <div className="space-y-4 text-xs">
            <div>
              <label className="block text-[11px] font-bold text-[#F5F5F5] uppercase tracking-wider mb-1">
                Select Beverage / Refreshment
              </label>
              <select
                value={selectedBeverage}
                onChange={(e) => setSelectedBeverage(e.target.value)}
                className="w-full bg-[#1C1C1C] border border-[#383838] text-[#F5F5F5] p-2.5 rounded-xl text-xs outline-none"
              >
                <option value="Veuve Clicquot Brut Champagne">Veuve Clicquot Brut Champagne (Chilled Flute)</option>
                <option value="Single-Origin Ethiopian Pour-Over Coffee">Single-Origin Ethiopian Pour-Over Coffee</option>
                <option value="Sparkling San Pellegrino with Citrus Twist">Sparkling San Pellegrino with Citrus Twist</option>
                <option value="Organic Jasmine Dragon Pearl Green Tea">Organic Jasmine Dragon Pearl Green Tea</option>
                <option value="Artisanal French Macaron Trio">Artisanal French Macaron Trio (Pistachio, Vanilla, Raspberry)</option>
              </select>
            </div>

            <button
              onClick={handleOrderLoungeBeverage}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-[#C9A227] to-[#D4AF37] text-[#121212] font-black text-xs transition shadow-gold"
            >
              Request Butler Delivery to Table
            </button>
          </div>
        </div>
      )}

      {/* Book Stylist Modal */}
      {selectedStylist && (
        <Modal
          isOpen={!!selectedStylist}
          onClose={() => setSelectedStylist(null)}
          title={`Book Styling Session — ${selectedStylist.name}`}
          size="sm"
        >
          <form onSubmit={handleBookStylistSubmit} className="space-y-4 text-xs">
            <div className="flex items-center gap-3 p-3 rounded-xl bg-[#1C1C1C] border border-[#383838]">
              <img src={selectedStylist.image} alt={selectedStylist.name} className="w-12 h-12 rounded-xl object-cover" />
              <div>
                <h4 className="font-bold text-[#F5F5F5]">{selectedStylist.name}</h4>
                <p className="text-[11px] text-[#D4AF37]">{selectedStylist.specialty}</p>
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-[#F5F5F5] uppercase tracking-wider mb-1">
                Session Date
              </label>
              <input
                type="date"
                required
                value={sessionDate}
                onChange={(e) => setSessionDate(e.target.value)}
                className="w-full bg-[#1C1C1C] border border-[#383838] text-[#F5F5F5] p-2.5 rounded-xl text-xs outline-none"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-[#F5F5F5] uppercase tracking-wider mb-1">
                Session Time Slot
              </label>
              <select
                value={sessionTime}
                onChange={(e) => setSessionTime(e.target.value)}
                className="w-full bg-[#1C1C1C] border border-[#383838] text-[#F5F5F5] p-2.5 rounded-xl text-xs outline-none"
              >
                <option value="11:00 AM">11:00 AM - 12:30 PM</option>
                <option value="02:00 PM">02:00 PM - 03:30 PM (Recommended)</option>
                <option value="04:30 PM">04:30 PM - 06:00 PM</option>
                <option value="07:00 PM">07:00 PM - 08:30 PM</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-[#F5F5F5] uppercase tracking-wider mb-1">
                Wardrobe Focus / Styling Theme
              </label>
              <select
                value={stylePreference}
                onChange={(e) => setStylePreference(e.target.value)}
                className="w-full bg-[#1C1C1C] border border-[#383838] text-[#F5F5F5] p-2.5 rounded-xl text-xs outline-none"
              >
                <option value="Black Tie & Gala Evening">Black Tie & Gala Eveningwear</option>
                <option value="Executive Business Casual">Executive Business C-Suite Casual</option>
                <option value="Luxury Vacation & Resort Wear">Luxury Vacation & Resort Wear</option>
                <option value="Fine Watch & Jewelry Pairing">Fine Watch & Jewelry Pairing</option>
              </select>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setSelectedStylist(null)}
                className="px-4 py-2 rounded-xl bg-[#1C1C1C] border border-[#383838] text-[#B8B8B8] font-bold text-xs"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#C9A227] to-[#D4AF37] text-[#121212] font-black text-xs transition shadow-gold"
              >
                Confirm Appointment
              </button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
}
