import React, { useState, useEffect } from 'react';
import {
  Key,
  Car,
  ShieldCheck,
  CheckCircle2,
  Clock,
  Download,
  Filter,
  Search,
  Plus,
  ArrowRight,
  RotateCcw,
  UserCheck,
  MapPin,
  AlertTriangle
} from 'lucide-react';
import MetricCard from '../../components/charts/MetricCard';
import Modal from '../../components/common/Modal';
import { useNotification } from '../../context/NotificationContext';
import { useTheme } from '../../context/ThemeContext';
import { useMallOperations } from '../../context/MallOperationsContext';
import valetParkingService, { VALET_STATUSES } from '../../services/valetParkingService';

export default function ValetKeyTerminal() {
  const { showToast } = useNotification();
  const { formatPrice } = useTheme();
  const { sendDepartmentNotification } = useMallOperations();

  const [tickets, setTickets] = useState([]);
  const [activeStatusFilter, setActiveStatusFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Intake Modal State
  const [showIntakeModal, setShowIntakeModal] = useState(false);
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [vehicleModel, setVehicleModel] = useState('Tesla Model X (Midnight Silver)');
  const [licensePlate, setLicensePlate] = useState('');
  const [inspectionNotes, setInspectionNotes] = useState('Clean body panels. Alloy wheels intact.');

  useEffect(() => {
    loadTickets();
  }, []);

  const loadTickets = () => {
    setTickets(valetParkingService.getValetTickets());
  };

  const handleIntakeSubmit = (e) => {
    e.preventDefault();
    if (!customerName.trim() || !licensePlate.trim()) return;

    const newTicket = valetParkingService.intakeVehicle({
      customerName: customerName.trim(),
      phone: phone.trim(),
      vehicleModel,
      licensePlate: licensePlate.trim(),
      inspectionNotes
    });

    loadTickets();
    setShowIntakeModal(false);
    setCustomerName('');
    setLicensePlate('');

    sendDepartmentNotification({
      targetRole: 'parking_staff',
      title: `Valet Intake: ${newTicket.vehicleModel}`,
      message: `Key tagged on ${newTicket.keyPegNumber}. Vehicle parked in ${newTicket.bayAssigned}.`,
      module: 'Parking',
      customerName: newTicket.customerName,
      referenceId: newTicket.ticketNumber,
      priority: 'Low',
      link: '/staff/parking',
      type: 'service'
    });

    showToast(
      `Intake complete for ${newTicket.vehicleModel}! Key hung on ${newTicket.keyPegNumber}.`,
      'success',
      'Vehicle Checked In'
    );
  };

  const handleRequestRetrieval = (ticketNumber) => {
    const updated = valetParkingService.requestRetrieval(ticketNumber);
    loadTickets();

    sendDepartmentNotification({
      targetRole: 'parking_staff',
      title: `Valet Runner Dispatched: ${updated.ticketNumber}`,
      message: `Retrieve vehicle ${updated.vehicleModel} from ${updated.bayAssigned} for curbside delivery.`,
      module: 'Parking',
      customerName: updated.customerName,
      referenceId: updated.ticketNumber,
      priority: 'High',
      link: '/staff/parking',
      type: 'service'
    });

    showToast(`Runner dispatched for ${updated.vehicleModel}! Staging for curbside arrival.`, 'info', 'Runner Dispatched');
  };

  const handleMarkAtCurbside = (ticketNumber) => {
    const updated = valetParkingService.markAtCurbside(ticketNumber);
    loadTickets();
    showToast(`${updated.vehicleModel} is now stationed at Curbside Portal!`, 'success', 'At Curbside');
  };

  const handleCompleteHandover = (ticketNumber) => {
    const updated = valetParkingService.completeHandover(ticketNumber);
    loadTickets();
    showToast(`Vehicle handed over to customer. Key returned and ticket closed.`, 'success', 'Handover Complete');
  };

  const handleExportCSV = () => {
    const headers = 'Ticket Number,Customer,Phone,Vehicle,Plate,Key Peg,Bay,Check-In,Status,Fee\n';
    const rows = tickets
      .map(
        (t) =>
          `"${t.ticketNumber}","${t.customerName}","${t.phone}","${t.vehicleModel}","${t.licensePlate}","${t.keyPegNumber}","${t.bayAssigned}","${t.checkInTime}","${t.status}",${t.fee}`
      )
      .join('\n');

    const blob = new Blob([headers + rows], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `smartmall_valet_manifest_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    showToast('Downloaded valet custody manifest CSV.', 'success', 'Manifest Exported');
  };

  const filteredTickets = tickets.filter((t) => {
    const matchesStatus = activeStatusFilter === 'all' || t.status === activeStatusFilter;
    const matchesSearch =
      t.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.licensePlate.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.ticketNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.vehicleModel.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesStatus && matchesSearch;
  });

  const parkedCount = tickets.filter((t) => t.status === VALET_STATUSES.PARKED).length;
  const enRouteCount = tickets.filter((t) => t.status === VALET_STATUSES.RETRIEVAL_REQUESTED).length;
  const curbsideCount = tickets.filter((t) => t.status === VALET_STATUSES.AT_CURBSIDE).length;

  const getStatusBadge = (status) => {
    switch (status) {
      case VALET_STATUSES.PARKED:
        return 'bg-emerald-950/80 text-emerald-400 border border-emerald-800/40';
      case VALET_STATUSES.RETRIEVAL_REQUESTED:
        return 'bg-amber-950/80 text-amber-400 border border-amber-800/40 animate-pulse';
      case VALET_STATUSES.AT_CURBSIDE:
        return 'bg-cyan-950/80 text-cyan-400 border border-cyan-800/40';
      default:
        return 'bg-[#242424] text-[#888888] border border-[#333333]';
    }
  };

  return (
    <div className="space-y-7 bg-[#171717] text-[#F5F5F5]">
      {/* Top Banner */}
      <div className="rounded-2xl bg-[#242424] border border-[#383838] p-5 sm:p-6 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-xl bg-[#1C1C1C] border border-[#C9A227]/40 text-[#D4AF37]">
              <Key size={20} />
            </span>
            <span className="text-[10px] font-black uppercase tracking-wider text-[#D4AF37] bg-[#1C1C1C] px-2.5 py-0.5 rounded-full border border-[#C9A227]/30">
              Valet Key Pegboard & Runner Dispatch
            </span>
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-[#F5F5F5]">
            White-Glove Valet Key Custody Terminal
          </h1>
          <p className="text-xs text-[#888888] max-w-xl">
            Electronic key cabinet pegboard, 8-point digital exterior vehicle walkaround inspection logs, and curbside runner handover dispatch.
          </p>
        </div>

        <div className="flex items-center gap-2.5 flex-wrap">
          <button
            onClick={() => setShowIntakeModal(true)}
            className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#C9A227] to-[#D4AF37] hover:from-[#B38E1E] hover:to-[#C9A227] text-[#121212] font-black text-xs transition shadow-gold flex items-center gap-1.5"
          >
            <Plus size={14} />
            <span>Intake New Vehicle</span>
          </button>

          <button
            onClick={handleExportCSV}
            className="px-4 py-2.5 rounded-xl bg-[#1C1C1C] hover:bg-[#2B2B2B] text-[#D4AF37] border border-[#C9A227]/40 text-xs font-bold transition flex items-center gap-1.5"
          >
            <Download size={14} />
            <span>Export Manifest</span>
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Keys in Custody"
          value={`${parkedCount} Keys`}
          change="Secured in Electronic Safe"
          icon={<Key size={18} />}
          color="gold"
        />
        <MetricCard
          title="Runners En Route"
          value={`${enRouteCount} Vehicles`}
          change="Retrieving from B1 Bays"
          icon={<Car size={18} />}
          color="primary"
        />
        <MetricCard
          title="Ready at Curbside"
          value={`${curbsideCount} Vehicles`}
          change="Staged at Portal"
          icon={<CheckCircle2 size={18} />}
          color="emerald"
        />
        <MetricCard
          title="Avg Retrieval Time"
          value="3.2 Mins"
          change="Target < 5.0 Mins"
          icon={<Clock size={18} />}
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
              placeholder="Search by customer, plate, or ticket #..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#1C1C1C] border border-[#383838] rounded-xl pl-9 pr-3.5 py-2 text-xs text-[#F5F5F5] outline-none focus:border-[#C9A227]"
            />
          </div>

          <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0">
            {['all', VALET_STATUSES.PARKED, VALET_STATUSES.RETRIEVAL_REQUESTED, VALET_STATUSES.AT_CURBSIDE].map((st) => (
              <button
                key={st}
                onClick={() => setActiveStatusFilter(st)}
                className={`px-3 py-1.5 rounded-xl text-[11px] font-bold transition ${
                  activeStatusFilter === st
                    ? 'bg-[#D4AF37] text-[#121212] font-black'
                    : 'bg-[#1C1C1C] text-[#888888] border border-[#333333]'
                }`}
              >
                {st}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Valet Ticket Cards */}
      <div className="space-y-4">
        {filteredTickets.map((t) => (
          <div
            key={t.ticketNumber}
            className="p-5 rounded-2xl bg-[#1C1C1C] border border-[#333333] hover:border-[#C9A227]/40 space-y-3.5 transition shadow-sm"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#2B2B2B]">
              <div className="space-y-0.5">
                <div className="flex items-center gap-2">
                  <span className="font-mono font-black text-sm text-[#D4AF37] bg-[#242424] px-2.5 py-0.5 rounded border border-[#C9A227]/30">
                    {t.ticketNumber}
                  </span>
                  <h3 className="font-extrabold text-sm text-[#F5F5F5]">{t.vehicleModel}</h3>
                  <span className={`text-[9px] font-black px-2 py-0.5 rounded-full uppercase ${getStatusBadge(t.status)}`}>
                    {t.status}
                  </span>
                </div>
                <p className="text-[11px] text-[#888888]">
                  Patron: <b className="text-[#B8B8B8]">{t.customerName}</b> ({t.phone}) • Plate: <b className="text-[#D4AF37] font-mono">{t.licensePlate}</b>
                </p>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-sm font-black text-[#D4AF37]">{formatPrice(t.fee)}</span>
              </div>
            </div>

            {/* Custody Parameters */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
              <div className="p-2.5 rounded-xl bg-[#242424] border border-[#383838]">
                <span className="text-[10px] text-[#888888] block">Key Pegboard:</span>
                <span className="font-bold text-[#D4AF37] font-mono">{t.keyPegNumber}</span>
              </div>
              <div className="p-2.5 rounded-xl bg-[#242424] border border-[#383838]">
                <span className="text-[10px] text-[#888888] block">Staged Bay:</span>
                <span className="font-bold text-[#F5F5F5]">{t.bayAssigned}</span>
              </div>
              <div className="p-2.5 rounded-xl bg-[#242424] border border-[#383838]">
                <span className="text-[10px] text-[#888888] block">Check-In Time:</span>
                <span className="font-bold text-[#F5F5F5]">{t.checkInTime}</span>
              </div>
              <div className="p-2.5 rounded-xl bg-[#242424] border border-[#383838]">
                <span className="text-[10px] text-[#888888] block">Assigned Runner:</span>
                <span className="font-bold text-cyan-400">{t.assignedRunner}</span>
              </div>
            </div>

            {/* Inspection Walkaround Notes */}
            <div className="p-3 rounded-xl bg-[#242424] border border-[#383838] text-[11px] text-[#888888] flex items-center justify-between">
              <span>Inspection Condition: <b className="text-[#B8B8B8]">{t.inspectionNotes}</b></span>
              <span className="text-[10px] text-emerald-400 font-semibold">Verified Walkaround</span>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center justify-end gap-2 pt-2 border-t border-[#2B2B2B]">
              {t.status === VALET_STATUSES.PARKED && (
                <button
                  onClick={() => handleRequestRetrieval(t.ticketNumber)}
                  className="px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-500 text-white font-bold text-xs transition flex items-center gap-1.5"
                >
                  <Car size={13} />
                  <span>Dispatch Runner for Retrieval</span>
                </button>
              )}

              {t.status === VALET_STATUSES.RETRIEVAL_REQUESTED && (
                <button
                  onClick={() => handleMarkAtCurbside(t.ticketNumber)}
                  className="px-4 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs transition flex items-center gap-1.5"
                >
                  <CheckCircle2 size={13} />
                  <span>Mark Vehicle at Curbside</span>
                </button>
              )}

              {t.status === VALET_STATUSES.AT_CURBSIDE && (
                <button
                  onClick={() => handleCompleteHandover(t.ticketNumber)}
                  className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs transition flex items-center gap-1.5"
                >
                  <Key size={13} />
                  <span>Complete Key Handover to Patron</span>
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Intake Vehicle Modal */}
      {showIntakeModal && (
        <Modal
          isOpen={showIntakeModal}
          onClose={() => setShowIntakeModal(false)}
          title="Valet Vehicle Intake & Key Custody"
          size="md"
        >
          <form onSubmit={handleIntakeSubmit} className="space-y-4 text-xs">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-bold text-[#F5F5F5] uppercase tracking-wider mb-1">
                  Patron Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Victoria Harrison"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full bg-[#1C1C1C] border border-[#383838] text-[#F5F5F5] p-2.5 rounded-xl text-xs outline-none focus:border-[#C9A227]"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-[#F5F5F5] uppercase tracking-wider mb-1">
                  Mobile Phone #
                </label>
                <input
                  type="tel"
                  placeholder="+1 (555) 000-0000"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-[#1C1C1C] border border-[#383838] text-[#F5F5F5] p-2.5 rounded-xl text-xs outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-bold text-[#F5F5F5] uppercase tracking-wider mb-1">
                  Vehicle Make & Model
                </label>
                <input
                  type="text"
                  required
                  value={vehicleModel}
                  onChange={(e) => setVehicleModel(e.target.value)}
                  className="w-full bg-[#1C1C1C] border border-[#383838] text-[#F5F5F5] p-2.5 rounded-xl text-xs outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-[#F5F5F5] uppercase tracking-wider mb-1">
                  License Plate Number
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. CA-9941-GTS"
                  value={licensePlate}
                  onChange={(e) => setLicensePlate(e.target.value.toUpperCase())}
                  className="w-full bg-[#1C1C1C] border border-[#383838] text-[#D4AF37] font-mono font-bold p-2.5 rounded-xl text-xs outline-none focus:border-[#C9A227]"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-[#F5F5F5] uppercase tracking-wider mb-1">
                Walkaround Inspection / Damage Notes
              </label>
              <textarea
                rows={2}
                value={inspectionNotes}
                onChange={(e) => setInspectionNotes(e.target.value)}
                className="w-full bg-[#1C1C1C] border border-[#383838] text-[#F5F5F5] p-2.5 rounded-xl text-xs outline-none"
              />
            </div>

            <div className="p-3 rounded-xl bg-[#1C1C1C] border border-[#383838] flex items-center justify-between text-xs">
              <span className="text-[#888888]">Standard Valet Service Fee:</span>
              <span className="text-sm font-black text-[#D4AF37]">$25.00</span>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowIntakeModal(false)}
                className="px-4 py-2 rounded-xl bg-[#1C1C1C] border border-[#383838] text-[#B8B8B8] font-bold text-xs"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#C9A227] to-[#D4AF37] text-[#121212] font-black text-xs transition shadow-gold"
              >
                Issue Valet Key Peg
              </button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
}
