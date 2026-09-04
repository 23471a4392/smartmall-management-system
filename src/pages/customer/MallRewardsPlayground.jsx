import React, { useState } from 'react';
import {
  Gift,
  Trophy,
  Sparkles,
  MapPin,
  Car,
  Tag,
  CheckCircle2,
  RotateCcw,
  Coins,
  QrCode,
  Award,
  ChevronRight,
  Flame,
  Zap,
  Play
} from 'lucide-react';
import MetricCard from '../../components/charts/MetricCard';
import Modal from '../../components/common/Modal';
import { useNotification } from '../../context/NotificationContext';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';

export default function MallRewardsPlayground() {
  const { showToast } = useNotification();
  const { currentUser } = useAuth();
  const { formatPrice } = useTheme();

  const [loyaltyPoints, setLoyaltyPoints] = useState(3840);
  const [spinning, setSpinning] = useState(false);
  const [wheelResult, setWheelResult] = useState(null);
  const [hasSpunToday, setHasSpunToday] = useState(false);

  const [beacons, setBeacons] = useState([
    { id: 'bcn-01', location: 'Grand Central Atrium Beacon', points: 150, checkedIn: false },
    { id: 'bcn-02', location: 'Level 3 Food Court Terrace Beacon', points: 200, checkedIn: false },
    { id: 'bcn-03', location: 'CineMax IMAX Multiplex Concourse', points: 250, checkedIn: false },
    { id: 'bcn-04', location: 'Basement 1 EV Charging Hub', points: 100, checkedIn: false }
  ]);

  const [vouchers, setVouchers] = useState([
    { id: 'vch-10', title: '$10 Boutique Shopping Voucher', costPoints: 1000, value: 10, code: 'SMART-10-LUXE' },
    { id: 'vch-25', title: '$25 Multi-Store Mall Gift Pass', costPoints: 2200, value: 25, code: 'SMART-25-GOLD' },
    { id: 'vch-50', title: '$50 Fine Dining & Retail Voucher', costPoints: 4000, value: 50, code: 'SMART-50-NOIR' },
    { id: 'vch-prk', title: '3 Hours Complimentary Valet Parking', costPoints: 800, value: 15, code: 'PRK-3HR-FREE' }
  ]);

  const [redeemedVoucher, setRedeemedVoucher] = useState(null);

  const wheelPrizes = [
    { label: '250 Bonus Points', type: 'points', value: 250 },
    { label: '$10 Dining Coupon', type: 'voucher', value: 'DINE-10' },
    { label: '500 Jackpot Points', type: 'points', value: 500 },
    { label: 'Free Parking Pass (2h)', type: 'parking', value: 'PARK-2H' },
    { label: '100 Reward Points', type: 'points', value: 100 },
    { label: '2x Points Multiplier Today', type: 'perk', value: '2X-BOOST' }
  ];

  const handleSpinWheel = () => {
    if (spinning || hasSpunToday) return;

    setSpinning(true);
    setWheelResult(null);

    setTimeout(() => {
      const prize = wheelPrizes[Math.floor(Math.random() * wheelPrizes.length)];
      setWheelResult(prize);
      setSpinning(false);
      setHasSpunToday(true);

      if (prize.type === 'points') {
        setLoyaltyPoints((prev) => prev + prize.value);
        showToast(`Congratulations! You won ${prize.value} Loyalty Points!`, 'success', 'Daily Prize Won');
      } else {
        showToast(`You won: ${prize.label}! Voucher credited to your wallet.`, 'success', 'Daily Prize Won');
      }
    }, 2400);
  };

  const handleBeaconCheckIn = (beaconId) => {
    const beacon = beacons.find((b) => b.id === beaconId);
    if (!beacon || beacon.checkedIn) return;

    setBeacons((prev) =>
      prev.map((b) => (b.id === beaconId ? { ...b, checkedIn: true } : b))
    );
    setLoyaltyPoints((prev) => prev + beacon.points);
    showToast(
      `Checked in at ${beacon.location}! +${beacon.points} points awarded.`,
      'success',
      'Geo-Beacon Checked In'
    );
  };

  const handleRedeemVoucher = (voucher) => {
    if (loyaltyPoints < voucher.costPoints) {
      showToast(
        `Insufficient points! You need ${voucher.costPoints} points (Current: ${loyaltyPoints}).`,
        'error',
        'Redemption Failed'
      );
      return;
    }

    setLoyaltyPoints((prev) => prev - voucher.costPoints);
    setRedeemedVoucher(voucher);
    showToast(
      `Redeemed "${voucher.title}" for ${voucher.costPoints} points!`,
      'success',
      'Voucher Generated'
    );
  };

  return (
    <div className="space-y-7 bg-[#171717] text-[#F5F5F5]">
      {/* Top Banner */}
      <div className="rounded-2xl bg-[#242424] border border-[#383838] p-5 sm:p-6 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-xl bg-[#1C1C1C] border border-[#C9A227]/40 text-[#D4AF37]">
              <Trophy size={20} />
            </span>
            <span className="text-[10px] font-black uppercase tracking-wider text-[#D4AF37] bg-[#1C1C1C] px-2.5 py-0.5 rounded-full border border-[#C9A227]/30">
              Diamond Noir Tier Member
            </span>
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-[#F5F5F5]">
            Mall Rewards, Lucky Prize Wheel & Geo-Beacons
          </h1>
          <p className="text-xs text-[#888888] max-w-xl">
            Spin the daily rewards wheel, check in at mall architectural landmarks via BLE micro-beacons, and redeem points for cash shopping vouchers and free valet parking.
          </p>
        </div>

        <div className="flex items-center gap-3 bg-[#1C1C1C] border border-[#C9A227]/40 p-4 rounded-2xl shrink-0 shadow-gold">
          <Coins size={28} className="text-[#D4AF37]" />
          <div>
            <span className="text-[10px] text-[#888888] uppercase font-bold block">Available Balance</span>
            <span className="text-xl font-black text-[#D4AF37]">{loyaltyPoints.toLocaleString()} Pts</span>
          </div>
        </div>
      </div>

      {/* Redeemed Voucher Banner */}
      {redeemedVoucher && (
        <div className="bg-gradient-to-r from-emerald-950/80 via-[#242424] to-emerald-950/80 border border-emerald-700/60 rounded-2xl p-5 text-[#F5F5F5] shadow-xl flex flex-col sm:flex-row items-center justify-between gap-5">
          <div className="space-y-0.5">
            <div className="flex items-center gap-2">
              <CheckCircle2 size={16} className="text-emerald-400" />
              <h3 className="font-extrabold text-sm">Voucher Successfully Activated</h3>
            </div>
            <p className="text-xs text-[#B8B8B8]">
              <b>{redeemedVoucher.title}</b> is ready. Present barcode code <b className="text-emerald-300 font-mono">{redeemedVoucher.code}</b> at store checkout.
            </p>
          </div>

          <div className="flex items-center gap-3 bg-[#1C1C1C] border border-[#383838] p-3 rounded-xl shrink-0">
            <QrCode size={36} className="text-emerald-400" />
            <div className="text-xs">
              <span className="text-[10px] text-[#888888] uppercase block">Coupon Code</span>
              <span className="font-black text-emerald-300">{redeemedVoucher.code}</span>
            </div>
          </div>
        </div>
      )}

      {/* Prize Wheel & Geo-Beacons Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Lucky Prize Wheel Section */}
        <div className="bg-[#242424] rounded-2xl border border-[#383838] p-6 space-y-5 shadow-sm flex flex-col justify-between">
          <div className="space-y-1 text-center">
            <div className="w-12 h-12 rounded-2xl bg-[#1C1C1C] border border-[#C9A227]/40 text-[#D4AF37] mx-auto flex items-center justify-center">
              <Sparkles size={22} />
            </div>
            <h3 className="font-extrabold text-base text-[#F5F5F5]">Daily Fortune Prize Wheel</h3>
            <p className="text-xs text-[#888888]">1 Free spin every 24 hours for all authenticated mall shoppers</p>
          </div>

          {/* Interactive Wheel Graphic */}
          <div className="relative w-56 h-56 mx-auto rounded-full bg-[#1C1C1C] border-4 border-[#C9A227] shadow-2xl flex items-center justify-center overflow-hidden">
            <div
              className={`w-full h-full rounded-full transition-transform duration-[2400ms] ease-out flex items-center justify-center ${
                spinning ? 'rotate-[1440deg]' : ''
              }`}
            >
              <div className="grid grid-cols-2 w-full h-full text-center text-[10px] font-bold">
                <div className="bg-[#2B2B2B] p-4 flex items-center justify-center text-[#D4AF37] border-r border-b border-[#383838]">500 Pts</div>
                <div className="bg-[#1C1C1C] p-4 flex items-center justify-center text-emerald-400 border-b border-[#383838]">$10 Dine</div>
                <div className="bg-[#1C1C1C] p-4 flex items-center justify-center text-cyan-400 border-r border-[#383838]">2h Park</div>
                <div className="bg-[#2B2B2B] p-4 flex items-center justify-center text-[#F5F5F5]">2x Boost</div>
              </div>
            </div>

            {/* Center Pointer */}
            <div className="absolute w-12 h-12 rounded-full bg-gradient-to-r from-[#C9A227] to-[#D4AF37] border-2 border-black flex items-center justify-center shadow-lg pointer-events-none">
              <Coins size={18} className="text-black" />
            </div>
          </div>

          {/* Result announcement */}
          {wheelResult && (
            <div className="p-3 rounded-xl bg-[#1C1C1C] border border-[#C9A227]/40 text-center space-y-0.5 animate-slide-up">
              <span className="text-[10px] uppercase font-bold text-[#888888]">Today's Winning Result</span>
              <p className="font-black text-sm text-[#D4AF37]">{wheelResult.label}</p>
            </div>
          )}

          <button
            disabled={spinning || hasSpunToday}
            onClick={handleSpinWheel}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-[#C9A227] to-[#D4AF37] hover:from-[#B38E1E] hover:to-[#C9A227] text-[#121212] font-black text-xs transition shadow-gold flex items-center justify-center gap-1.5 disabled:opacity-50"
          >
            {spinning ? (
              <>
                <RotateCcw size={14} className="animate-spin" />
                <span>Spinning Fortune Wheel...</span>
              </>
            ) : hasSpunToday ? (
              <span>Come Back Tomorrow for Free Spin</span>
            ) : (
              <>
                <Play size={14} />
                <span>Spin Daily Fortune Wheel (FREE)</span>
              </>
            )}
          </button>
        </div>

        {/* Geo-Fenced BLE Micro-Beacons Check-in */}
        <div className="bg-[#242424] rounded-2xl border border-[#383838] p-6 space-y-4 shadow-sm flex flex-col justify-between">
          <div className="space-y-1">
            <h3 className="font-extrabold text-base text-[#F5F5F5] flex items-center gap-2">
              <MapPin size={18} className="text-[#D4AF37]" />
              <span>Geo-Fenced Architectural Beacon Check-Ins</span>
            </h3>
            <p className="text-xs text-[#888888]">Check in while walking past mall landmarks to harvest daily exploration rewards</p>
          </div>

          <div className="space-y-3">
            {beacons.map((b) => (
              <div
                key={b.id}
                className="p-3.5 rounded-xl bg-[#1C1C1C] border border-[#333333] flex items-center justify-between gap-3 text-xs"
              >
                <div className="space-y-0.5">
                  <span className="font-bold text-[#F5F5F5] block">{b.location}</span>
                  <span className="text-[11px] text-[#D4AF37] font-semibold">+{b.points} Loyalty Points</span>
                </div>

                {b.checkedIn ? (
                  <span className="px-3 py-1.5 rounded-xl bg-emerald-950/80 text-emerald-400 border border-emerald-800/40 text-[11px] font-bold flex items-center gap-1">
                    <CheckCircle2 size={12} />
                    <span>Claimed Today</span>
                  </span>
                ) : (
                  <button
                    onClick={() => handleBeaconCheckIn(b.id)}
                    className="px-3.5 py-1.5 rounded-xl bg-[#242424] hover:bg-[#2B2B2B] text-[#D4AF37] border border-[#C9A227]/40 font-bold transition text-xs flex items-center gap-1"
                  >
                    <MapPin size={12} />
                    <span>Check In</span>
                  </button>
                )}
              </div>
            ))}
          </div>

          <div className="p-3 rounded-xl bg-[#1C1C1C] border border-[#383838] text-[11px] text-[#888888]">
            Bluetooth 5.0 Beacon Range: <b>35 Meters</b> • Turnstiles & concourses equipped with optical presence sensors.
          </div>
        </div>
      </div>

      {/* Rewards Store / Voucher Catalog */}
      <div className="bg-[#242424] rounded-2xl border border-[#383838] p-5 sm:p-6 space-y-4 shadow-sm">
        <div className="flex items-center justify-between pb-3 border-b border-[#333333]">
          <div>
            <h3 className="font-extrabold text-sm text-[#F5F5F5] flex items-center gap-2">
              <Gift size={16} className="text-[#D4AF37]" />
              <span>Points-to-Cash Voucher Redemption Catalog</span>
            </h3>
            <p className="text-[11px] text-[#888888]">Convert your loyalty points into verified QR barcodes valid at all 15 tenant stores</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {vouchers.map((vch) => {
            const canAfford = loyaltyPoints >= vch.costPoints;

            return (
              <div
                key={vch.id}
                className="p-4 rounded-2xl bg-[#1C1C1C] border border-[#333333] hover:border-[#C9A227]/40 space-y-3 transition flex flex-col justify-between"
              >
                <div className="space-y-1.5">
                  <span className="text-[10px] font-black uppercase text-[#D4AF37] bg-[#242424] px-2 py-0.5 rounded border border-[#C9A227]/30">
                    {vch.costPoints} Points
                  </span>
                  <h4 className="font-bold text-xs text-[#F5F5F5]">{vch.title}</h4>
                  <p className="text-[11px] text-emerald-400 font-bold">{formatPrice(vch.value)} Value</p>
                </div>

                <button
                  disabled={!canAfford}
                  onClick={() => handleRedeemVoucher(vch)}
                  className={`w-full py-2 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1 ${
                    canAfford
                      ? 'bg-gradient-to-r from-[#C9A227] to-[#D4AF37] text-[#121212] font-black shadow-gold'
                      : 'bg-[#242424] text-[#666666] cursor-not-allowed border border-[#333333]'
                  }`}
                >
                  <Tag size={12} />
                  <span>{canAfford ? 'Redeem Voucher' : 'Need More Points'}</span>
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
