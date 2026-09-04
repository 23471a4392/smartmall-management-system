import React, { useState, useEffect } from 'react';
import {
  Cpu,
  Activity,
  AlertTriangle,
  CheckCircle2,
  Filter,
  Search,
  Wrench,
  RotateCcw,
  Sliders,
  Download,
  Volume2,
  VolumeX,
  Layers,
  MapPin,
  Clock,
  ShieldAlert,
  Wind,
  Droplets,
  Zap,
  Radio
} from 'lucide-react';
import MetricCard from '../../components/charts/MetricCard';
import Modal from '../../components/common/Modal';
import { useNotification } from '../../context/NotificationContext';
import { useMallOperations } from '../../context/MallOperationsContext';
import mallIoTDataService, { SENSOR_TYPES, SENSOR_STATUSES, ZONES } from '../../services/mallIoTDataService';

export default function BuildingManagementHub() {
  const { showToast } = useNotification();
  const { sendDepartmentNotification } = useMallOperations();

  const [sensors, setSensors] = useState([]);
  const [activeZoneFilter, setActiveZoneFilter] = useState('all');
  const [activeTypeFilter, setActiveTypeFilter] = useState('all');
  const [activeStatusFilter, setActiveStatusFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSensorForDiag, setSelectedSensorForDiag] = useState(null);
  const [diagReport, setDiagReport] = useState(null);
  const [buzzerSilenced, setBuzzerSilenced] = useState(false);

  useEffect(() => {
    loadSensors();
  }, []);

  const loadSensors = () => {
    const list = mallIoTDataService.getSensors();
    setSensors(list);
  };

  const handleRecalibrate = (sensorId, sensorName) => {
    mallIoTDataService.recalibrateSensor(sensorId);
    loadSensors();
    showToast(
      `Sensor "${sensorName}" recalibrated successfully! Sensor telemetry reset to factory benchmark.`,
      'success',
      'Sensor Recalibrated'
    );
  };

  const handleRunDiagnostics = (sensor) => {
    setSelectedSensorForDiag(sensor);
    const report = mallIoTDataService.triggerSensorDiagnostics(sensor.id);
    setDiagReport(report);
  };

  const handleDispatchTechnician = (sensor) => {
    sendDepartmentNotification({
      targetRole: 'maintenance_staff',
      title: `BMS Sensor Dispatch: ${sensor.name}`,
      message: `Urgent field inspection dispatched to ${sensor.zoneName}. Telemetry reading: ${sensor.reading} ${sensor.unit}`,
      module: 'Engineering & MNT',
      customerName: 'BMS Telemetry Engine',
      referenceId: sensor.id,
      priority: 'High',
      link: '/staff/maintenance',
      type: 'service'
    });

    showToast(
      `Field maintenance technician dispatched to ${sensor.zoneName} for inspection!`,
      'success',
      'Work Order Issued'
    );
  };

  const handleSilenceBuzzer = () => {
    setBuzzerSilenced(!buzzerSilenced);
    if (!buzzerSilenced) {
      showToast('BMS audio alarm buzzer silenced for 60 minutes.', 'info', 'Alarm Silenced');
    } else {
      showToast('BMS audio alarm buzzer re-armed.', 'warning', 'Alarm Armed');
    }
  };

  const handleExportCSV = () => {
    const headers = 'Sensor ID,Name,Zone,Type,Reading,Unit,Optimal Range,Status,Last Calibrated\n';
    const rows = sensors
      .map(
        (s) =>
          `"${s.id}","${s.name}","${s.zoneName}","${s.type}","${s.reading}","${s.unit}","${s.optimalRange || 'Nominal'}","${s.status}","${s.lastCalibrated}"`
      )
      .join('\n');

    const blob = new Blob([headers + rows], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `smartmall_bms_sensors_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    showToast('Downloaded BMS Telemetry & Diagnostics Log CSV.', 'success', 'Export Complete');
  };

  const filteredSensors = sensors.filter((s) => {
    const matchesZone = activeZoneFilter === 'all' || s.zoneId === activeZoneFilter;
    const matchesType = activeTypeFilter === 'all' || s.type === activeTypeFilter;
    const matchesStatus = activeStatusFilter === 'all' || s.status.toLowerCase() === activeStatusFilter.toLowerCase();
    const matchesSearch =
      s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.zoneName.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesZone && matchesType && matchesStatus && matchesSearch;
  });

  const optimalCount = sensors.filter((s) => s.status === SENSOR_STATUSES.OPTIMAL).length;
  const warningCount = sensors.filter((s) => s.status === SENSOR_STATUSES.WARNING).length;
  const criticalCount = sensors.filter((s) => s.status === SENSOR_STATUSES.CRITICAL).length;

  const getStatusBadge = (status) => {
    switch (status) {
      case SENSOR_STATUSES.OPTIMAL:
        return 'bg-emerald-950/80 text-emerald-400 border border-emerald-800/40';
      case SENSOR_STATUSES.NOMINAL:
        return 'bg-[#242424] text-cyan-400 border border-cyan-800/40';
      case SENSOR_STATUSES.WARNING:
        return 'bg-amber-950/80 text-amber-400 border border-amber-800/40 animate-pulse';
      case SENSOR_STATUSES.CRITICAL:
        return 'bg-rose-950/80 text-rose-400 border border-rose-800/40 animate-pulse';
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
              <Cpu size={20} />
            </span>
            <span className="text-[10px] font-black uppercase tracking-wider text-[#D4AF37] bg-[#1C1C1C] px-2.5 py-0.5 rounded-full border border-[#C9A227]/30">
              Building Management System (BMS)
            </span>
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-[#F5F5F5]">
            IoT Sensor Telemetry & Diagnostics Command
          </h1>
          <p className="text-xs text-[#888888] max-w-xl">
            Centralized telemetry for escalator vibration pickups, elevator cabin strain sensors, indoor air quality (AQI) monitors, and water leak detectors across all 9 mall zones.
          </p>
        </div>

        <div className="flex items-center gap-2.5 flex-wrap">
          <button
            onClick={handleSilenceBuzzer}
            className={`px-4 py-2.5 rounded-xl font-bold text-xs transition flex items-center gap-1.5 ${
              buzzerSilenced
                ? 'bg-amber-600/80 hover:bg-amber-500 text-white'
                : 'bg-[#1C1C1C] hover:bg-[#2B2B2B] text-[#B8B8B8] border border-[#333333]'
            }`}
          >
            {buzzerSilenced ? <VolumeX size={14} /> : <Volume2 size={14} />}
            <span>{buzzerSilenced ? 'Buzzer Silenced' : 'Silence Alarm'}</span>
          </button>

          <button
            onClick={handleExportCSV}
            className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#C9A227] to-[#D4AF37] hover:from-[#B38E1E] hover:to-[#C9A227] text-[#121212] font-black text-xs transition shadow-gold flex items-center gap-1.5"
          >
            <Download size={14} />
            <span>Export Sensor Logs</span>
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Online Sensors"
          value={`${sensors.length} Nodes`}
          change="100% Mesh Connected"
          icon={<Radio size={18} />}
          color="primary"
        />
        <MetricCard
          title="Optimal Calibration"
          value={`${optimalCount} Sensors`}
          change="Zero Drift Detected"
          icon={<CheckCircle2 size={18} />}
          color="emerald"
        />
        <MetricCard
          title="Telemetry Warnings"
          value={`${warningCount} Alerts`}
          change="Escalator Vib High"
          icon={<AlertTriangle size={18} />}
          color="gold"
        />
        <MetricCard
          title="Critical Faults"
          value={`${criticalCount} Faults`}
          change="0 Sensor Failures"
          icon={<ShieldAlert size={18} />}
          color="emerald"
        />
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-[#242424] border border-[#383838] p-4 sm:p-5 rounded-2xl shadow-sm space-y-3">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="relative w-full sm:w-80">
            <Search size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#888888]" />
            <input
              type="text"
              placeholder="Search sensor by name, ID or zone..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#1C1C1C] border border-[#383838] rounded-xl pl-9 pr-3.5 py-2 text-xs text-[#F5F5F5] outline-none focus:border-[#C9A227]"
            />
          </div>

          <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0">
            {['all', 'optimal', 'warning', 'critical'].map((st) => (
              <button
                key={st}
                onClick={() => setActiveStatusFilter(st)}
                className={`px-3 py-1.5 rounded-xl text-[11px] font-bold uppercase transition ${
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

        {/* Zone Selector Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
          <button
            onClick={() => setActiveZoneFilter('all')}
            className={`px-2.5 py-1 rounded-lg text-[11px] font-bold whitespace-nowrap transition ${
              activeZoneFilter === 'all'
                ? 'bg-[#C9A227] text-[#121212]'
                : 'bg-[#1C1C1C] text-[#888888] border border-[#333333]'
            }`}
          >
            All Zones ({sensors.length})
          </button>
          {ZONES.map((z) => (
            <button
              key={z.id}
              onClick={() => setActiveZoneFilter(z.id)}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-bold whitespace-nowrap transition ${
                activeZoneFilter === z.id
                  ? 'bg-[#C9A227] text-[#121212]'
                  : 'bg-[#1C1C1C] text-[#888888] border border-[#333333]'
              }`}
            >
              {z.name.split('-')[1] || z.name}
            </button>
          ))}
        </div>
      </div>

      {/* Sensor Nodes Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredSensors.map((s) => (
          <div
            key={s.id}
            className="p-4 rounded-2xl bg-[#1C1C1C] border border-[#333333] hover:border-[#C9A227]/40 space-y-3 transition flex flex-col justify-between shadow-sm"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-black text-[#D4AF37] bg-[#242424] px-2 py-0.5 rounded border border-[#C9A227]/30">
                  {s.id}
                </span>
                <span className={`text-[9px] font-black px-2 py-0.5 rounded-full uppercase ${getStatusBadge(s.status)}`}>
                  {s.status}
                </span>
              </div>

              <h4 className="font-bold text-xs text-[#F5F5F5]">{s.name}</h4>
              <p className="text-[10px] text-[#777777] flex items-center gap-1">
                <MapPin size={11} className="text-[#D4AF37]" />
                <span>{s.zoneName}</span>
              </p>

              {/* Main Reading Pill */}
              <div className="p-2.5 rounded-xl bg-[#242424] border border-[#383838] flex items-center justify-between text-xs">
                <div>
                  <span className="text-[10px] text-[#888888] block">Live Telemetry:</span>
                  <span className="text-sm font-black text-[#F5F5F5]">
                    {s.reading} <span className="text-[10px] text-[#D4AF37]">{s.unit}</span>
                  </span>
                </div>
                <div className="text-right text-[10px] text-[#888888]">
                  <span>Target Range:</span>
                  <span className="block font-semibold text-emerald-400">{s.optimalRange || 'Nominal'}</span>
                </div>
              </div>

              {/* Sub-parameters */}
              {s.co2Ppm && (
                <div className="grid grid-cols-3 gap-1.5 text-[10px] text-[#888888] pt-1">
                  <div>CO₂: <b className="text-[#F5F5F5]">{s.co2Ppm} ppm</b></div>
                  <div>PM2.5: <b className="text-[#F5F5F5]">{s.pm25Ugm3} µg</b></div>
                  <div>VOC: <b className="text-[#F5F5F5]">{s.vocPpb} ppb</b></div>
                </div>
              )}
              {s.bearingTempF && (
                <div className="grid grid-cols-2 gap-1.5 text-[10px] text-[#888888] pt-1">
                  <div>Bearing Temp: <b className="text-[#F5F5F5]">{s.bearingTempF}°F</b></div>
                  <div>Motor Load: <b className="text-[#F5F5F5]">{s.motorLoadPct}%</b></div>
                </div>
              )}
              {s.passengerCountEstimated !== undefined && (
                <div className="grid grid-cols-2 gap-1.5 text-[10px] text-[#888888] pt-1">
                  <div>Passengers: <b className="text-[#F5F5F5]">{s.passengerCountEstimated}</b></div>
                  <div>Door Cycles: <b className="text-[#F5F5F5]">{s.doorCycleCountToday}</b></div>
                </div>
              )}
            </div>

            <div className="flex items-center gap-2 pt-2 border-t border-[#2B2B2B]">
              <button
                onClick={() => handleRunDiagnostics(s)}
                className="flex-1 py-1.5 rounded-xl bg-[#242424] hover:bg-[#2B2B2B] text-[#B8B8B8] hover:text-[#F5F5F5] border border-[#383838] text-[11px] font-bold transition flex items-center justify-center gap-1"
              >
                <Activity size={12} />
                <span>Diagnostics</span>
              </button>

              <button
                onClick={() => handleRecalibrate(s.id, s.name)}
                className="py-1.5 px-3 rounded-xl bg-[#242424] hover:bg-[#2B2B2B] text-[#D4AF37] border border-[#C9A227]/30 text-[11px] font-bold transition flex items-center justify-center gap-1"
                title="Recalibrate"
              >
                <RotateCcw size={12} />
                <span>Calibrate</span>
              </button>

              {s.status === SENSOR_STATUSES.WARNING && (
                <button
                  onClick={() => handleDispatchTechnician(s)}
                  className="py-1.5 px-3 rounded-xl bg-amber-600 hover:bg-amber-500 text-white text-[11px] font-bold transition flex items-center justify-center gap-1"
                  title="Dispatch Technician"
                >
                  <Wrench size={12} />
                  <span>Dispatch</span>
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Diagnostics Report Modal */}
      {selectedSensorForDiag && diagReport && (
        <Modal
          isOpen={!!selectedSensorForDiag}
          onClose={() => setSelectedSensorForDiag(null)}
          title={`Diagnostic Report — ${selectedSensorForDiag.name}`}
          size="md"
        >
          <div className="space-y-4 text-xs">
            <div className="p-3.5 rounded-xl bg-[#1C1C1C] border border-[#383838] space-y-1">
              <span className="text-[10px] text-[#D4AF37] font-black uppercase">Sensor Identification</span>
              <p className="font-bold text-[#F5F5F5]">{selectedSensorForDiag.name} ({selectedSensorForDiag.id})</p>
              <p className="text-[#888888]">{selectedSensorForDiag.zoneName} • Transceiver Firmware: {diagReport.firmwareVersion}</p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              <div className="p-2.5 rounded-xl bg-[#1C1C1C] border border-[#383838] text-center">
                <span className="text-[10px] text-[#888888] block">RF Signal:</span>
                <span className="font-bold text-emerald-400">{diagReport.signalStrengthDbm} dBm</span>
              </div>
              <div className="p-2.5 rounded-xl bg-[#1C1C1C] border border-[#383838] text-center">
                <span className="text-[10px] text-[#888888] block">PoE Latency:</span>
                <span className="font-bold text-emerald-400">{diagReport.latencyMs} ms</span>
              </div>
              <div className="p-2.5 rounded-xl bg-[#1C1C1C] border border-[#383838] text-center">
                <span className="text-[10px] text-[#888888] block">Packet Loss:</span>
                <span className="font-bold text-emerald-400">{diagReport.packetLossPct}%</span>
              </div>
              <div className="p-2.5 rounded-xl bg-[#1C1C1C] border border-[#383838] text-center">
                <span className="text-[10px] text-[#888888] block">Voltage:</span>
                <span className="font-bold text-emerald-400">{diagReport.operatingVoltage} V</span>
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-[#1C1C1C] border border-emerald-800/40 text-[#B8B8B8] space-y-1">
              <div className="flex items-center gap-1.5 text-emerald-400 font-bold">
                <CheckCircle2 size={14} />
                <span>Automated Hardware Verification Result</span>
              </div>
              <p className="text-[11px] leading-relaxed">{diagReport.diagnosticVerdict}</p>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setSelectedSensorForDiag(null)}
                className="px-4 py-2 rounded-xl bg-[#1C1C1C] border border-[#383838] text-[#B8B8B8] font-bold text-xs"
              >
                Close Report
              </button>
              <button
                onClick={() => {
                  handleRecalibrate(selectedSensorForDiag.id, selectedSensorForDiag.name);
                  setSelectedSensorForDiag(null);
                }}
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#C9A227] to-[#D4AF37] text-[#121212] font-black text-xs transition shadow-gold"
              >
                Recalibrate Now
              </button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
