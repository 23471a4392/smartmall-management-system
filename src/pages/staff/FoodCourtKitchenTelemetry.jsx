import React, { useState } from 'react';
import {
  Utensils,
  Thermometer,
  ShieldAlert,
  Wind,
  Droplets,
  CheckCircle2,
  AlertTriangle,
  Download,
  RotateCcw,
  Sliders,
  Flame,
  Plus,
  ArrowRight,
  Clock,
  Sparkles
} from 'lucide-react';
import MetricCard from '../../components/charts/MetricCard';
import Modal from '../../components/common/Modal';
import { useNotification } from '../../context/NotificationContext';
import { useMallOperations } from '../../context/MallOperationsContext';

export default function FoodCourtKitchenTelemetry() {
  const { showToast } = useNotification();
  const { sendDepartmentNotification } = useMallOperations();

  const [coolers, setCoolers] = useState([
    {
      id: 'CLR-FC-01',
      kitchen: 'Burger Bistro & Smokehouse',
      type: 'Walk-In Cold Storage Meat Locker',
      currentTempF: 35.8,
      optimalRange: '34.0°F - 38.0°F',
      humidityPct: 84,
      defrostCycleStatus: 'Standby',
      healthScore: 99,
      status: 'Optimal (FDA Compliant)'
    },
    {
      id: 'CLR-FC-02',
      kitchen: 'Artisanal Sushi & Poke Bar',
      type: 'Super-Deep Sashimi Blast Freezer',
      currentTempF: -18.4,
      optimalRange: '-22.0°F - -15.0°F',
      humidityPct: 40,
      defrostCycleStatus: 'Standby',
      healthScore: 98,
      status: 'Optimal (FDA Compliant)'
    },
    {
      id: 'CLR-FC-03',
      kitchen: 'Napoli Wood-Fired Pizza Trattoria',
      type: 'Dough Proofing & Dairy Refrigerator',
      currentTempF: 38.5,
      optimalRange: '35.0°F - 40.0°F',
      humidityPct: 78,
      defrostCycleStatus: 'Running Defrost',
      healthScore: 94,
      status: 'Optimal (FDA Compliant)'
    }
  ]);

  const [greaseTraps, setGreaseTraps] = useState([
    {
      id: 'GT-01',
      location: 'Central Food Court Main Underfloor Pit',
      capacityGallons: 2500,
      currentGreaseLevelPct: 68,
      fatsOilsGreaseInches: 14.2,
      lastPumpDate: '2024-09-28',
      status: 'Nominal'
    },
    {
      id: 'GT-02',
      location: 'Wok & Asian Grill Dedicated Grease Interceptor',
      capacityGallons: 1500,
      currentGreaseLevelPct: 82,
      fatsOilsGreaseInches: 18.5,
      lastPumpDate: '2024-09-20',
      status: 'PUMPING REQUIRED (Exceeds 75%)'
    }
  ]);

  const [selectedCooler, setSelectedCooler] = useState(null);
  const [manualTempReading, setManualTempReading] = useState(36.0);

  const handleUpdateCoolerTemp = (e) => {
    e.preventDefault();
    if (!selectedCooler) return;

    setCoolers((prev) =>
      prev.map((c) =>
        c.id === selectedCooler.id
          ? {
              ...c,
              currentTempF: Number(manualTempReading),
              healthScore: manualTempReading > 40 ? 82 : 98,
              status: manualTempReading > 40 ? 'High Temp Warning' : 'Optimal (FDA Compliant)'
            }
          : c
      )
    );

    setSelectedCooler(null);
    showToast(
      `Calibrated temperature reading of ${manualTempReading}°F logged for ${selectedCooler.kitchen}!`,
      'success',
      'Telemetry Updated'
    );
  };

  const handleScheduleGreasePump = (trap) => {
    sendDepartmentNotification({
      targetRole: 'maintenance_staff',
      title: `Grease Interceptor Pump Work Order: ${trap.id}`,
      message: `${trap.location} reached ${trap.currentGreaseLevelPct}% capacity (${trap.fatsOilsGreaseInches} inches). Hydro-vac tanker dispatched.`,
      module: 'Food Court',
      customerName: 'Kitchen Health Telemetry',
      referenceId: trap.id,
      priority: 'High',
      link: '/staff/maintenance',
      type: 'service'
    });

    setGreaseTraps((prev) =>
      prev.map((g) => (g.id === trap.id ? { ...g, currentGreaseLevelPct: 15, status: 'Pump Dispatched' } : g))
    );

    showToast(`Dispatched environmental vacuum truck for grease trap ${trap.id}!`, 'success', 'Pump Scheduled');
  };

  const handleExportCSV = () => {
    const headers = 'ID,Kitchen,Type,Current Temp (°F),Optimal Range,Status\n';
    const rows = coolers.map((c) => `"${c.id}","${c.kitchen}","${c.type}",${c.currentTempF},"${c.optimalRange}","${c.status}"`).join('\n');
    const blob = new Blob([headers + rows], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `smartmall_kitchen_health_audit_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    showToast('Downloaded Food Court Environmental Health Inspection Log CSV.', 'success', 'Audit Exported');
  };

  return (
    <div className="space-y-7 bg-[#171717] text-[#F5F5F5]">
      {/* Top Banner */}
      <div className="rounded-2xl bg-[#242424] border border-[#383838] p-5 sm:p-6 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-xl bg-[#1C1C1C] border border-[#C9A227]/40 text-[#D4AF37]">
              <Utensils size={20} />
            </span>
            <span className="text-[10px] font-black uppercase tracking-wider text-[#D4AF37] bg-[#1C1C1C] px-2.5 py-0.5 rounded-full border border-[#C9A227]/30">
              Kitchen Environmental Health
            </span>
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-[#F5F5F5]">
            Food Court Kitchen Telemetry & Health Compliance
          </h1>
          <p className="text-xs text-[#888888] max-w-xl">
            Continuous walk-in cooler temperature sensors, automated commercial grease interceptor levels, and exhaust hood CFM airflow telemetry.
          </p>
        </div>

        <div className="flex items-center gap-2.5 flex-wrap">
          <button
            onClick={handleExportCSV}
            className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#C9A227] to-[#D4AF37] hover:from-[#B38E1E] hover:to-[#C9A227] text-[#121212] font-black text-xs transition shadow-gold flex items-center gap-1.5"
          >
            <Download size={14} />
            <span>Export Health Audit Log</span>
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Monitored Coolers"
          value={`${coolers.length} Walk-Ins`}
          change="100% FDA Temperature Band"
          icon={<Thermometer size={18} />}
          color="emerald"
        />
        <MetricCard
          title="Grease Interceptors"
          value="2 Traps"
          change="1 Unit Exceeds 75%"
          icon={<Droplets size={18} />}
          color="gold"
        />
        <MetricCard
          title="Range Hood Exhaust"
          value="18,500 CFM"
          change="Negative Pressure Active"
          icon={<Wind size={18} />}
          color="primary"
        />
        <MetricCard
          title="Sanitizer PPM"
          value="200 PPM"
          change="Quaternary Ammonium Standard"
          icon={<Sparkles size={18} />}
          color="emerald"
        />
      </div>

      {/* Walk-in Coolers Telemetry Grid */}
      <div className="bg-[#242424] rounded-2xl border border-[#383838] p-5 sm:p-6 space-y-4 shadow-sm">
        <div className="flex items-center justify-between pb-3 border-b border-[#333333]">
          <div>
            <h3 className="font-extrabold text-sm text-[#F5F5F5] flex items-center gap-2">
              <Thermometer size={16} className="text-[#D4AF37]" />
              <span>Commercial Walk-In Coolers & Blast Freezers Telemetry</span>
            </h3>
            <p className="text-[11px] text-[#888888]">Automated temperature probes sampled every 60 seconds</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {coolers.map((c) => (
            <div
              key={c.id}
              className="p-4 rounded-2xl bg-[#1C1C1C] border border-[#333333] hover:border-[#C9A227]/40 space-y-3 transition flex flex-col justify-between"
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-black text-[#D4AF37] bg-[#242424] px-2 py-0.2 rounded border border-[#C9A227]/30">
                    {c.id}
                  </span>
                  <span className="text-[9px] font-black bg-emerald-950/80 text-emerald-400 border border-emerald-800/40 px-2 py-0.5 rounded-full uppercase">
                    {c.status}
                  </span>
                </div>

                <h4 className="font-bold text-xs text-[#F5F5F5]">{c.kitchen}</h4>
                <p className="text-[10px] text-[#888888]">{c.type}</p>

                <div className="p-2.5 rounded-xl bg-[#242424] border border-[#383838] flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-[#888888] block">Live Temperature:</span>
                    <span className="text-base font-black text-cyan-400">{c.currentTempF}°F</span>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] text-[#888888] block">FDA Safe Band:</span>
                    <span className="text-[11px] font-semibold text-emerald-400">{c.optimalRange}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between text-[11px] text-[#888888] pt-1">
                  <span>Humidity: <b>{c.humidityPct}%</b></span>
                  <span>Defrost: <b>{c.defrostCycleStatus}</b></span>
                </div>
              </div>

              <button
                onClick={() => {
                  setSelectedCooler(c);
                  setManualTempReading(c.currentTempF);
                }}
                className="w-full mt-2 py-2 rounded-xl bg-[#242424] hover:bg-[#2B2B2B] text-[#D4AF37] border border-[#C9A227]/30 text-xs font-bold transition flex items-center justify-center gap-1"
              >
                <Sliders size={12} />
                <span>Calibrate / Log Temp</span>
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Grease Interceptors Status */}
      <div className="bg-[#242424] rounded-2xl border border-[#383838] p-5 sm:p-6 space-y-4 shadow-sm">
        <div className="flex items-center justify-between pb-3 border-b border-[#333333]">
          <div>
            <h3 className="font-extrabold text-sm text-[#F5F5F5] flex items-center gap-2">
              <Droplets size={16} className="text-[#D4AF37]" />
              <span>Commercial Grease Interceptors & Waste Water Pits</span>
            </h3>
            <p className="text-[11px] text-[#888888]">Submerged ultrasonic grease level sensors (Pumping mandatory at 75% capacity)</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {greaseTraps.map((trap) => (
            <div
              key={trap.id}
              className={`p-4 rounded-2xl border space-y-3 transition flex flex-col justify-between ${
                trap.currentGreaseLevelPct >= 75
                  ? 'bg-amber-950/30 border-amber-800/60'
                  : 'bg-[#1C1C1C] border-[#333333]'
              }`}
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-xs text-[#F5F5F5]">{trap.location}</span>
                  <span
                    className={`text-[9px] font-black px-2 py-0.5 rounded-full uppercase ${
                      trap.currentGreaseLevelPct >= 75
                        ? 'bg-amber-600 text-white animate-pulse'
                        : 'bg-emerald-950/80 text-emerald-400 border border-emerald-800/40'
                    }`}
                  >
                    {trap.status}
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-2 text-[11px] pt-1 border-t border-[#2B2B2B]">
                  <div>
                    <span className="text-[#666666] block text-[10px]">Tank Capacity:</span>
                    <span className="font-bold text-[#F5F5F5]">{trap.capacityGallons.toLocaleString()} Gal</span>
                  </div>
                  <div>
                    <span className="text-[#666666] block text-[10px]">Grease Level:</span>
                    <span className="font-bold text-amber-400">{trap.currentGreaseLevelPct}%</span>
                  </div>
                  <div>
                    <span className="text-[#666666] block text-[10px]">FOG Blanket:</span>
                    <span className="font-bold text-[#F5F5F5]">{trap.fatsOilsGreaseInches}"</span>
                  </div>
                </div>

                <div className="w-full bg-[#2B2B2B] h-2 rounded-full overflow-hidden mt-1">
                  <div
                    className={`h-full rounded-full ${trap.currentGreaseLevelPct >= 75 ? 'bg-amber-500' : 'bg-emerald-500'}`}
                    style={{ width: `${trap.currentGreaseLevelPct}%` }}
                  />
                </div>
              </div>

              {trap.currentGreaseLevelPct >= 75 && (
                <button
                  onClick={() => handleScheduleGreasePump(trap)}
                  className="w-full mt-2 py-2 rounded-xl bg-amber-600 hover:bg-amber-500 text-white text-xs font-bold transition flex items-center justify-center gap-1.5"
                >
                  <Droplets size={13} />
                  <span>Dispatch Vacuum Pumping Truck</span>
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Cooler Temp Modal */}
      {selectedCooler && (
        <Modal
          isOpen={!!selectedCooler}
          onClose={() => setSelectedCooler(null)}
          title={`Log Cooler Temperature — ${selectedCooler.kitchen}`}
          size="sm"
        >
          <form onSubmit={handleUpdateCoolerTemp} className="space-y-4 text-xs">
            <div>
              <label className="block text-[11px] font-bold text-[#F5F5F5] uppercase tracking-wider mb-1">
                Calibrated Temperature (°F)
              </label>
              <input
                type="number"
                step="0.1"
                required
                value={manualTempReading}
                onChange={(e) => setManualTempReading(e.target.value)}
                className="w-full bg-[#1C1C1C] border border-[#383838] text-cyan-400 font-bold text-sm p-2.5 rounded-xl outline-none focus:border-[#C9A227]"
              />
              <span className="text-[10px] text-[#888888] mt-1 block">Optimal Safe Band: {selectedCooler.optimalRange}</span>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setSelectedCooler(null)}
                className="px-4 py-2 rounded-xl bg-[#1C1C1C] border border-[#383838] text-[#B8B8B8] font-bold text-xs"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#C9A227] to-[#D4AF37] text-[#121212] font-black text-xs transition shadow-gold"
              >
                Save Certified Reading
              </button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
}
