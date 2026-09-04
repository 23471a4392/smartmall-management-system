import React, { useState } from 'react';
import {
  Car,
  Zap,
  ShieldCheck,
  Clock,
  MapPin,
  CheckCircle2,
  Calendar,
  AlertCircle,
  QrCode,
  ArrowRight
} from 'lucide-react';
import { useStoreData } from '../../context/StoreDataContext';
import { useTheme } from '../../context/ThemeContext';
import { useNotification } from '../../context/NotificationContext';
import { useMallOperations } from '../../context/MallOperationsContext';
import Modal from '../common/Modal';

export default function ParkingMap() {
  const { parkingZones, bookParkingSlot } = useStoreData();
  const { formatPrice } = useTheme();
  const { showToast } = useNotification();
  const { reserveParkingSlot, releaseParkingSlot } = useMallOperations();

  const [activeZoneId, setActiveZoneId] = useState(parkingZones[0]?.zoneId || 'zone-a');
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [vehiclePlate, setVehiclePlate] = useState('CA-9821');
  const [parkingHours, setParkingHours] = useState(3);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [activePass, setActivePass] = useState(null);

  const currentZone = parkingZones.find(z => z.zoneId === activeZoneId) || parkingZones[0];

  const handleSlotClick = (slot) => {
    if (slot.status === 'occupied') {
      showToast(`Bay ${slot.slotId} is currently occupied by vehicle ${slot.bookedPlate || 'visitor'}.`, 'info');
      return;
    }
    if (slot.status === 'reserved') {
      showToast(`Bay ${slot.slotId} is already reserved.`, 'warning');
      return;
    }
    setSelectedSlot(slot);
    setShowBookingModal(true);
  };

  const handleConfirmReservation = (e) => {
    e.preventDefault();
    if (!vehiclePlate.trim()) {
      showToast('Please enter your vehicle license plate number.', 'error');
      return;
    }

    const res = bookParkingSlot(currentZone.zoneId, selectedSlot.slotId, vehiclePlate.trim().toUpperCase(), parkingHours);
    if (res.success) {
      const pass = {
        passId: `PRK-${Math.floor(100000 + Math.random() * 900000)}`,
        slotId: selectedSlot.slotId,
        zoneName: currentZone.name,
        floor: currentZone.floor,
        vehiclePlate: vehiclePlate.trim().toUpperCase(),
        hours: parkingHours,
        totalCost: currentZone.hourlyRate * parkingHours,
        expiryTime: new Date(Date.now() + parkingHours * 3600 * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setActivePass(pass);
      setShowBookingModal(false);

      // Trigger central real-time notification to parking_staff
      reserveParkingSlot({
        slotNumber: selectedSlot.slotId,
        floor: currentZone.floor,
        zone: currentZone.name,
        vehicleNumber: vehiclePlate.trim().toUpperCase(),
        duration: `${parkingHours} Hours`,
        fee: currentZone.hourlyRate * parkingHours,
        customer: 'Alice Jenkins'
      });

      showToast(`Reserved bay ${selectedSlot.slotId} in ${currentZone.name}! Parking staff alerted.`, 'success', 'Parking Confirmed');
    }
  };

  const handleCancelPass = () => {
    if (activePass) {
      releaseParkingSlot(activePass.slotId);
      setActivePass(null);
      showToast(`Cancelled reservation for bay ${activePass.slotId}. Bay released and parking staff notified.`, 'info', 'Reservation Cancelled');
    }
  };

  return (
    <div className="space-y-6">
      {/* Zone Selector Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {parkingZones.map((zone) => {
          const isSelected = zone.zoneId === activeZoneId;
          const occupancyRate = Math.round(((zone.totalSpots - zone.availableSpots) / zone.totalSpots) * 100);

          return (
            <div
              key={zone.zoneId}
              onClick={() => setActiveZoneId(zone.zoneId)}
              className={`p-5 rounded-3xl border cursor-pointer transition-all duration-300 ${
                isSelected
                  ? 'bg-primary-50/50 dark:bg-primary-950/30 border-primary-500 ring-2 ring-primary-500/20 shadow-lg -translate-y-0.5'
                  : 'bg-white dark:bg-slate-800/80 border-slate-200 dark:border-slate-700/80 hover:border-slate-300'
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <div
                  className={`w-10 h-10 rounded-2xl flex items-center justify-center font-bold ${
                    zone.zoneId === 'zone-d'
                      ? 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400'
                      : zone.zoneId === 'zone-a'
                      ? 'bg-amber-100 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400'
                      : 'bg-primary-100 dark:bg-primary-950/60 text-primary-600 dark:text-primary-400'
                  }`}
                >
                  {zone.zoneId === 'zone-d' ? <Zap size={20} /> : <Car size={20} />}
                </div>

                <span className="text-xs font-black px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200">
                  {formatPrice(zone.hourlyRate)}/hr
                </span>
              </div>

              <h3 className="font-bold text-sm text-slate-900 dark:text-white leading-snug">
                {zone.name.split('—')[0]}
              </h3>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 truncate">
                {zone.floor}
              </p>

              {/* Live occupancy bar */}
              <div className="mt-4 space-y-1.5">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-slate-500">Live Vacancy:</span>
                  <span className="font-bold text-emerald-600 dark:text-emerald-400">
                    {zone.availableSpots} Free
                  </span>
                </div>
                <div className="w-full h-2 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      occupancyRate > 85 ? 'bg-rose-500' : occupancyRate > 60 ? 'bg-amber-500' : 'bg-emerald-500'
                    }`}
                    style={{ width: `${occupancyRate}%` }}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Selected Zone Live Map & Slot Grid */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-slate-100 dark:border-slate-800">
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-base font-black text-slate-900 dark:text-white">
                {currentZone.name}
              </h3>
              <span className="bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 text-[10px] font-extrabold px-2 py-0.5 rounded-md uppercase tracking-wide border border-emerald-200 dark:border-emerald-800">
                Live Telemetry Active
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Click any green (Available) or purple (EV) bay to reserve your parking spot before arrival.
            </p>
          </div>

          {/* Legend */}
          <div className="flex items-center gap-3 text-xs">
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded bg-emerald-500"></span>
              <span className="text-slate-600 dark:text-slate-300">Available</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded bg-rose-500"></span>
              <span className="text-slate-600 dark:text-slate-300">Occupied</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded bg-blue-500"></span>
              <span className="text-slate-600 dark:text-slate-300">Reserved</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded bg-purple-500"></span>
              <span className="text-slate-600 dark:text-slate-300">EV Charger</span>
            </div>
          </div>
        </div>

        {/* Slot Grid Visualizer */}
        <div className="bg-slate-950 rounded-3xl p-6 border border-slate-800">
          <div className="text-center text-[11px] font-bold text-slate-400 uppercase tracking-widest pb-4 border-b border-slate-800/80 mb-6 flex items-center justify-center gap-2">
            <Car size={14} className="text-primary-400" />
            <span>MAIN ENTRANCE DRIVEWAY & BARRIER ARM GATE</span>
          </div>

          <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-10 gap-3">
            {currentZone.slots.map((slot) => {
              const isAvail = slot.status === 'available';
              const isOcc = slot.status === 'occupied';
              const isRes = slot.status === 'reserved';
              const isEv = slot.type === 'ev';

              return (
                <button
                  key={slot.slotId}
                  onClick={() => handleSlotClick(slot)}
                  className={`aspect-square rounded-2xl p-2 flex flex-col items-center justify-between text-center transition transform hover:scale-105 border ${
                    isAvail && isEv
                      ? 'bg-purple-950/60 border-purple-600 text-purple-200 hover:bg-purple-900/80'
                      : isAvail
                      ? 'bg-emerald-950/60 border-emerald-600 text-emerald-200 hover:bg-emerald-900/80 cursor-pointer shadow-sm hover:shadow-emerald-500/20'
                      : isRes
                      ? 'bg-blue-950/60 border-blue-700 text-blue-300 cursor-not-allowed'
                      : 'bg-rose-950/40 border-rose-900 text-rose-400 opacity-60 cursor-not-allowed'
                  }`}
                  title={`Slot ${slot.slotId} — Status: ${slot.status}`}
                >
                  <span className="text-[10px] font-extrabold tracking-tight">{slot.slotId}</span>
                  {isEv ? <Zap size={14} className="text-purple-400" /> : <Car size={14} />}
                  <span className="text-[9px] uppercase font-bold tracking-wider">
                    {isAvail ? (isEv ? 'EV Free' : 'Free') : isRes ? 'Booked' : 'Busy'}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="text-center text-[11px] font-bold text-slate-500 uppercase tracking-widest pt-6 border-t border-slate-800/80 mt-6">
            MALL ATRIUM ACCESS ELEVATORS & SMART LOCKERS BAY
          </div>
        </div>
      </div>

      {/* Active Pass Ticket Card (if reserved) */}
      {activePass && (
        <div className="bg-gradient-to-r from-emerald-950/90 via-slate-900 to-emerald-950/90 border border-emerald-700/60 rounded-3xl p-6 text-white shadow-2xl animate-slide-up flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-left">
            <div className="flex items-center gap-2">
              <CheckCircle2 size={20} className="text-emerald-400" />
              <h3 className="font-extrabold text-base">Active SmartMall Parking Pass Generated</h3>
            </div>
            <p className="text-xs text-slate-300">
              Your parking slot <b>{activePass.slotId}</b> in <b>{activePass.zoneName}</b> is locked for vehicle <b>{activePass.vehiclePlate}</b> until <b>{activePass.expiryTime}</b>.
            </p>
            <button
              type="button"
              onClick={handleCancelPass}
              className="text-xs font-bold text-rose-300 hover:text-white underline pt-1 block"
            >
              Cancel Reservation & Release Bay
            </button>
          </div>

          <div className="flex items-center gap-4 bg-slate-950/80 border border-slate-800 p-3 rounded-2xl shrink-0">
            <QrCode size={48} className="text-emerald-400" />
            <div className="text-xs space-y-0.5">
              <p className="text-slate-400 text-[10px] uppercase font-bold">Pass Barcode</p>
              <p className="font-black text-sm tracking-wider text-emerald-300">{activePass.passId}</p>
              <p className="text-[10px] text-slate-400">Total: {formatPrice(activePass.totalCost)} (Paid)</p>
            </div>
          </div>
        </div>
      )}

      {/* Booking Form Modal */}
      {showBookingModal && selectedSlot && (
        <Modal
          isOpen={showBookingModal}
          onClose={() => setShowBookingModal(false)}
          title={`Reserve Parking Bay: ${selectedSlot.slotId}`}
          subtitle={`${currentZone.name} • ${currentZone.floor}`}
          maxWidth="max-w-md"
        >
          <form onSubmit={handleConfirmReservation} className="space-y-4">
            <div>
              <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
                Vehicle License Plate
              </label>
              <input
                type="text"
                required
                placeholder="e.g. CA-8492"
                value={vehiclePlate}
                onChange={(e) => setVehiclePlate(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2.5 text-sm font-bold text-slate-900 dark:text-white uppercase outline-none focus:border-primary-500"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
                Estimated Parking Duration
              </label>
              <select
                value={parkingHours}
                onChange={(e) => setParkingHours(Number(e.target.value))}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 dark:text-white outline-none focus:border-primary-500 cursor-pointer"
              >
                <option value={1}>1 Hour — {formatPrice(currentZone.hourlyRate * 1)}</option>
                <option value={2}>2 Hours — {formatPrice(currentZone.hourlyRate * 2)}</option>
                <option value={3}>3 Hours (Recommended) — {formatPrice(currentZone.hourlyRate * 3)}</option>
                <option value={5}>5 Hours (Half Day) — {formatPrice(currentZone.hourlyRate * 5)}</option>
                <option value={8}>8 Hours (Full Day Mall Visit) — {formatPrice(currentZone.hourlyRate * 8)}</option>
              </select>
            </div>

            {/* Price Breakdown */}
            <div className="p-3.5 bg-slate-50 dark:bg-slate-800/80 rounded-2xl border border-slate-100 dark:border-slate-700/80 space-y-1.5 text-xs">
              <div className="flex justify-between text-slate-500">
                <span>Rate per Hour:</span>
                <span>{formatPrice(currentZone.hourlyRate)}</span>
              </div>
              <div className="flex justify-between text-slate-500">
                <span>Sensor & Security Fee:</span>
                <span className="text-emerald-600 font-bold">FREE</span>
              </div>
              <div className="flex justify-between font-bold text-slate-900 dark:text-white pt-2 border-t border-slate-200 dark:border-slate-700 text-sm">
                <span>Total Reservation Fee:</span>
                <span className="text-primary-600 dark:text-primary-400">
                  {formatPrice(currentZone.hourlyRate * parkingHours)}
                </span>
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-primary-600 hover:bg-primary-700 text-white font-bold py-3 rounded-xl transition flex items-center justify-center gap-2 shadow-lg shadow-primary-600/20"
            >
              <CheckCircle2 size={16} />
              <span>Confirm & Lock Parking Bay</span>
            </button>
          </form>
        </Modal>
      )}
    </div>
  );
}
