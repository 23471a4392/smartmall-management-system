import React, { useState, useEffect } from 'react';
import {
  Zap,
  Sun,
  Activity,
  BatteryCharging,
  Sliders,
  Play,
  RotateCcw,
  ShieldCheck,
  AlertTriangle,
  Download,
  CheckCircle2,
  Clock,
  Thermometer,
  Gauge,
  Cpu,
  Power,
  Layers,
  Leaf
} from 'lucide-react';
import MetricCard from '../../components/charts/MetricCard';
import LineChart from '../../components/charts/LineChart';
import Modal from '../../components/common/Modal';
import { useNotification } from '../../context/NotificationContext';
import { useTheme } from '../../context/ThemeContext';
import mallIoTDataService from '../../services/mallIoTDataService';

export default function SmartEnergyGrid() {
  const { showToast } = useNotification();
  const { formatPrice } = useTheme();

  const [energyNodes, setEnergyNodes] = useState([]);
  const [metrics, setMetrics] = useState({});
  const [selectedChiller, setSelectedChiller] = useState(null);
  const [targetTempF, setTargetTempF] = useState(44.0);
  const [isLoadSheddingActive, setIsLoadSheddingActive] = useState(false);
  const [testingGenId, setTestingGenId] = useState(null);

  useEffect(() => {
    loadData();
    const interval = setInterval(() => {
      loadData();
    }, 10000);
    return () => clearInterval(interval);
  }, []);

  const loadData = () => {
    const nodes = mallIoTDataService.getEnergyNodes();
    setEnergyNodes(nodes);
    setMetrics(mallIoTDataService.calculateMallEnergyTotals());
  };

  const handleAdjustSetpointSubmit = (e) => {
    e.preventDefault();
    if (!selectedChiller) return;

    mallIoTDataService.adjustChillerSetpoint(selectedChiller.id, Number(targetTempF));
    loadData();
    showToast(
      `Adjusted ${selectedChiller.name} chilled water supply setpoint to ${targetTempF}°F. COP re-optimized!`,
      'success',
      'HVAC Setpoint Applied'
    );
    setSelectedChiller(null);
  };

  const handleRunGeneratorTest = (genId, genName) => {
    setTestingGenId(genId);
    showToast(`Initiating 100% load transfer automated test for ${genName}...`, 'info', 'Generator Test Started');

    setTimeout(() => {
      mallIoTDataService.executeEmergencyGeneratorTest(genId);
      loadData();
      setTestingGenId(null);
      showToast(`${genName} test passed! Transferred emergency load in 8.4s with 0% voltage sag.`, 'success', 'Generator Certified');
    }, 1800);
  };

  const handleToggleLoadShedding = () => {
    const nextState = !isLoadSheddingActive;
    setIsLoadSheddingActive(nextState);
    if (nextState) {
      showToast(
        'Emergency Peak-Demand Load Shedding ACTIVATED! Non-critical decorative atrium lighting dimmed by 40%.',
        'warning',
        'Power Shedding Active'
      );
    } else {
      showToast(
        'Load Shedding deactivated. All mall circuits restored to nominal utility grid distribution.',
        'success',
        'Nominal Power Restored'
      );
    }
  };

  const handleExportAudit = () => {
    const headers = 'Node ID,Name,Zone,Type,Load kW / Output kW,Status,Health Score\n';
    const rows = energyNodes
      .map(
        (n) =>
          `"${n.id}","${n.name}","${n.zone}","${n.capacityTons ? 'Chiller' : n.capacityKwPeak ? 'Solar' : 'Generator'}","${n.currentLoadKw || n.currentOutputKw || 0}","${n.status}","${n.healthScore || 100}%"`
      )
      .join('\n');

    const blob = new Blob([headers + rows], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `smartmall_energy_audit_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    showToast('Downloaded comprehensive Mall Energy & HVAC Sustainability Audit CSV.', 'success', 'Audit Exported');
  };

  const chillerNodes = energyNodes.filter((n) => n.id.startsWith('chiller'));
  const solarNodes = energyNodes.filter((n) => n.id.startsWith('solar'));
  const generatorNodes = energyNodes.filter((n) => n.id.startsWith('generator'));

  const powerTrendData = [
    { label: '06:00', value: 720 },
    { label: '08:00', value: 1150 },
    { label: '10:00', value: 1680 },
    { label: '12:00', value: 2120 },
    { label: '14:00', value: 2280 },
    { label: '16:00', value: 1980 },
    { label: '18:00', value: 1740 },
    { label: '20:00', value: 1390 },
    { label: '22:00', value: 920 }
  ];

  return (
    <div className="space-y-7 bg-[#171717] text-[#F5F5F5]">
      {/* Top Banner */}
      <div className="rounded-2xl bg-[#242424] border border-[#383838] p-5 sm:p-6 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-xl bg-[#1C1C1C] border border-[#C9A227]/40 text-[#D4AF37]">
              <Zap size={20} />
            </span>
            <span className="text-[10px] font-black uppercase tracking-wider text-[#D4AF37] bg-[#1C1C1C] px-2.5 py-0.5 rounded-full border border-[#C9A227]/30">
              High-Voltage Substation & Chiller Plant
            </span>
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-[#F5F5F5]">
            Smart Energy Grid & Sustainability Command
          </h1>
          <p className="text-xs text-[#888888] max-w-xl">
            Live telemetry for 3,200 Ton central centrifugal chillers, 1.2MW rooftop bifacial solar PV arrays, and dual 2500kVA emergency generator transfer switches.
          </p>
        </div>

        <div className="flex items-center gap-2.5 flex-wrap">
          <button
            onClick={handleToggleLoadShedding}
            className={`px-4 py-2.5 rounded-xl font-bold text-xs transition flex items-center gap-1.5 shadow-sm ${
              isLoadSheddingActive
                ? 'bg-rose-600 hover:bg-rose-500 text-white animate-pulse'
                : 'bg-[#1C1C1C] hover:bg-[#2B2B2B] text-[#D4AF37] border border-[#C9A227]/40'
            }`}
          >
            <Power size={14} />
            <span>{isLoadSheddingActive ? 'Deactivate Load Shedding' : 'Trigger Peak Shedding'}</span>
          </button>

          <button
            onClick={handleExportAudit}
            className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#C9A227] to-[#D4AF37] hover:from-[#B38E1E] hover:to-[#C9A227] text-[#121212] font-black text-xs transition shadow-gold flex items-center gap-1.5"
          >
            <Download size={14} />
            <span>Export Energy Audit</span>
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Total HVAC Load"
          value={`${metrics.totalHvacDemandKw || 1466} kW`}
          change="Dual Chiller Plants Active"
          icon={<Thermometer size={18} />}
          color="primary"
        />
        <MetricCard
          title="Rooftop Solar PV"
          value={`${metrics.totalSolarGenerationKw || 893} kW`}
          change={`${metrics.solarOffsetPct || 37.8}% of Mall Demand`}
          icon={<Sun size={18} />}
          color="gold"
        />
        <MetricCard
          title="Net Grid Draw"
          value={`${metrics.netGridDemandKw || 2023} kW`}
          change="Utility Feeder 11kV"
          icon={<Activity size={18} />}
          color="emerald"
        />
        <MetricCard
          title="Carbon Saved Today"
          value={`${metrics.carbonSavedKgToday || 3000} kg CO₂`}
          change={`${formatPrice(metrics.dailyUtilityCostSaved || 1000)} saved`}
          icon={<Leaf size={18} />}
          color="emerald"
        />
      </div>

      {/* Grid Demand Trend & Quick Controls */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2 bg-[#242424] border border-[#383838] p-5 rounded-2xl shadow-sm">
          <div className="flex items-center justify-between pb-3 border-b border-[#333333] mb-4">
            <div>
              <h3 className="font-extrabold text-sm text-[#F5F5F5] flex items-center gap-2">
                <Activity size={16} className="text-[#D4AF37]" />
                <span>24-Hour Mall Electrical Demand vs Peak Tariff ($/kWh)</span>
              </h3>
              <p className="text-[11px] text-[#888888]">Real-time power curve sampled every 15 minutes from 11kV switchgear</p>
            </div>
          </div>
          <LineChart title="Mall Demand Profile (kW)" data={powerTrendData} color="#D4AF37" height={220} />
        </div>

        {/* Solar Generation Widget */}
        <div className="lg:col-span-1 bg-[#242424] border border-[#383838] p-5 rounded-2xl shadow-sm space-y-4 flex flex-col justify-between">
          <div className="space-y-2">
            <h3 className="font-extrabold text-sm text-[#F5F5F5] flex items-center gap-2">
              <Sun size={16} className="text-amber-400" />
              <span>Solar PV Microgrid Telemetry</span>
            </h3>
            <p className="text-[11px] text-[#888888]">1,200 kWp Bifacial Rooftop Array with Inverter MPPT Trackers</p>
          </div>

          <div className="space-y-3">
            {solarNodes.map((s) => (
              <div key={s.id} className="p-3.5 rounded-xl bg-[#1C1C1C] border border-[#333333] space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-xs text-[#F5F5F5]">{s.name}</span>
                  <span className="text-[9px] font-black bg-[#242424] text-emerald-400 border border-emerald-800/40 px-2 py-0.5 rounded-full">
                    {s.status}
                  </span>
                </div>
                <div className="flex items-center justify-between text-xs text-[#888888]">
                  <span>Instant Output: <b className="text-amber-400">{s.currentOutputKw} kW</b></span>
                  <span>Irradiance: <b>{s.irradianceWm2} W/m²</b></span>
                </div>
                <div className="w-full bg-[#2B2B2B] h-1.5 rounded-full overflow-hidden">
                  <div className="bg-amber-400 h-full rounded-full" style={{ width: `${(s.currentOutputKw / s.capacityKwPeak) * 100}%` }} />
                </div>
              </div>
            ))}
          </div>

          <div className="p-3 rounded-xl bg-[#1C1C1C] border border-[#383838] flex items-center justify-between text-xs text-[#B8B8B8]">
            <span>Today's Total Solar Harvest:</span>
            <span className="font-black text-[#D4AF37]">5,820 kWh</span>
          </div>
        </div>
      </div>

      {/* Central Chiller Plants Management Section */}
      <div className="bg-[#242424] rounded-2xl border border-[#383838] p-5 sm:p-6 space-y-4 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#333333]">
          <div>
            <h3 className="font-extrabold text-sm text-[#F5F5F5] flex items-center gap-2">
              <Thermometer size={16} className="text-[#D4AF37]" />
              <span>Central Chilled Water HVAC Plants (3,200 Tons Total Capacity)</span>
            </h3>
            <p className="text-[11px] text-[#888888]">
              Automated cooling tower fans, variable frequency water pumps, and supply temperature setpoints
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {chillerNodes.map((c) => (
            <div
              key={c.id}
              className="p-4 rounded-2xl bg-[#1C1C1C] border border-[#333333] hover:border-[#C9A227]/40 space-y-3 transition flex flex-col justify-between"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span
                    className={`text-[9px] font-black px-2 py-0.5 rounded-full uppercase ${
                      c.status === 'Running'
                        ? 'bg-emerald-950/80 text-emerald-400 border border-emerald-800/40'
                        : 'bg-[#242424] text-[#888888] border border-[#333333]'
                    }`}
                  >
                    {c.status}
                  </span>
                  <span className="text-[10px] text-[#888888]">Health: <b className="text-emerald-400">{c.healthScore}%</b></span>
                </div>

                <h4 className="font-bold text-xs text-[#F5F5F5]">{c.name}</h4>
                <p className="text-[10px] text-[#777777]">{c.zone} • {c.capacityTons} Tons</p>

                <div className="grid grid-cols-2 gap-2 text-[11px] pt-1 border-t border-[#2B2B2B]">
                  <div>
                    <span className="text-[#666666] block text-[10px]">Power Load:</span>
                    <span className="font-bold text-[#F5F5F5]">{c.currentLoadKw} kW</span>
                  </div>
                  <div>
                    <span className="text-[#666666] block text-[10px]">Flow Rate:</span>
                    <span className="font-bold text-[#F5F5F5]">{c.flowRateGpm} GPM</span>
                  </div>
                  <div>
                    <span className="text-[#666666] block text-[10px]">Supply Temp:</span>
                    <span className="font-bold text-cyan-400">{c.chilledWaterSupplyTempF}°F</span>
                  </div>
                  <div>
                    <span className="text-[#666666] block text-[10px]">COP Efficiency:</span>
                    <span className="font-bold text-[#D4AF37]">{c.copEfficiency} COP</span>
                  </div>
                </div>
              </div>

              <button
                onClick={() => {
                  setSelectedChiller(c);
                  setTargetTempF(c.chilledWaterSupplyTempF);
                }}
                className="w-full mt-2 py-2 rounded-xl bg-[#242424] hover:bg-[#2B2B2B] text-[#D4AF37] border border-[#C9A227]/30 text-xs font-bold transition flex items-center justify-center gap-1.5"
              >
                <Sliders size={13} />
                <span>Adjust Temp Setpoint</span>
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Emergency Diesel Generator Units Section */}
      <div className="bg-[#242424] rounded-2xl border border-[#383838] p-5 sm:p-6 space-y-4 shadow-sm">
        <div className="flex items-center justify-between pb-3 border-b border-[#333333]">
          <div>
            <h3 className="font-extrabold text-sm text-[#F5F5F5] flex items-center gap-2">
              <Cpu size={16} className="text-[#D4AF37]" />
              <span>Standby Emergency Diesel Generators (4,500 kVA Total Prime Power)</span>
            </h3>
            <p className="text-[11px] text-[#888888]">
              Automated transfer switch (ATS) monitors with 72-hour bulk underground diesel reserve
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {generatorNodes.map((g) => (
            <div
              key={g.id}
              className="p-4 rounded-2xl bg-[#1C1C1C] border border-[#333333] hover:border-[#C9A227]/40 space-y-3 transition flex flex-col justify-between"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-xs text-[#F5F5F5]">{g.name}</h4>
                  <span className="text-[9px] font-black bg-[#242424] text-cyan-400 border border-cyan-800/40 px-2 py-0.5 rounded-full">
                    {g.status}
                  </span>
                </div>
                <p className="text-[10px] text-[#777777]">{g.zone} • {g.capacityKva} kVA Prime Output</p>

                <div className="grid grid-cols-3 gap-2 text-[11px] pt-1 border-t border-[#2B2B2B]">
                  <div>
                    <span className="text-[#666666] block text-[10px]">Fuel Level:</span>
                    <span className="font-bold text-emerald-400">{g.fuelTankLevelPct}%</span>
                  </div>
                  <div>
                    <span className="text-[#666666] block text-[10px]">Starter Battery:</span>
                    <span className="font-bold text-[#F5F5F5]">{g.batteryVoltage} VDC</span>
                  </div>
                  <div>
                    <span className="text-[#666666] block text-[10px]">Oil Pressure:</span>
                    <span className="font-bold text-[#F5F5F5]">{g.oilPressurePsi} PSI</span>
                  </div>
                </div>

                <div className="p-2.5 rounded-xl bg-[#242424] border border-[#383838] text-[10px] text-[#888888]">
                  <span className="text-[#D4AF37] font-bold block mb-0.5">Last Certified Test: {g.lastTestDate}</span>
                  {g.testResult}
                </div>
              </div>

              <button
                disabled={testingGenId === g.id}
                onClick={() => handleRunGeneratorTest(g.id, g.name)}
                className="w-full mt-2 py-2 rounded-xl bg-[#242424] hover:bg-[#2B2B2B] text-emerald-400 border border-emerald-800/40 text-xs font-bold transition flex items-center justify-center gap-1.5 disabled:opacity-50"
              >
                {testingGenId === g.id ? (
                  <>
                    <RotateCcw size={13} className="animate-spin" />
                    <span>Executing Full Load Transfer...</span>
                  </>
                ) : (
                  <>
                    <Play size={13} />
                    <span>Run Auto Load Transfer Test</span>
                  </>
                )}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Adjust Setpoint Modal */}
      {selectedChiller && (
        <Modal
          isOpen={!!selectedChiller}
          onClose={() => setSelectedChiller(null)}
          title={`Adjust HVAC Setpoint — ${selectedChiller.name}`}
          size="sm"
        >
          <form onSubmit={handleAdjustSetpointSubmit} className="space-y-4 text-xs">
            <div className="p-3 rounded-xl bg-[#1C1C1C] border border-[#383838] space-y-1">
              <span className="text-[10px] text-[#888888] uppercase font-bold">Chiller Details</span>
              <p className="font-bold text-[#F5F5F5]">{selectedChiller.name}</p>
              <p className="text-[#888888]">Current Supply Temp: {selectedChiller.chilledWaterSupplyTempF}°F • Capacity: {selectedChiller.capacityTons} Tons</p>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-[#F5F5F5] uppercase tracking-wider mb-1.5">
                Target Chilled Water Supply Temp (°F)
              </label>
              <input
                type="number"
                step="0.1"
                min="40.0"
                max="50.0"
                value={targetTempF}
                onChange={(e) => setTargetTempF(e.target.value)}
                className="w-full bg-[#1C1C1C] border border-[#383838] text-[#F5F5F5] p-2.5 rounded-xl text-xs outline-none focus:border-[#C9A227]"
              />
              <span className="text-[10px] text-[#888888] mt-1 block">Recommended operating band: 42.0°F - 46.0°F</span>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setSelectedChiller(null)}
                className="px-4 py-2 rounded-xl bg-[#1C1C1C] border border-[#383838] text-[#B8B8B8] font-bold text-xs"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#C9A227] to-[#D4AF37] text-[#121212] font-black text-xs transition shadow-gold"
              >
                Apply Setpoint
              </button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
}
