import React, { useState } from 'react';
import {
  Package,
  Bot,
  Truck,
  MapPin,
  Clock,
  CheckCircle2,
  QrCode,
  Key,
  ShieldCheck,
  Send,
  Sparkles,
  ArrowRight,
  AlertCircle
} from 'lucide-react';
import MetricCard from '../../components/charts/MetricCard';
import Modal from '../../components/common/Modal';
import { useNotification } from '../../context/NotificationContext';
import { useAuth } from '../../context/AuthContext';
import { useMallOperations } from '../../context/MallOperationsContext';

export default function ClickAndCollectHub() {
  const { showToast } = useNotification();
  const { currentUser } = useAuth();
  const { sendDepartmentNotification } = useMallOperations();

  const [activeTab, setActiveTab] = useState('lockers'); // 'lockers' | 'robots' | 'curbside'

  // Locker State
  const [selectedLocker, setSelectedLocker] = useState(null);
  const [lockerPin, setLockerPin] = useState('8419');
  const [unlockedLockerId, setUnlockedLockerId] = useState(null);

  // Robot Delivery State
  const [robotTableNumber, setRobotTableNumber] = useState('Table 14 (Food Court Level 3)');
  const [activeRobotMission, setActiveRobotMission] = useState(null);

  // Curbside Trunk Loading State
  const [curbsidePlate, setCurbsidePlate] = useState('CA-9821');
  const [curbsideBay, setCurbsideBay] = useState('Basement 1 Curbside Bay 02');
  const [curbsideConfirmed, setCurbsideConfirmed] = useState(false);

  const readyPackages = [
    {
      id: 'PKG-STORE-104',
      orderNumber: 'ORD-9841',
      storeName: 'Urban Fashion Co.',
      itemSummary: 'Cashmere Overcoat & Italian Silk Scarf',
      lockerId: 'LKR-G04',
      lockerLocation: 'Ground Floor Atrium West Locker Bay',
      pickupDeadline: 'Today, 10:00 PM',
      status: 'Ready in Locker'
    },
    {
      id: 'PKG-STORE-108',
      orderNumber: 'ORD-9842',
      storeName: 'TechHub Electronics',
      itemSummary: 'Noise Cancelling Wireless Earbuds',
      lockerId: 'LKR-G05',
      lockerLocation: 'Ground Floor Atrium West Locker Bay',
      pickupDeadline: 'Today, 10:00 PM',
      status: 'Ready in Locker'
    }
  ];

  const robots = [
    {
      id: 'ROBOT-01',
      name: 'MallBot Alpha',
      model: 'Pudu Autonomous Delivery Rover',
      batteryPct: 88,
      payloadCapacityKg: 40,
      currentLocation: 'Ground Floor Central Locker Dispatch',
      status: 'Ready for Dispatch'
    },
    {
      id: 'ROBOT-02',
      name: 'MallBot Bravo',
      model: 'Pudu Autonomous Delivery Rover',
      batteryPct: 94,
      payloadCapacityKg: 40,
      currentLocation: 'Level 3 Food Court Elevator Vestibule',
      status: 'Ready for Dispatch'
    }
  ];

  const handleUnlockLocker = (lockerId) => {
    setUnlockedLockerId(lockerId);
    showToast(`SmartLocker ${lockerId} unlocked! Optical door sensor opened. Please collect your bags.`, 'success', 'Locker Opened');
  };

  const handleDispatchRobotSubmit = (e) => {
    e.preventDefault();

    const mission = {
      missionId: `BOT-MSN-${Math.floor(1000 + Math.random() * 9000)}`,
      robotName: 'MallBot Alpha',
      destination: robotTableNumber,
      clientName: currentUser?.name || 'Samantha Reed',
      estimatedArrival: '6 Minutes',
      trackingCode: 'ROBOT-7712'
    };

    setActiveRobotMission(mission);

    // Notify logistics and support staff
    sendDepartmentNotification({
      targetRole: 'support_staff',
      title: `Autonomous Delivery Dispatched: ${mission.robotName}`,
      message: `Navigating to ${mission.destination} with consolidated multi-store packages for ${mission.clientName}.`,
      module: 'Smart Lockers',
      customerName: mission.clientName,
      referenceId: mission.missionId,
      priority: 'High',
      link: '/staff/support',
      type: 'service'
    });

    showToast(`Autonomous MallBot dispatched to ${robotTableNumber}! Estimated arrival: 6 minutes.`, 'success', 'Robot On The Way');
  };

  const handleConfirmCurbside = (e) => {
    e.preventDefault();
    setCurbsideConfirmed(true);

    sendDepartmentNotification({
      targetRole: 'parking_staff',
      title: `Curbside Trunk Load Requested: ${curbsidePlate}`,
      message: `Shopper arrived at ${curbsideBay}. Valet team requested for direct trunk package loading.`,
      module: 'Parking',
      customerName: currentUser?.name || 'Samantha Reed',
      referenceId: curbsidePlate,
      priority: 'High',
      link: '/staff/parking',
      type: 'service'
    });

    showToast(`Curbside loading request confirmed for vehicle ${curbsidePlate}! Staff dispatched.`, 'success', 'Curbside Active');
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
              Omnichannel Fulfillment Hub
            </span>
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-[#F5F5F5]">
            Click & Collect, SmartLockers & Robot Delivery
          </h1>
          <p className="text-xs text-[#888888] max-w-xl">
            Pick up your consolidated orders from multi-store boutiques in one secure smart locker, or have an autonomous delivery rover bring your bags directly to your table or vehicle.
          </p>
        </div>

        <div className="flex items-center gap-2 bg-[#1C1C1C] p-1 rounded-2xl border border-[#383838]">
          {[
            { id: 'lockers', label: 'SmartLockers' },
            { id: 'robots', label: 'Robot Rover Delivery' },
            { id: 'curbside', label: 'Curbside Trunk Load' }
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

      {/* Active Robot Mission Banner */}
      {activeRobotMission && (
        <div className="bg-gradient-to-r from-cyan-950/80 via-[#242424] to-cyan-950/80 border border-cyan-700/60 rounded-2xl p-5 text-[#F5F5F5] shadow-xl flex flex-col sm:flex-row items-center justify-between gap-5 animate-pulse">
          <div className="space-y-0.5">
            <div className="flex items-center gap-2">
              <Bot size={18} className="text-cyan-400" />
              <h3 className="font-extrabold text-sm">{activeRobotMission.robotName} is Delivering to You</h3>
            </div>
            <p className="text-xs text-[#B8B8B8]">
              Destination: <b className="text-[#F5F5F5]">{activeRobotMission.destination}</b> • Estimated Arrival: <b className="text-cyan-300">{activeRobotMission.estimatedArrival}</b>
            </p>
            <p className="text-[11px] text-cyan-300">
              The robot rover will announce your name upon arrival. Tap the screen on top of the rover to retrieve your items.
            </p>
          </div>

          <div className="flex items-center gap-3 bg-[#1C1C1C] border border-[#383838] p-3 rounded-xl shrink-0">
            <QrCode size={36} className="text-cyan-400" />
            <div className="text-xs">
              <span className="text-[10px] text-[#888888] uppercase block">Mission ID</span>
              <span className="font-black text-cyan-300">{activeRobotMission.missionId}</span>
            </div>
          </div>
        </div>
      )}

      {/* Tab 1: SmartLockers */}
      {activeTab === 'lockers' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {readyPackages.map((pkg) => {
              const isUnlocked = unlockedLockerId === pkg.lockerId;

              return (
                <div
                  key={pkg.id}
                  className="p-5 rounded-2xl bg-[#242424] border border-[#383838] hover:border-[#C9A227]/40 space-y-4 transition flex flex-col justify-between shadow-sm"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-black text-[#D4AF37] bg-[#1C1C1C] px-2 py-0.5 rounded border border-[#C9A227]/30">
                        {pkg.lockerId}
                      </span>
                      <span className="text-[9px] font-black bg-emerald-950/80 text-emerald-400 border border-emerald-800/40 px-2 py-0.5 rounded-full">
                        {isUnlocked ? 'DOOR OPEN' : pkg.status}
                      </span>
                    </div>

                    <h3 className="font-bold text-sm text-[#F5F5F5]">{pkg.itemSummary}</h3>
                    <p className="text-xs text-[#888888]">From: <b className="text-[#D4AF37]">{pkg.storeName}</b> (Order #{pkg.orderNumber})</p>

                    <div className="p-3 rounded-xl bg-[#1C1C1C] border border-[#333333] space-y-1 text-xs text-[#888888]">
                      <div className="flex items-center gap-1.5 text-[#B8B8B8]">
                        <MapPin size={12} className="text-[#D4AF37]" />
                        <span>{pkg.lockerLocation}</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-[#888888]">
                        <Clock size={12} />
                        <span>Collect Before: <b>{pkg.pickupDeadline}</b></span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-[#333333] flex items-center gap-2">
                    {isUnlocked ? (
                      <div className="w-full py-2.5 rounded-xl bg-emerald-950/80 border border-emerald-700/60 text-emerald-400 text-xs font-bold flex items-center justify-center gap-1.5">
                        <CheckCircle2 size={14} />
                        <span>Locker Door Unlocked & Open</span>
                      </div>
                    ) : (
                      <button
                        onClick={() => handleUnlockLocker(pkg.lockerId)}
                        className="w-full py-2.5 rounded-xl bg-gradient-to-r from-[#C9A227] to-[#D4AF37] text-[#121212] font-black text-xs transition shadow-gold flex items-center justify-center gap-1.5"
                      >
                        <Key size={13} />
                        <span>Unlock Bay with Smart PIN (8419)</span>
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Tab 2: Robot Rover Delivery */}
      {activeTab === 'robots' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="md:col-span-1 bg-[#242424] rounded-2xl border border-[#383838] p-5 space-y-4 shadow-sm">
            <div className="space-y-1">
              <h3 className="font-extrabold text-base text-[#F5F5F5] flex items-center gap-2">
                <Bot size={18} className="text-cyan-400" />
                <span>Dispatch Autonomous Rover</span>
              </h3>
              <p className="text-xs text-[#888888]">Have an indoor delivery rover bring your purchases to your seat</p>
            </div>

            <form onSubmit={handleDispatchRobotSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block text-[11px] font-bold text-[#F5F5F5] uppercase tracking-wider mb-1">
                  Your Current Mall Location / Table
                </label>
                <select
                  value={robotTableNumber}
                  onChange={(e) => setRobotTableNumber(e.target.value)}
                  className="w-full bg-[#1C1C1C] border border-[#383838] text-[#F5F5F5] p-2.5 rounded-xl text-xs outline-none"
                >
                  <option value="Table 14 (Food Court Level 3)">Table 14 — Level 3 Food Court Center</option>
                  <option value="Table 08 (Food Court Level 3)">Table 08 — Level 3 Food Court Terrace</option>
                  <option value="VIP Lounge Level 2 Suite">Executive VIP Lounge Level 2</option>
                  <option value="CineMax Lobby Seating">CineMax Multiplex Lobby Lounge</option>
                  <option value="Starbucks Outdoor Patio">Starbucks Ground Floor West Patio</option>
                </select>
              </div>

              <div className="p-3 rounded-xl bg-[#1C1C1C] border border-[#383838] text-[11px] text-[#888888] space-y-1">
                <span className="text-[#D4AF37] font-bold block">Consolidated Packages Ready:</span>
                <p>• Urban Fashion Cashmere Overcoat</p>
                <p>• TechHub Wireless ANC Earbuds</p>
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-gradient-to-r from-[#C9A227] to-[#D4AF37] text-[#121212] font-black text-xs transition shadow-gold flex items-center justify-center gap-1.5"
              >
                <Send size={13} />
                <span>Summon MallBot Rover</span>
              </button>
            </form>
          </div>

          <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {robots.map((r) => (
              <div
                key={r.id}
                className="p-5 rounded-2xl bg-[#242424] border border-[#383838] space-y-3 flex flex-col justify-between shadow-sm"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <h4 className="font-bold text-sm text-[#F5F5F5]">{r.name}</h4>
                    <span className="text-[9px] font-black bg-emerald-950/80 text-emerald-400 border border-emerald-800/40 px-2 py-0.5 rounded-full">
                      {r.status}
                    </span>
                  </div>
                  <p className="text-[11px] text-[#D4AF37]">{r.model}</p>

                  <div className="space-y-1 text-xs text-[#888888] pt-1">
                    <div>Battery: <b className="text-emerald-400">{r.batteryPct}% Nominal</b></div>
                    <div>Payload: <b className="text-[#F5F5F5]">{r.payloadCapacityKg} kg Secure Bin</b></div>
                    <div>Location: <b className="text-[#B8B8B8]">{r.currentLocation}</b></div>
                  </div>
                </div>

                <div className="p-2.5 rounded-xl bg-[#1C1C1C] border border-[#383838] text-[10px] text-cyan-300 flex items-center gap-1.5">
                  <ShieldCheck size={12} />
                  <span>LiDAR 3D Obstacle Avoidance Active</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 3: Curbside Trunk Load */}
      {activeTab === 'curbside' && (
        <div className="bg-[#242424] rounded-2xl border border-[#383838] p-6 max-w-xl mx-auto space-y-5 shadow-sm">
          <div className="text-center space-y-1">
            <div className="w-12 h-12 rounded-2xl bg-[#1C1C1C] border border-[#C9A227]/40 text-[#D4AF37] mx-auto flex items-center justify-center">
              <Truck size={22} />
            </div>
            <h3 className="font-extrabold text-base text-[#F5F5F5]">Curbside Vehicle Trunk Loading</h3>
            <p className="text-xs text-[#888888]">Drive into Basement 1 Curbside Bay and our valet crew will load your shopping bags directly into your car trunk</p>
          </div>

          {curbsideConfirmed ? (
            <div className="p-4 rounded-xl bg-emerald-950/60 border border-emerald-700/60 text-center space-y-2">
              <CheckCircle2 size={24} className="text-emerald-400 mx-auto" />
              <h4 className="font-bold text-sm text-[#F5F5F5]">Curbside Team Dispatched!</h4>
              <p className="text-xs text-[#B8B8B8]">
                Park at <b>{curbsideBay}</b>. Valet porter is transporting your packages now for vehicle <b>{curbsidePlate}</b>.
              </p>
            </div>
          ) : (
            <form onSubmit={handleConfirmCurbside} className="space-y-4 text-xs">
              <div>
                <label className="block text-[11px] font-bold text-[#F5F5F5] uppercase tracking-wider mb-1">
                  Vehicle License Plate Number
                </label>
                <input
                  type="text"
                  required
                  value={curbsidePlate}
                  onChange={(e) => setCurbsidePlate(e.target.value.toUpperCase())}
                  className="w-full bg-[#1C1C1C] border border-[#383838] text-[#F5F5F5] p-2.5 rounded-xl text-xs uppercase font-bold outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-[#F5F5F5] uppercase tracking-wider mb-1">
                  Designated Curbside Pickup Bay
                </label>
                <select
                  value={curbsideBay}
                  onChange={(e) => setCurbsideBay(e.target.value)}
                  className="w-full bg-[#1C1C1C] border border-[#383838] text-[#F5F5F5] p-2.5 rounded-xl text-xs outline-none"
                >
                  <option value="Basement 1 Curbside Bay 01">Basement 1 Curbside Bay 01 (North Portal)</option>
                  <option value="Basement 1 Curbside Bay 02">Basement 1 Curbside Bay 02 (Center Portal)</option>
                  <option value="Basement 1 Curbside Bay 03">Basement 1 Curbside Bay 03 (South Portal)</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-gradient-to-r from-[#C9A227] to-[#D4AF37] text-[#121212] font-black text-xs transition shadow-gold"
              >
                Notify Curbside Valet (I Am Arriving)
              </button>
            </form>
          )}
        </div>
      )}
    </div>
  );
}
