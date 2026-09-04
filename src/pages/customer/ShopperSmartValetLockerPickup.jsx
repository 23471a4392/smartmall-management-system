import React, { useState } from 'react';
import {
  Package,
  Key,
  CheckCircle2,
  Clock,
  Download,
  Search,
  Plus,
  ArrowRight,
  ShieldCheck,
  Smartphone,
  Lock,
  Unlock,
  Thermometer,
  Snowflake,
  Flame,
  QrCode
} from 'lucide-react';
import MetricCard from '../../components/charts/MetricCard';
import Modal from '../../components/common/Modal';
import { useNotification } from '../../context/NotificationContext';
import { useAuth } from '../../context/AuthContext';

export default function ShopperSmartValetLockerPickup() {
  const { showToast } = useNotification();
  const { currentUser } = useAuth();

  const [lockers, setLockers] = useState([
    {
      id: 'LCK-01',
      unitNumber: 'Locker #101',
      type: 'Ambient (Luxury Fashion & Goods)',
      temperature: '70°F (Climate-Controlled)',
      assignedOrder: 'ORD-88912',
      customerName: 'Victoria Harrison',
      pickupPin: '4819',
      status: 'Ready for Customer Pickup',
      doorLocked: true
    },
    {
      id: 'LCK-02',
      unitNumber: 'Locker #102',
      type: 'Refrigerated (Artisanal Cheese & Wine)',
      temperature: '38°F (Chilled Reefer)',
      assignedOrder: 'ORD-44102',
      customerName: 'Marcus Vance',
      pickupPin: '9920',
      status: 'Ready for Customer Pickup',
      doorLocked: true
    },
    {
      id: 'LCK-03',
      unitNumber: 'Locker #103',
      type: 'Heated (Gourmet Trattoria Dinner)',
      temperature: '145°F (Warming Cabinet)',
      assignedOrder: 'ORD-30114',
      customerName: 'Sophia Lin',
      pickupPin: '1105',
      status: 'Ready for Customer Pickup',
      doorLocked: true
    },
    {
      id: 'LCK-04',
      unitNumber: 'Locker #104',
      type: 'Ambient (Watches & Electronics)',
      temperature: '70°F (Climate-Controlled)',
      assignedOrder: null,
      customerName: null,
      pickupPin: null,
      status: 'Available / Empty',
      doorLocked: true
    }
  ]);

  const [inputPin, setInputPin] = useState('');
  const [activePickupLocker, setActivePickupLocker] = useState(null);

  const handleUnlockWithPin = (e) => {
    e.preventDefault();
    const found = lockers.find((l) => l.pickupPin === inputPin.trim() && l.status.includes('Ready'));

    if (found) {
      setLockers((prev) =>
        prev.map((l) =>
          l.id === found.id
            ? { ...l, doorLocked: false, status: 'Door Open / Package Retrieved' }
            : l
        )
      );
      setActivePickupLocker(found);
      setInputPin('');
      showToast(
        `PIN Verified! ${found.unitNumber} (${found.type}) has unlocked. Please collect your parcel.`,
        'success',
        'Locker Unlocked'
      );
    } else {
      showToast('Invalid 4-digit locker pickup PIN. Please verify your order confirmation SMS/email.', 'error', 'Invalid PIN');
    }
  };

  const handleCloseLockerDoor = (lockerId) => {
    setLockers((prev) =>
      prev.map((l) =>
        l.id === lockerId
          ? {
              ...l,
              doorLocked: true,
              assignedOrder: null,
              customerName: null,
              pickupPin: null,
              status: 'Available / Empty'
            }
          : l
      )
    );
    setActivePickupLocker(null);
    showToast('Locker door closed and sanitized for next customer!', 'info', 'Locker Reset');
  };

  return (
    <div className="space-y-7 bg-[#171717] text-[#F5F5F5]">
      {/* Top Banner */}
      <div className="rounded-2xl bg-[#242424] border border-[#383838] p-5 sm:p-6 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-xl bg-[#1C1C1C] border border-[#C9A227]/40 text-[#D4AF37]">
              <Package size={20} />
            </span>
            <span className="text-[10px] font-black uppercase tracking-wider text-[#D4AF37] bg-[#1C1C1C] px-2.5 py-0.5 rounded-full border border-[#C9A227]/30">
              Autonomous Click & Collect
            </span>
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-[#F5F5F5]">
            Smart Thermal Pickup Lockers (Ambient, Chilled & Heated)
          </h1>
          <p className="text-xs text-[#888888] max-w-xl">
            24/7 contactless parcel pickup with automated temperature zones for chilled groceries, hot dinners, and luxury designer garments.
          </p>
        </div>
      </div>

      {/* Quick PIN Entry Terminal */}
      <div className="bg-[#242424] rounded-3xl border border-[#383838] p-6 max-w-xl mx-auto space-y-4 shadow-xl text-center">
        <div className="w-12 h-12 rounded-2xl bg-[#1C1C1C] border border-[#C9A227]/40 text-[#D4AF37] mx-auto flex items-center justify-center">
          <Key size={22} />
        </div>
        <div>
          <h3 className="font-extrabold text-base text-[#F5F5F5]">Enter 4-Digit Pickup PIN</h3>
          <p className="text-xs text-[#888888]">Enter the PIN sent to your phone to release your locker compartment latch</p>
        </div>

        <form onSubmit={handleUnlockWithPin} className="space-y-3">
          <input
            type="text"
            maxLength={4}
            required
            placeholder="••••"
            value={inputPin}
            onChange={(e) => setInputPin(e.target.value)}
            className="w-48 mx-auto text-center text-2xl font-mono tracking-widest bg-[#1C1C1C] border border-[#383838] text-[#D4AF37] p-3 rounded-2xl outline-none focus:border-[#C9A227]"
          />

          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-gradient-to-r from-[#C9A227] to-[#D4AF37] hover:from-[#B38E1E] hover:to-[#C9A227] text-[#121212] font-black text-xs transition shadow-gold flex items-center justify-center gap-1.5"
          >
            <Unlock size={14} />
            <span>Verify PIN & Release Locker Latch</span>
          </button>
        </form>

        <p className="text-[10px] text-[#666666]">
          Tip for simulation: Use PIN <b>4819</b> (Ambient), <b>9920</b> (Refrigerated), or <b>1105</b> (Heated).
        </p>
      </div>

      {/* Locker Compartments Visual Matrix */}
      <div className="bg-[#242424] rounded-2xl border border-[#383838] p-5 sm:p-6 space-y-4 shadow-sm">
        <div className="flex items-center justify-between pb-3 border-b border-[#333333]">
          <div>
            <h3 className="font-extrabold text-sm text-[#F5F5F5] flex items-center gap-2">
              <Package size={16} className="text-[#D4AF37]" />
              <span>SmartLocker Wall Compartments Telemetry</span>
            </h3>
            <p className="text-[11px] text-[#888888]">Electromagnetic solenoid latch locks with internal thermistor sensors</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {lockers.map((lck) => (
            <div
              key={lck.id}
              className={`p-4 rounded-2xl border space-y-3 transition flex flex-col justify-between ${
                !lck.doorLocked
                  ? 'bg-emerald-950/40 border-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.3)]'
                  : 'bg-[#1C1C1C] border-[#333333]'
              }`}
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-mono font-black text-xs text-[#D4AF37]">{lck.unitNumber}</span>
                  <div className="flex items-center gap-1">
                    {lck.doorLocked ? <Lock size={12} className="text-[#888888]" /> : <Unlock size={12} className="text-emerald-400 animate-bounce" />}
                    <span className="text-[9px] font-black uppercase text-[#888888]">{lck.doorLocked ? 'Locked' : 'Open'}</span>
                  </div>
                </div>

                <div className="space-y-0.5">
                  <h4 className="font-bold text-xs text-[#F5F5F5]">{lck.type}</h4>
                  <p className="text-[10px] text-cyan-400 flex items-center gap-1">
                    <Thermometer size={10} />
                    <span>{lck.temperature}</span>
                  </p>
                </div>

                {lck.assignedOrder && (
                  <div className="p-2.5 rounded-xl bg-[#242424] border border-[#383838] text-[10px] space-y-0.5">
                    <div>Order: <b className="text-[#D4AF37] font-mono">{lck.assignedOrder}</b></div>
                    <div>Patron: <b className="text-[#F5F5F5]">{lck.customerName}</b></div>
                    <div>Unlock PIN: <b className="text-emerald-400 font-mono">{lck.pickupPin}</b></div>
                  </div>
                )}
              </div>

              {!lck.doorLocked && (
                <button
                  onClick={() => handleCloseLockerDoor(lck.id)}
                  className="w-full py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs transition flex items-center justify-center gap-1"
                >
                  <CheckCircle2 size={12} />
                  <span>Parcel Collected (Close Door)</span>
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
