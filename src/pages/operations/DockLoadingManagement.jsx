import React, { useState, useEffect } from 'react';
import {
  Truck,
  Layers,
  ArrowDown,
  CheckCircle2,
  Clock,
  Download,
  Filter,
  Search,
  Plus,
  ArrowRight,
  ShieldCheck,
  Building,
  RotateCcw,
  Zap,
  PhoneCall,
  UserCheck
} from 'lucide-react';
import MetricCard from '../../components/charts/MetricCard';
import Modal from '../../components/common/Modal';
import { useNotification } from '../../context/NotificationContext';
import { useMallOperations } from '../../context/MallOperationsContext';
import mallLogisticsFreightService from '../../services/mallLogisticsFreightService';

export default function DockLoadingManagement() {
  const { showToast } = useNotification();
  const { sendDepartmentNotification } = useMallOperations();

  const [bays, setBays] = useState([]);
  const [deliveries, setDeliveries] = useState([]);
  const [freightLifts, setFreightLifts] = useState([]);
  const [activeFilter, setActiveFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Gate Pass Modal
  const [showGatePassModal, setShowGatePassModal] = useState(false);
  const [carrierName, setCarrierName] = useState('DHL Global Freight');
  const [trailerNumber, setTrailerNumber] = useState('TR-4819-DHL');
  const [driverName, setDriverName] = useState('Arthur Pendelton');
  const [driverPhone, setDriverPhone] = useState('+1 (555) 304-9988');
  const [tenantRecipient, setTenantRecipient] = useState('Urban Fashion Co.');
  const [palletCount, setPalletCount] = useState(8);
  const [selectedBay, setSelectedBay] = useState('BAY-02');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    setBays(mallLogisticsFreightService.getBays());
    setDeliveries(mallLogisticsFreightService.getDeliveries());
    setFreightLifts(mallLogisticsFreightService.getFreightLifts());
  };

  const handleCreateGatePassSubmit = (e) => {
    e.preventDefault();
    if (!carrierName.trim() || !driverName.trim()) return;

    const newPass = mallLogisticsFreightService.createDeliveryGatePass({
      carrierName,
      trailerNumber,
      driverName,
      driverPhone,
      tenantRecipient,
      palletCount,
      bayId: selectedBay
    });

    loadData();
    setShowGatePassModal(false);

    sendDepartmentNotification({
      targetRole: 'inventory_staff',
      title: `Freight Delivery Docked: ${newPass.carrierName}`,
      message: `${newPass.palletCount} pallets arrived at ${newPass.bayId} for ${newPass.tenantRecipient}.`,
      module: 'Warehouse & Docks',
      customerName: newPass.driverName,
      referenceId: newPass.deliveryId,
      priority: 'Medium',
      link: '/staff/inventory',
      type: 'order'
    });

    showToast(
      `Delivery Gate Pass #${newPass.deliveryId} created! Dock ${newPass.bayId} allocated for ${carrierName}.`,
      'success',
      'Truck Ingress Authorized'
    );
  };

  const handleCompleteUnload = (deliveryId) => {
    mallLogisticsFreightService.completeUnload(deliveryId);
    loadData();
    showToast(`Unload completed for delivery #${deliveryId}! Bay cleared for next inbound freight.`, 'success', 'Bay Cleared');
  };

  const handleExportCSV = () => {
    const headers = 'Delivery ID,Bay,Carrier,Trailer,Driver,Recipient,Pallets,Check-In,Status\n';
    const rows = deliveries
      .map(
        (d) =>
          `"${d.deliveryId}","${d.bayId}","${d.carrierName}","${d.trailerNumber}","${d.driverName}","${d.tenantRecipient}",${d.palletCount},"${d.checkInTime}","${d.status}"`
      )
      .join('\n');

    const blob = new Blob([headers + rows], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `smartmall_dock_manifest_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    showToast('Downloaded Basement 2 Freight Ingress Manifest CSV.', 'success', 'Manifest Exported');
  };

  const filteredDeliveries = deliveries.filter((d) => {
    const matchesSearch =
      d.carrierName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.tenantRecipient.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.deliveryId.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesSearch;
  });

  const activeUnloads = deliveries.filter((d) => d.status.includes('Unloading')).length;

  return (
    <div className="space-y-7 bg-[#171717] text-[#F5F5F5]">
      {/* Top Banner */}
      <div className="rounded-2xl bg-[#242424] border border-[#383838] p-5 sm:p-6 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-xl bg-[#1C1C1C] border border-[#C9A227]/40 text-[#D4AF37]">
              <Truck size={20} />
            </span>
            <span className="text-[10px] font-black uppercase tracking-wider text-[#D4AF37] bg-[#1C1C1C] px-2.5 py-0.5 rounded-full border border-[#C9A227]/30">
              Basement 2 Subterranean Logistics Hub
            </span>
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-[#F5F5F5]">
            Loading Dock Bays & Heavy Freight Elevators
          </h1>
          <p className="text-xs text-[#888888] max-w-xl">
            Real-time management for 6 hydraulic loading bays, freight elevator scheduling, semi-trailer ingress permits, and cold-chain dock staging.
          </p>
        </div>

        <div className="flex items-center gap-2.5 flex-wrap">
          <button
            onClick={() => setShowGatePassModal(true)}
            className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#C9A227] to-[#D4AF37] hover:from-[#B38E1E] hover:to-[#C9A227] text-[#121212] font-black text-xs transition shadow-gold flex items-center gap-1.5"
          >
            <Plus size={14} />
            <span>Create Inbound Gate Pass</span>
          </button>

          <button
            onClick={handleExportCSV}
            className="px-4 py-2.5 rounded-xl bg-[#1C1C1C] hover:bg-[#2B2B2B] text-[#D4AF37] border border-[#C9A227]/40 text-xs font-bold transition flex items-center gap-1.5"
          >
            <Download size={14} />
            <span>Export Dock Manifest</span>
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Active Docked Trucks"
          value={`${activeUnloads} Semi-Trailers`}
          change="Bays 1 & 3 Active"
          icon={<Truck size={18} />}
          color="primary"
        />
        <MetricCard
          title="Heavy Freight Lifts"
          value="2 In Service"
          change="10,000 lbs Max Payload"
          icon={<Layers size={18} />}
          color="emerald"
        />
        <MetricCard
          title="Pallets Received Today"
          value="148 Pallets"
          change="Inventory Staged"
          icon={<CheckCircle2 size={18} />}
          color="gold"
        />
        <MetricCard
          title="Avg Turnaround Time"
          value="38.5 Mins"
          change="Target < 50 Mins"
          icon={<Clock size={18} />}
          color="emerald"
        />
      </div>

      {/* Loading Bays Status Grid */}
      <div className="bg-[#242424] rounded-2xl border border-[#383838] p-5 sm:p-6 space-y-4 shadow-sm">
        <div className="flex items-center justify-between pb-3 border-b border-[#333333]">
          <div>
            <h3 className="font-extrabold text-sm text-[#F5F5F5] flex items-center gap-2">
              <Truck size={16} className="text-[#D4AF37]" />
              <span>Subterranean Loading Docks (Basement 2 Concourse)</span>
            </h3>
            <p className="text-[11px] text-[#888888]">Hydraulic pit levelers, optical dock seals, and safety wheel chocks</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {bays.map((b) => (
            <div
              key={b.id}
              className="p-4 rounded-2xl bg-[#1C1C1C] border border-[#333333] hover:border-[#C9A227]/40 space-y-2.5 transition flex flex-col justify-between"
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="font-black text-xs text-[#D4AF37]">{b.id}</span>
                  <span
                    className={`text-[9px] font-black px-2 py-0.5 rounded-full uppercase ${
                      b.status === 'Occupied'
                        ? 'bg-amber-950/80 text-amber-400 border border-amber-800/40'
                        : b.status === 'Available'
                        ? 'bg-emerald-950/80 text-emerald-400 border border-emerald-800/40'
                        : 'bg-[#242424] text-[#888888] border border-[#333333]'
                    }`}
                  >
                    {b.status}
                  </span>
                </div>

                <h4 className="font-bold text-xs text-[#F5F5F5]">{b.name}</h4>
                <p className="text-[10px] text-[#888888]">Max Length: {b.maxTruckLengthFt} ft • Leveler: {b.hydraulicLevelerStatus}</p>
              </div>

              <div className="pt-2 border-t border-[#2B2B2B] flex items-center justify-between text-[11px]">
                <span className="text-[#666666]">Overhead Shutter:</span>
                <span className="font-bold text-emerald-400">Armed (Automatic)</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Heavy Freight Lifts */}
      <div className="bg-[#242424] rounded-2xl border border-[#383838] p-5 sm:p-6 space-y-4 shadow-sm">
        <div className="flex items-center justify-between pb-3 border-b border-[#333333]">
          <div>
            <h3 className="font-extrabold text-sm text-[#F5F5F5] flex items-center gap-2">
              <Layers size={16} className="text-[#D4AF37]" />
              <span>Heavy Freight Elevators (Direct Store Floor Access)</span>
            </h3>
            <p className="text-[11px] text-[#888888]">Direct vertical transport for pallet jacks and heavy cargo</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {freightLifts.map((lift) => (
            <div
              key={lift.id}
              className="p-4 rounded-2xl bg-[#1C1C1C] border border-[#333333] hover:border-[#C9A227]/40 space-y-2.5 transition flex flex-col justify-between"
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-xs text-[#F5F5F5]">{lift.name}</h4>
                  <span className="text-[9px] font-black bg-emerald-950/80 text-emerald-400 border border-emerald-800/40 px-2 py-0.5 rounded-full">
                    {lift.currentFloor}
                  </span>
                </div>
                <p className="text-[11px] text-[#D4AF37]">{lift.status}</p>

                <div className="grid grid-cols-3 gap-2 text-[11px] pt-1 border-t border-[#2B2B2B]">
                  <div>
                    <span className="text-[#666666] block text-[10px]">Max Payload:</span>
                    <span className="font-bold text-[#F5F5F5]">{lift.capacityLbs.toLocaleString()} lbs</span>
                  </div>
                  <div>
                    <span className="text-[#666666] block text-[10px]">Speed:</span>
                    <span className="font-bold text-[#F5F5F5]">{lift.speedFpm} FPM</span>
                  </div>
                  <div>
                    <span className="text-[#666666] block text-[10px]">Clearance:</span>
                    <span className="font-bold text-cyan-400">{lift.doorClearanceWidthInches}" Width</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Active Inbound Deliveries */}
      <div className="bg-[#242424] rounded-2xl border border-[#383838] p-5 sm:p-6 space-y-4 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#333333]">
          <div>
            <h3 className="font-extrabold text-sm text-[#F5F5F5] flex items-center gap-2">
              <Clock size={16} className="text-[#D4AF37]" />
              <span>Inbound Truck Deliveries Manifest</span>
            </h3>
            <p className="text-[11px] text-[#888888]">Scheduled delivery slots and active freight arrivals</p>
          </div>

          <div className="relative w-full sm:w-72">
            <Search size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#888888]" />
            <input
              type="text"
              placeholder="Search carrier or tenant..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#1C1C1C] border border-[#383838] rounded-xl pl-9 pr-3.5 py-2 text-xs text-[#F5F5F5] outline-none focus:border-[#C9A227]"
            />
          </div>
        </div>

        <div className="space-y-3">
          {filteredDeliveries.map((del) => (
            <div
              key={del.deliveryId}
              className="p-4 rounded-2xl bg-[#1C1C1C] border border-[#333333] hover:border-[#C9A227]/40 space-y-3 transition text-xs shadow-sm"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-[#2B2B2B]">
                <div className="flex items-center gap-2">
                  <span className="font-black text-[#D4AF37]">{del.deliveryId}</span>
                  <span className="font-bold text-[#F5F5F5]">{del.carrierName}</span>
                  <span className="text-[10px] bg-[#242424] text-[#B8B8B8] px-2 py-0.2 rounded border border-[#383838]">
                    {del.trailerNumber}
                  </span>
                  <span className="text-[9px] font-black bg-emerald-950/80 text-emerald-400 border border-emerald-800/40 px-2 py-0.2 rounded-full uppercase">
                    {del.status}
                  </span>
                </div>
                <span className="text-[11px] text-[#888888]">Dock: <b className="text-[#F5F5F5]">{del.bayId}</b> • Check-in: {del.checkInTime}</span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px]">
                <div>
                  <span className="text-[#666666] block text-[10px]">Driver:</span>
                  <span className="font-bold text-[#F5F5F5]">{del.driverName} ({del.driverPhone})</span>
                </div>
                <div>
                  <span className="text-[#666666] block text-[10px]">Tenant Recipient:</span>
                  <span className="font-bold text-[#D4AF37]">{del.tenantRecipient}</span>
                </div>
                <div>
                  <span className="text-[#666666] block text-[10px]">Cargo Volume:</span>
                  <span className="font-bold text-cyan-400">{del.palletCount} Commercial Pallets</span>
                </div>
                <div>
                  <span className="text-[#666666] block text-[10px]">Allocated Lift:</span>
                  <span className="font-bold text-emerald-400">{del.freightElevatorBooked}</span>
                </div>
              </div>

              {del.status.includes('Unloading') && (
                <div className="flex justify-end pt-2 border-t border-[#2B2B2B]">
                  <button
                    onClick={() => handleCompleteUnload(del.deliveryId)}
                    className="px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs transition flex items-center gap-1"
                  >
                    <CheckCircle2 size={13} />
                    <span>Complete Unload & Release Bay</span>
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Gate Pass Modal */}
      {showGatePassModal && (
        <Modal
          isOpen={showGatePassModal}
          onClose={() => setShowGatePassModal(false)}
          title="Create Inbound Delivery Gate Pass"
          size="md"
        >
          <form onSubmit={handleCreateGatePassSubmit} className="space-y-4 text-xs">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-bold text-[#F5F5F5] uppercase tracking-wider mb-1">
                  Freight Carrier Company
                </label>
                <input
                  type="text"
                  required
                  value={carrierName}
                  onChange={(e) => setCarrierName(e.target.value)}
                  className="w-full bg-[#1C1C1C] border border-[#383838] text-[#F5F5F5] p-2.5 rounded-xl text-xs outline-none focus:border-[#C9A227]"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-[#F5F5F5] uppercase tracking-wider mb-1">
                  Trailer / License Plate #
                </label>
                <input
                  type="text"
                  required
                  value={trailerNumber}
                  onChange={(e) => setTrailerNumber(e.target.value)}
                  className="w-full bg-[#1C1C1C] border border-[#383838] text-[#F5F5F5] p-2.5 rounded-xl text-xs outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-bold text-[#F5F5F5] uppercase tracking-wider mb-1">
                  Driver Name & Mobile
                </label>
                <input
                  type="text"
                  required
                  value={driverName}
                  onChange={(e) => setDriverName(e.target.value)}
                  className="w-full bg-[#1C1C1C] border border-[#383838] text-[#F5F5F5] p-2.5 rounded-xl text-xs outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-[#F5F5F5] uppercase tracking-wider mb-1">
                  Tenant Store Recipient
                </label>
                <select
                  value={tenantRecipient}
                  onChange={(e) => setTenantRecipient(e.target.value)}
                  className="w-full bg-[#1C1C1C] border border-[#383838] text-[#F5F5F5] p-2.5 rounded-xl text-xs outline-none"
                >
                  <option value="Urban Fashion Co.">Urban Fashion Co. (Unit 101)</option>
                  <option value="TechHub Electronics">TechHub Electronics (Unit 201)</option>
                  <option value="Food Court & Trattoria Restaurants">Food Court Restaurants (Level 3)</option>
                  <option value="CineMax Multiplex Theater">CineMax Multiplex Theater (Level 3)</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-bold text-[#F5F5F5] uppercase tracking-wider mb-1">
                  Number of Pallets
                </label>
                <input
                  type="number"
                  min="1"
                  required
                  value={palletCount}
                  onChange={(e) => setPalletCount(Number(e.target.value))}
                  className="w-full bg-[#1C1C1C] border border-[#383838] text-[#F5F5F5] p-2.5 rounded-xl text-xs outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-[#F5F5F5] uppercase tracking-wider mb-1">
                  Assign Dock Bay
                </label>
                <select
                  value={selectedBay}
                  onChange={(e) => setSelectedBay(e.target.value)}
                  className="w-full bg-[#1C1C1C] border border-[#383838] text-[#F5F5F5] p-2.5 rounded-xl text-xs outline-none"
                >
                  <option value="BAY-01">Bay 01 - General Freight</option>
                  <option value="BAY-02">Bay 02 - General Freight</option>
                  <option value="BAY-03">Bay 03 - Reefer / Cold Chain</option>
                  <option value="BAY-04">Bay 04 - CineMax Rigging</option>
                </select>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowGatePassModal(false)}
                className="px-4 py-2 rounded-xl bg-[#1C1C1C] border border-[#383838] text-[#B8B8B8] font-bold text-xs"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#C9A227] to-[#D4AF37] text-[#121212] font-black text-xs transition shadow-gold"
              >
                Issue Dock Pass
              </button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
}
