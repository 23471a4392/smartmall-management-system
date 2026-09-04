import React, { useState, useEffect } from 'react';
import {
  Car,
  Camera,
  ShieldCheck,
  Zap,
  Lock,
  Unlock,
  RotateCcw,
  CheckCircle2,
  AlertTriangle,
  Download,
  Filter,
  Search,
  BatteryCharging,
  Plus,
  Play
} from 'lucide-react';
import MetricCard from '../../components/charts/MetricCard';
import Modal from '../../components/common/Modal';
import { useNotification } from '../../context/NotificationContext';
import { useMallOperations } from '../../context/MallOperationsContext';
import alprParkingService from '../../services/alprParkingService';

export default function ParkingALPRTerminal() {
  const { showToast } = useNotification();
  const { sendDepartmentNotification } = useMallOperations();

  const [logs, setLogs] = useState([]);
  const [chargers, setChargers] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [gateFilter, setGateFilter] = useState('all');

  // Manual Scan Simulation State
  const [showScanModal, setShowScanModal] = useState(false);
  const [inputPlate, setInputPlate] = useState('CA-7712');
  const [selectedGate, setSelectedGate] = useState('North Main Entrance Gate 1');
  const [direction, setDirection] = useState('Entry');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    setLogs(alprParkingService.getALPRLogs());
    setChargers(alprParkingService.getEVChargers());
  };

  const handleManualScanSubmit = (e) => {
    e.preventDefault();
    if (!inputPlate.trim()) return;

    const newLog = alprParkingService.simulateVehicleGateScan(inputPlate.trim(), selectedGate, direction);
    loadData();
    setShowScanModal(false);

    sendDepartmentNotification({
      targetRole: 'parking_staff',
      title: `ALPR Gate Scan: ${newLog.plateNumber}`,
      message: `${direction} recorded at ${selectedGate}. Confidence: ${newLog.confidencePct}%. Assigned Bay: ${newLog.assignedBay}`,
      module: 'Parking',
      customerName: 'Optical ALPR Camera 01',
      referenceId: newLog.plateNumber,
      priority: 'Low',
      link: '/staff/parking',
      type: 'status_change'
    });

    showToast(
      `Scanned license plate ${newLog.plateNumber}! Barrier gate automatically raised.`,
      'success',
      'Optical Plate Recognized'
    );
  };

  const handleBarrierOverride = (gateName, raise) => {
    alprParkingService.toggleBarrierGateOverride(gateName, raise);
    showToast(
      `${gateName} pneumatic actuator ${raise ? 'RAISED' : 'LOWERED'} by operator override.`,
      raise ? 'warning' : 'info',
      'Barrier Actuator Triggered'
    );
  };

  const handleExportCSV = () => {
    const headers = 'Log ID,Plate Number,Gate,Direction,Timestamp,Confidence,Vehicle Make,Bay,Access Type,Barrier Status\n';
    const rows = logs
      .map(
        (l) =>
          `"${l.id}","${l.plateNumber}","${l.gate}","${l.direction}","${l.timestamp}",${l.confidencePct}%,"${l.vehicleMake}","${l.assignedBay}","${l.accessType}","${l.barrierTriggerStatus}"`
      )
      .join('\n');

    const blob = new Blob([headers + rows], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `smartmall_alpr_logs_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    showToast('Downloaded ALPR camera access audit CSV.', 'success', 'Export Complete');
  };

  const filteredLogs = logs.filter((l) => {
    const matchesGate = gateFilter === 'all' || l.gate.toLowerCase().includes(gateFilter.toLowerCase());
    const matchesSearch =
      l.plateNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      l.vehicleMake.toLowerCase().includes(searchQuery.toLowerCase()) ||
      l.assignedBay.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesGate && matchesSearch;
  });

  const activeChargerLoads = chargers.reduce((sum, c) => sum + (c.currentOutputKw || 0), 0);

  return (
    <div className="space-y-7 bg-[#171717] text-[#F5F5F5]">
      {/* Top Banner */}
      <div className="rounded-2xl bg-[#242424] border border-[#383838] p-5 sm:p-6 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-xl bg-[#1C1C1C] border border-[#C9A227]/40 text-[#D4AF37]">
              <Camera size={20} />
            </span>
            <span className="text-[10px] font-black uppercase tracking-wider text-[#D4AF37] bg-[#1C1C1C] px-2.5 py-0.5 rounded-full border border-[#C9A227]/30">
              Automated License Plate Recognition (ALPR)
            </span>
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-[#F5F5F5]">
            ALPR Camera Telemetry & EV Supercharger Command
          </h1>
          <p className="text-xs text-[#888888] max-w-xl">
            High-speed optical camera OCR tracking at vehicular ingress gates, pneumatic barrier actuator overrides, and 150kW DC fast charger smart-load telemetry.
          </p>
        </div>

        <div className="flex items-center gap-2.5 flex-wrap">
          <button
            onClick={() => setShowScanModal(true)}
            className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#C9A227] to-[#D4AF37] hover:from-[#B38E1E] hover:to-[#C9A227] text-[#121212] font-black text-xs transition shadow-gold flex items-center gap-1.5"
          >
            <Camera size={14} />
            <span>Simulate Plate Capture</span>
          </button>

          <button
            onClick={handleExportCSV}
            className="px-4 py-2.5 rounded-xl bg-[#1C1C1C] hover:bg-[#2B2B2B] text-[#D4AF37] border border-[#C9A227]/40 text-xs font-bold transition flex items-center gap-1.5"
          >
            <Download size={14} />
            <span>Export Optical Logs</span>
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Optical Recognition Rate"
          value="99.2%"
          change="OCR Neural Model v3.4"
          icon={<Camera size={18} />}
          color="emerald"
        />
        <MetricCard
          title="Vehicular Ingress Today"
          value={`${logs.length * 480} Cars`}
          change="North & South Gates"
          icon={<Car size={18} />}
          color="primary"
        />
        <MetricCard
          title="EV Superchargers"
          value={`${chargers.length} Bays`}
          change={`${activeChargerLoads.toFixed(1)} kW Total Draw`}
          icon={<Zap size={18} />}
          color="gold"
        />
        <MetricCard
          title="Barrier Gate Actuators"
          value="6 Gates Nominal"
          change="Pneumatics 4.8 Bar"
          icon={<ShieldCheck size={18} />}
          color="emerald"
        />
      </div>

      {/* EV Supercharger Telemetry Grid */}
      <div className="bg-[#242424] rounded-2xl border border-[#383838] p-5 sm:p-6 space-y-4 shadow-sm">
        <div className="flex items-center justify-between pb-3 border-b border-[#333333]">
          <div>
            <h3 className="font-extrabold text-sm text-[#F5F5F5] flex items-center gap-2">
              <Zap size={16} className="text-[#D4AF37]" />
              <span>Basement 1 EV Charging Stations (150kW DC Fast Chargers)</span>
            </h3>
            <p className="text-[11px] text-[#888888]">Sub-panel 480V three-phase telemetry with kilowatt delivery per session</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {chargers.map((c) => (
            <div
              key={c.chargerId}
              className="p-4 rounded-2xl bg-[#1C1C1C] border border-[#333333] hover:border-[#C9A227]/40 space-y-3 transition flex flex-col justify-between"
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-black text-[#D4AF37] bg-[#242424] px-2 py-0.2 rounded border border-[#C9A227]/30">
                    {c.bayId}
                  </span>
                  <span
                    className={`text-[9px] font-black px-2 py-0.5 rounded-full uppercase ${
                      c.status.includes('Charging')
                        ? 'bg-emerald-950/80 text-emerald-400 border border-emerald-800/40 animate-pulse'
                        : 'bg-[#242424] text-[#888888] border border-[#333333]'
                    }`}
                  >
                    {c.status}
                  </span>
                </div>

                <h4 className="font-bold text-xs text-[#F5F5F5]">{c.connectorType}</h4>
                <p className="text-[10px] text-[#888888]">Vehicle: <b className="text-[#F5F5F5]">{c.activeVehiclePlate}</b></p>

                <div className="space-y-1 text-[11px] text-[#888888] pt-1 border-t border-[#2B2B2B]">
                  <div>Current Output: <b className="text-cyan-400">{c.currentOutputKw} kW</b></div>
                  <div>Energy Delivered: <b className="text-emerald-400">{c.kwhDeliveredSession} kWh</b></div>
                  <div>Battery State of Charge: <b className="text-[#D4AF37]">{c.batterySocPct}%</b></div>
                </div>
              </div>

              {c.batterySocPct > 0 && (
                <div className="w-full bg-[#2B2B2B] h-1.5 rounded-full overflow-hidden">
                  <div className="bg-emerald-400 h-full rounded-full" style={{ width: `${c.batterySocPct}%` }} />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* ALPR Access Logs & Barrier Overrides */}
      <div className="bg-[#242424] rounded-2xl border border-[#383838] p-5 sm:p-6 space-y-4 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#333333]">
          <div>
            <h3 className="font-extrabold text-sm text-[#F5F5F5] flex items-center gap-2">
              <Camera size={16} className="text-[#D4AF37]" />
              <span>Real-Time Optical Camera Access Log</span>
            </h3>
            <p className="text-[11px] text-[#888888]">Instantaneous license plate recognition at vehicular gates</p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => handleBarrierOverride('North Main Gate 1', true)}
              className="px-3 py-1.5 rounded-xl bg-amber-600/80 hover:bg-amber-500 text-white font-bold text-xs transition flex items-center gap-1"
            >
              <Unlock size={12} />
              <span>Force Open Gate 1</span>
            </button>
            <button
              onClick={() => handleBarrierOverride('North Main Gate 1', false)}
              className="px-3 py-1.5 rounded-xl bg-[#1C1C1C] hover:bg-[#2B2B2B] text-[#B8B8B8] border border-[#333333] font-bold text-xs transition flex items-center gap-1"
            >
              <Lock size={12} />
              <span>Lower Gate 1</span>
            </button>
          </div>
        </div>

        {/* Filter and Search */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
          <div className="relative w-full sm:w-80">
            <Search size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#888888]" />
            <input
              type="text"
              placeholder="Search by license plate or vehicle make..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#1C1C1C] border border-[#383838] rounded-xl pl-9 pr-3.5 py-2 text-xs text-[#F5F5F5] outline-none focus:border-[#C9A227]"
            />
          </div>

          <div className="flex items-center gap-2">
            {['all', 'north', 'south'].map((g) => (
              <button
                key={g}
                onClick={() => setGateFilter(g)}
                className={`px-3 py-1.5 rounded-xl text-[11px] font-bold uppercase transition ${
                  gateFilter === g
                    ? 'bg-[#D4AF37] text-[#121212] font-black'
                    : 'bg-[#1C1C1C] text-[#888888] border border-[#333333]'
                }`}
              >
                {g} Gates
              </button>
            ))}
          </div>
        </div>

        {/* Optical Log Cards */}
        <div className="space-y-3">
          {filteredLogs.map((log) => (
            <div
              key={log.id}
              className="p-4 rounded-2xl bg-[#1C1C1C] border border-[#333333] hover:border-[#C9A227]/40 space-y-2.5 transition text-xs shadow-sm"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-[#2B2B2B]">
                <div className="flex items-center gap-2">
                  <span className="font-mono font-black text-sm text-[#D4AF37] bg-[#242424] px-2.5 py-0.5 rounded border border-[#C9A227]/30">
                    {log.plateNumber}
                  </span>
                  <span
                    className={`text-[9px] font-black px-2 py-0.5 rounded-full uppercase ${
                      log.direction === 'Entry'
                        ? 'bg-emerald-950/80 text-emerald-400 border border-emerald-800/40'
                        : 'bg-cyan-950/80 text-cyan-400 border border-cyan-800/40'
                    }`}
                  >
                    {log.direction}
                  </span>
                  <span className="text-[10px] text-[#888888]">{log.gate}</span>
                </div>
                <span className="text-[11px] text-[#888888]">{log.timestamp} • OCR Confidence: <b className="text-emerald-400">{log.confidencePct}%</b></span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px]">
                <div>
                  <span className="text-[#666666] block text-[10px]">Vehicle Visuals:</span>
                  <span className="font-bold text-[#F5F5F5]">{log.vehicleMake}</span>
                </div>
                <div>
                  <span className="text-[#666666] block text-[10px]">Assigned Bay:</span>
                  <span className="font-bold text-cyan-400">{log.assignedBay}</span>
                </div>
                <div>
                  <span className="text-[#666666] block text-[10px]">Access Category:</span>
                  <span className="font-bold text-[#D4AF37]">{log.accessType}</span>
                </div>
                <div>
                  <span className="text-[#666666] block text-[10px]">Barrier Actuator:</span>
                  <span className="font-bold text-emerald-400">{log.barrierTriggerStatus}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Manual Scan Simulation Modal */}
      {showScanModal && (
        <Modal
          isOpen={showScanModal}
          onClose={() => setShowScanModal(false)}
          title="Optical ALPR Camera Capture Simulation"
          size="sm"
        >
          <form onSubmit={handleManualScanSubmit} className="space-y-4 text-xs">
            <div>
              <label className="block text-[11px] font-bold text-[#F5F5F5] uppercase tracking-wider mb-1">
                Vehicle License Plate
              </label>
              <input
                type="text"
                required
                placeholder="e.g. CA-8492"
                value={inputPlate}
                onChange={(e) => setInputPlate(e.target.value.toUpperCase())}
                className="w-full bg-[#1C1C1C] border border-[#383838] text-[#D4AF37] font-mono font-bold p-2.5 rounded-xl text-sm outline-none focus:border-[#C9A227]"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-[#F5F5F5] uppercase tracking-wider mb-1">
                Camera Gate Location
              </label>
              <select
                value={selectedGate}
                onChange={(e) => setSelectedGate(e.target.value)}
                className="w-full bg-[#1C1C1C] border border-[#383838] text-[#F5F5F5] p-2.5 rounded-xl text-xs outline-none"
              >
                <option value="North Main Entrance Gate 1">North Main Entrance Gate 1</option>
                <option value="North Main Exit Gate 2">North Main Exit Gate 2</option>
                <option value="South Entrance Gate 3">South Entrance Gate 3</option>
                <option value="Basement Valet Gate 4">Basement Valet Gate 4</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-[#F5F5F5] uppercase tracking-wider mb-1">
                Travel Direction
              </label>
              <select
                value={direction}
                onChange={(e) => setDirection(e.target.value)}
                className="w-full bg-[#1C1C1C] border border-[#383838] text-[#F5F5F5] p-2.5 rounded-xl text-xs outline-none"
              >
                <option value="Entry">Entry (Ingress)</option>
                <option value="Exit">Exit (Egress)</option>
              </select>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowScanModal(false)}
                className="px-4 py-2 rounded-xl bg-[#1C1C1C] border border-[#383838] text-[#B8B8B8] font-bold text-xs"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#C9A227] to-[#D4AF37] text-[#121212] font-black text-xs transition shadow-gold"
              >
                Trigger Optical Recognition
              </button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
}
