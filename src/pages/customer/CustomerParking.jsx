import React, { useState } from 'react';
import { Car, Zap, ShieldCheck, Clock, CheckCircle2, Trash2, Plus, AlertCircle } from 'lucide-react';
import { useMallOperations } from '../../context/MallOperationsContext';
import { useStoreData } from '../../context/StoreDataContext';
import { useNotification } from '../../context/NotificationContext';
import { useTheme } from '../../context/ThemeContext';
import Modal from '../../components/common/Modal';

export default function CustomerParking() {
  const { parkingReservations, reserveParkingSlot, cancelParkingReservation } = useMallOperations();
  const { parkingZones } = useStoreData();
  const { showToast } = useNotification();
  const { formatPrice } = useTheme();

  const [showReserveModal, setShowReserveModal] = useState(false);
  const [selectedFloor, setSelectedFloor] = useState('Underground Level -1');
  const [selectedZone, setSelectedZone] = useState('Zone A (VIP & Valet)');
  const [vehicleType, setVehicleType] = useState('Car');
  const [vehicleNumber, setVehicleNumber] = useState('');
  const [duration, setDuration] = useState('3 Hours');

  const totalSlots = parkingZones.reduce((sum, z) => sum + z.totalSlots, 0);
  const occupiedSlots = parkingZones.reduce((sum, z) => sum + z.occupiedSlots, 0);
  const availableSlots = totalSlots - occupiedSlots;

  const handleReserve = (e) => {
    e.preventDefault();
    if (!vehicleNumber.trim()) return;

    const fee = duration === '2 Hours' ? 10 : duration === '3 Hours' ? 15 : duration === '4 Hours' ? 20 : 30;
    const randomSlotNum = `${selectedZone[5] || 'A'}-${Math.floor(10 + Math.random() * 89)}`;

    const newRes = reserveParkingSlot({
      slotNumber: randomSlotNum,
      floor: selectedFloor,
      zone: selectedZone,
      vehicleType,
      vehicleNumber: vehicleNumber.trim().toUpperCase(),
      entryTime: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      exitTime: 'Later Today',
      duration,
      fee,
      status: 'Active'
    });

    showToast(`Parking Bay ${randomSlotNum} reserved successfully!`, 'success', 'Parking Reserved');
    setShowReserveModal(false);
    setVehicleNumber('');
  };

  const handleCancel = (id, slot) => {
    cancelParkingReservation(id);
    showToast(`Parking reservation for slot ${slot} cancelled.`, 'info', 'Reservation Cancelled');
  };

  return (
    <div className="bg-white dark:bg-slate-800/90 rounded-3xl border border-slate-200 dark:border-slate-700/80 p-6 sm:p-8 space-y-8 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100 dark:border-slate-700">
        <div>
          <h1 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2">
            <Car size={22} className="text-primary-600" />
            <span>Smart Parking & Valet Telemetry</span>
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Real-time ultrasonic bay sensors and automated barrier access reservation.
          </p>
        </div>

        <button
          onClick={() => setShowReserveModal(true)}
          className="bg-primary-600 hover:bg-primary-700 text-white font-bold text-xs px-4 py-2.5 rounded-xl transition flex items-center gap-2 shadow-md self-start sm:self-center"
        >
          <Plus size={15} />
          <span>Reserve Parking Slot</span>
        </button>
      </div>

      {/* Parking Sensor Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 space-y-1">
          <div className="text-[11px] font-bold uppercase text-emerald-800 dark:text-emerald-300">Available Bays</div>
          <div className="text-2xl font-black text-emerald-600 dark:text-emerald-400">{availableSlots} Bays Free</div>
          <p className="text-[11px] text-emerald-700 dark:text-emerald-400">Ready for automated booking</p>
        </div>

        <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 space-y-1">
          <div className="text-[11px] font-bold uppercase text-slate-500">Occupied Bays</div>
          <div className="text-2xl font-black text-slate-900 dark:text-white">{occupiedSlots} In Use</div>
          <p className="text-[11px] text-slate-400">Ultrasonic verified occupancy</p>
        </div>

        <div className="p-5 rounded-2xl bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800 space-y-1">
          <div className="text-[11px] font-bold uppercase text-indigo-800 dark:text-indigo-300">Total Garage Capacity</div>
          <div className="text-2xl font-black text-indigo-600 dark:text-indigo-400">{totalSlots} Total Slots</div>
          <p className="text-[11px] text-indigo-700 dark:text-indigo-400">Across 4 underground levels</p>
        </div>
      </div>

      {/* Active Reservations */}
      <div className="space-y-4">
        <h3 className="font-extrabold text-sm text-slate-900 dark:text-white flex items-center gap-2">
          <ShieldCheck size={16} className="text-primary-600" />
          <span>My Active Parking Reservations ({parkingReservations.length})</span>
        </h3>

        {parkingReservations.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {parkingReservations.map((res) => (
              <div
                key={res.id}
                className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 space-y-4 flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-mono font-black text-lg text-primary-600 dark:text-primary-400">
                      Bay {res.slotNumber}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                      <CheckCircle2 size={11} />
                      <span>{res.status}</span>
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-xs pt-1">
                    <div>
                      <span className="text-slate-400 block text-[10px]">Vehicle No:</span>
                      <span className="font-bold text-slate-900 dark:text-white">{res.vehicleNumber} ({res.vehicleType})</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block text-[10px]">Zone & Floor:</span>
                      <span className="font-bold text-slate-900 dark:text-white">{res.zone} • {res.floor}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block text-[10px]">Entry / Duration:</span>
                      <span className="font-bold text-slate-900 dark:text-white">{res.entryTime} ({res.duration})</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block text-[10px]">Parking Fee:</span>
                      <span className="font-black text-slate-900 dark:text-white">{formatPrice(res.fee)}</span>
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-200/70 dark:border-slate-800 flex items-center justify-between">
                  <span className="text-[10px] text-slate-400">Digital Barrier Pass Active</span>
                  <button
                    onClick={() => handleCancel(res.id, res.slotNumber)}
                    className="text-xs font-bold text-rose-600 hover:underline flex items-center gap-1"
                  >
                    <Trash2 size={13} />
                    <span>Cancel Reservation</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="p-8 text-center rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-400 text-xs">
            No active parking reservations. Click "Reserve Parking Slot" above to book your spot.
          </div>
        )}
      </div>

      {/* Reservation Modal */}
      {showReserveModal && (
        <Modal
          isOpen={showReserveModal}
          onClose={() => setShowReserveModal(false)}
          title="Reserve SmartMall Parking Slot"
          maxWidth="max-w-md"
        >
          <form onSubmit={handleReserve} className="space-y-4">
            <div>
              <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
                Vehicle Plate Number
              </label>
              <input
                type="text"
                required
                placeholder="e.g. CA-88-MALL"
                value={vehicleNumber}
                onChange={(e) => setVehicleNumber(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2 text-xs font-mono uppercase text-slate-900 dark:text-white outline-none focus:border-primary-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
                  Vehicle Type
                </label>
                <select
                  value={vehicleType}
                  onChange={(e) => setVehicleType(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-white outline-none focus:border-primary-500 cursor-pointer"
                >
                  <option value="Car">Sedan / Hatchback</option>
                  <option value="SUV">Full-size SUV</option>
                  <option value="EV">Electric Vehicle (EV)</option>
                  <option value="Bike">Motorcycle</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
                  Duration
                </label>
                <select
                  value={duration}
                  onChange={(e) => setDuration(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-white outline-none focus:border-primary-500 cursor-pointer"
                >
                  <option value="2 Hours">2 Hours ($10.00)</option>
                  <option value="3 Hours">3 Hours ($15.00)</option>
                  <option value="4 Hours">4 Hours ($20.00)</option>
                  <option value="Full Day">Full Day ($30.00)</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
                  Floor Level
                </label>
                <select
                  value={selectedFloor}
                  onChange={(e) => setSelectedFloor(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-white outline-none focus:border-primary-500 cursor-pointer"
                >
                  <option value="Underground Level -1">Level -1 (Direct Atrium)</option>
                  <option value="Underground Level -2">Level -2 (General Parking)</option>
                  <option value="Underground Level -3">Level -3 (EV Rapid Hub)</option>
                  <option value="Underground Level -4">Level -4 (Long Stay)</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
                  Zone
                </label>
                <select
                  value={selectedZone}
                  onChange={(e) => setSelectedZone(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-white outline-none focus:border-primary-500 cursor-pointer"
                >
                  <option value="Zone A (VIP & Valet)">Zone A (VIP & Valet)</option>
                  <option value="Zone B (North Wing)">Zone B (North Wing)</option>
                  <option value="Zone C (South Wing)">Zone C (South Wing)</option>
                  <option value="Zone D (EV Chargers)">Zone D (EV Chargers)</option>
                </select>
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-primary-600 hover:bg-primary-700 text-white font-bold py-3 rounded-xl transition shadow-md flex items-center justify-center gap-2 text-xs mt-4"
            >
              <CheckCircle2 size={16} />
              <span>Confirm & Generate Digital Pass</span>
            </button>
          </form>
        </Modal>
      )}
    </div>
  );
}
