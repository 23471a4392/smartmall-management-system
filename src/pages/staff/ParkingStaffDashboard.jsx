import React, { useState } from 'react';
import { Car, CheckCircle2, Plus, Trash2, ArrowRight, Zap, Search, ShieldCheck } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useMallOperations } from '../../context/MallOperationsContext';
import { useTheme } from '../../context/ThemeContext';
import { useNotification } from '../../context/NotificationContext';
import MetricCard from '../../components/charts/MetricCard';
import Modal from '../../components/common/Modal';

export default function ParkingStaffDashboard() {
  const { currentUser } = useAuth();
  const { parkingSlots, assignParkingSlot, releaseParkingSlot, parkingReservations } = useMallOperations();
  const { formatPrice } = useTheme();
  const { showToast } = useNotification();

  const [showAssignModal, setShowAssignModal] = useState(false);
  const [selectedSlotNum, setSelectedSlotNum] = useState('A-03');
  const [vehicleNumber, setVehicleNumber] = useState('');
  const [vehicleType, setVehicleType] = useState('Car');
  const [customerName, setCustomerName] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  const totalSlots = parkingSlots.length;
  const occupiedSlots = parkingSlots.filter(s => s.status === 'Occupied').length;
  const availableSlots = totalSlots - occupiedSlots;
  const totalParkingFeeCollected = parkingSlots.filter(s => s.status === 'Occupied').reduce((sum, s) => sum + (s.fee || 0), 0) + 450;

  const filteredSlots = parkingSlots.filter(s =>
    s.slotNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.floor.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.vehicleNumber.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAssign = (e) => {
    e.preventDefault();
    if (!vehicleNumber.trim()) return;

    assignParkingSlot({
      slotNumber: selectedSlotNum,
      vehicleNumber: vehicleNumber.trim().toUpperCase(),
      vehicleType,
      customer: customerName.trim() || 'Drive-in Guest',
      fee: vehicleType === 'EV' ? 25 : 15
    });

    showToast(`Vehicle ${vehicleNumber.toUpperCase()} checked in to Bay ${selectedSlotNum}!`, 'success', 'Slot Assigned');
    setShowAssignModal(false);
    setVehicleNumber('');
    setCustomerName('');
  };

  const handleRelease = (slotNum) => {
    releaseParkingSlot(slotNum);
    showToast(`Bay ${slotNum} released and marked Available!`, 'info', 'Vehicle Checked Out');
  };

  return (
    <div className="space-y-8">
      {/* Header Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-cyan-950 via-slate-900 to-blue-950 text-white p-6 sm:p-8 border border-cyan-800/40 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-1">
          <span className="bg-cyan-600 text-white text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider">
            Parking & Valet Gate Station
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-white">
            Garage Marshall Terminal
          </h1>
          <p className="text-xs text-slate-300">
            Station: <b>Level -1 North Gate Barrier</b> • Marshall: <b>{currentUser?.name || 'Carlos Mendez'}</b>
          </p>
        </div>

        <button
          onClick={() => setShowAssignModal(true)}
          className="bg-cyan-600 hover:bg-cyan-700 text-white font-bold px-4 py-2.5 rounded-xl text-xs transition shadow-md flex items-center gap-2"
        >
          <Plus size={15} />
          <span>Manual Vehicle Check-In</span>
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Available Bays"
          value={`${availableSlots} Free`}
          change="Open for Immediate Parking"
          icon={<Car size={20} />}
          color="emerald"
        />
        <MetricCard
          title="Occupied Bays"
          value={`${occupiedSlots} In Use`}
          change="Ultrasonic Sensor Monitored"
          icon={<Car size={20} />}
          color="primary"
        />
        <MetricCard
          title="Active Customer Reservations"
          value={`${parkingReservations.length} Digital Passes`}
          change="Booked Online by Shoppers"
          icon={<ShieldCheck size={20} />}
          color="purple"
        />
        <MetricCard
          title="Parking Revenue Collected"
          value={formatPrice(totalParkingFeeCollected)}
          change="FastTag & Cash Settlements"
          icon={<Zap size={20} />}
          color="amber"
        />
      </div>

      {/* Live Parking Bay Grid */}
      <div className="bg-white dark:bg-slate-800/90 rounded-3xl border border-slate-200 dark:border-slate-700/80 p-6 sm:p-8 space-y-4 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100 dark:border-slate-700">
          <div>
            <h3 className="font-extrabold text-base text-slate-900 dark:text-white flex items-center gap-2">
              <Car size={18} className="text-cyan-600" />
              <span>Mall Parking Bays Status ({parkingSlots.length} Slots)</span>
            </h3>
            <p className="text-xs text-slate-500">Assign bays, confirm booking, and check out vehicles</p>
          </div>

          <div className="relative w-full sm:w-72">
            <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search bay, plate number, floor..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl pl-9 pr-3.5 py-1.5 text-xs text-slate-900 dark:text-white outline-none focus:border-cyan-500"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-100 dark:border-slate-700 text-slate-400 uppercase text-[10px] tracking-wider">
                <th className="py-3 font-bold">Slot Number</th>
                <th className="py-3 font-bold">Floor & Zone</th>
                <th className="py-3 font-bold">Vehicle Plate</th>
                <th className="py-3 font-bold">Vehicle Type</th>
                <th className="py-3 font-bold">Customer</th>
                <th className="py-3 font-bold">Entry Time</th>
                <th className="py-3 font-bold">Fee</th>
                <th className="py-3 font-bold">Status</th>
                <th className="py-3 font-bold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-700/60">
              {filteredSlots.map((slot) => (
                <tr key={slot.id} className="hover:bg-slate-50 dark:hover:bg-slate-700/40 transition">
                  <td className="py-4 font-mono font-bold text-cyan-600 dark:text-cyan-400 text-sm">
                    Bay {slot.slotNumber}
                  </td>
                  <td className="py-4 text-slate-600 dark:text-slate-300 font-medium">
                    {slot.floor} • {slot.zone}
                  </td>
                  <td className="py-4 font-bold text-slate-900 dark:text-white font-mono">
                    {slot.vehicleNumber || '-'}
                  </td>
                  <td className="py-4 text-slate-600 dark:text-slate-300">{slot.vehicleType}</td>
                  <td className="py-4 text-slate-500">{slot.customer || '-'}</td>
                  <td className="py-4 text-slate-500">{slot.entryTime || '-'}</td>
                  <td className="py-4 font-black text-slate-900 dark:text-white">{formatPrice(slot.fee)}</td>
                  <td className="py-4">
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase ${
                        slot.status === 'Occupied'
                          ? 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'
                          : 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                      }`}
                    >
                      {slot.status}
                    </span>
                  </td>
                  <td className="py-4 text-right">
                    {slot.status === 'Occupied' ? (
                      <button
                        onClick={() => handleRelease(slot.slotNumber)}
                        className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-rose-50 text-rose-600 font-bold text-xs transition flex items-center gap-1 ml-auto"
                      >
                        <span>Check Out & Release</span>
                      </button>
                    ) : (
                      <button
                        onClick={() => {
                          setSelectedSlotNum(slot.slotNumber);
                          setShowAssignModal(true);
                        }}
                        className="px-3 py-1.5 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white font-bold text-xs transition ml-auto"
                      >
                        Assign Vehicle
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Assign Modal */}
      {showAssignModal && (
        <Modal
          isOpen={showAssignModal}
          onClose={() => setShowAssignModal(false)}
          title={`Assign Vehicle to Bay ${selectedSlotNum}`}
          maxWidth="max-w-md"
        >
          <form onSubmit={handleAssign} className="space-y-4">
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
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2 text-xs uppercase font-mono text-slate-900 dark:text-white outline-none focus:border-cyan-500 font-bold"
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
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-white outline-none focus:border-cyan-500"
                >
                  <option value="Car">Sedan / Hatchback</option>
                  <option value="SUV">Full-size SUV</option>
                  <option value="EV">Electric Vehicle (EV)</option>
                  <option value="Bike">Motorcycle</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
                  Customer / Driver
                </label>
                <input
                  type="text"
                  placeholder="e.g. Guest"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-white outline-none focus:border-cyan-500"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-cyan-600 hover:bg-cyan-700 text-white font-bold py-3 rounded-xl transition shadow-md text-xs mt-2"
            >
              Open Barrier & Assign Bay
            </button>
          </form>
        </Modal>
      )}
    </div>
  );
}
