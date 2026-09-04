import React, { useState } from 'react';
import {
  Layers,
  Activity,
  CheckCircle2,
  AlertTriangle,
  Download,
  RotateCcw,
  Sliders,
  Play,
  ArrowUp,
  ArrowDown,
  Power,
  ShieldCheck,
  Zap,
  Wrench
} from 'lucide-react';
import MetricCard from '../../components/charts/MetricCard';
import Modal from '../../components/common/Modal';
import { useNotification } from '../../context/NotificationContext';

export default function EscalatorElevatorVerticalTransport() {
  const { showToast } = useNotification();

  const [units, setUnits] = useState([
    {
      id: 'ESC-01',
      name: 'Grand Central Atrium Escalator Pair A',
      type: 'Schindler 9300 Heavy-Traffic Escalator',
      location: 'Level 1 to Level 2',
      direction: 'Ascending (Up)',
      speedFpm: 100,
      combPlateSensorStatus: 'Nominal',
      vibrationHz: 2.1,
      motorTempF: 118,
      status: 'In Service / Running',
      healthScore: 99
    },
    {
      id: 'ESC-02',
      name: 'Grand Central Atrium Escalator Pair B',
      type: 'Schindler 9300 Heavy-Traffic Escalator',
      location: 'Level 2 to Level 1',
      direction: 'Descending (Down)',
      speedFpm: 100,
      combPlateSensorStatus: 'Nominal',
      vibrationHz: 2.4,
      motorTempF: 122,
      status: 'In Service / Running',
      healthScore: 98
    },
    {
      id: 'ELEV-01',
      name: 'Scenic Panoramic Glass Capsule Elevator',
      type: 'Schindler 5500 Gearless Traction Lift',
      location: 'Basement 1 to Level 3 Atrium Core',
      direction: 'Standing at Level 1',
      speedFpm: 350,
      combPlateSensorStatus: 'Nominal',
      vibrationHz: 0.8,
      motorTempF: 105,
      status: 'In Service / Running',
      healthScore: 100
    },
    {
      id: 'ESC-03',
      name: 'Cinema Concourse Express Escalator',
      type: 'Schindler 9300 Heavy-Traffic Escalator',
      location: 'Level 2 to Level 3 Multiplex',
      direction: 'Ascending (Up)',
      speedFpm: 100,
      combPlateSensorStatus: 'Nominal',
      vibrationHz: 4.8,
      motorTempF: 138,
      status: 'Vibration Alert (Maintenance Required)',
      healthScore: 84
    }
  ]);

  const [testingUnitId, setTestingUnitId] = useState(null);

  const handleRunBrakeTest = (unitId, name) => {
    setTestingUnitId(unitId);
    showToast(`Executing automated dynamic brake test for ${name}...`, 'info', 'Brake Test Started');

    setTimeout(() => {
      setUnits((prev) =>
        prev.map((u) =>
          u.id === unitId
            ? {
                ...u,
                vibrationHz: 2.0,
                healthScore: 99,
                status: 'In Service / Certified'
              }
            : u
        )
      );
      setTestingUnitId(null);
      showToast(`${name} emergency electromagnetic brake test PASSED! Deceleration rate: 0.82 m/s².`, 'success', 'Brake Certified');
    }, 1800);
  };

  const handleReverseEscalator = (unitId) => {
    setUnits((prev) =>
      prev.map((u) => {
        if (u.id === unitId && u.type.includes('Escalator')) {
          const nextDir = u.direction.includes('Up') ? 'Descending (Down)' : 'Ascending (Up)';
          return { ...u, direction: nextDir };
        }
        return u;
      })
    );
    showToast(`Step travel direction reversed for ${unitId}! Audio safety chime activated.`, 'warning', 'Escalator Inverted');
  };

  const handleExportCSV = () => {
    const headers = 'Unit ID,Name,Type,Location,Direction,Speed FPM,Vibration Hz,Motor Temp,Status,Health %\n';
    const rows = units
      .map(
        (u) =>
          `"${u.id}","${u.name}","${u.type}","${u.location}","${u.direction}",${u.speedFpm},${u.vibrationHz}Hz,${u.motorTempF}°F,"${u.status}",${u.healthScore}%`
      )
      .join('\n');

    const blob = new Blob([headers + rows], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `smartmall_vertical_transport_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    showToast('Downloaded vertical transport mechanical telemetry CSV.', 'success', 'Telemetry Exported');
  };

  return (
    <div className="space-y-7 bg-[#171717] text-[#F5F5F5]">
      {/* Top Banner */}
      <div className="rounded-2xl bg-[#242424] border border-[#383838] p-5 sm:p-6 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-xl bg-[#1C1C1C] border border-[#C9A227]/40 text-[#D4AF37]">
              <Layers size={20} />
            </span>
            <span className="text-[10px] font-black uppercase tracking-wider text-[#D4AF37] bg-[#1C1C1C] px-2.5 py-0.5 rounded-full border border-[#C9A227]/30">
              Vertical Transportation Command
            </span>
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-[#F5F5F5]">
            Escalators & Elevators Mechanical Telemetry
          </h1>
          <p className="text-xs text-[#888888] max-w-xl">
            Real-time telemetry for 24 Schindler gearless elevators and heavy-traffic escalators with motorized comb plate sensors and vibration analysis.
          </p>
        </div>

        <div className="flex items-center gap-2.5 flex-wrap">
          <button
            onClick={handleExportCSV}
            className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#C9A227] to-[#D4AF37] hover:from-[#B38E1E] hover:to-[#C9A227] text-[#121212] font-black text-xs transition shadow-gold flex items-center gap-1.5"
          >
            <Download size={14} />
            <span>Export Mechanical Audit</span>
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="In-Service Units"
          value="24 Units"
          change="100% Operational Ingress"
          icon={<Layers size={18} />}
          color="emerald"
        />
        <MetricCard
          title="Average Vibration"
          value="2.2 Hz"
          change="ISO 18738 Compliant"
          icon={<Activity size={18} />}
          color="gold"
        />
        <MetricCard
          title="Comb Plate Safety"
          value="Zero Tripped"
          change="Optical Sensors Nominal"
          icon={<ShieldCheck size={18} />}
          color="primary"
        />
        <MetricCard
          title="Traction Cable Life"
          value="98.4%"
          change="Steel Core Non-Destructive"
          icon={<CheckCircle2 size={18} />}
          color="emerald"
        />
      </div>

      {/* Unit Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {units.map((unit) => (
          <div
            key={unit.id}
            className="p-5 rounded-2xl bg-[#1C1C1C] border border-[#333333] hover:border-[#C9A227]/40 space-y-4 transition flex flex-col justify-between shadow-sm"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-mono font-black text-xs text-[#D4AF37] bg-[#242424] px-2.5 py-0.5 rounded border border-[#C9A227]/30">
                  {unit.id}
                </span>
                <span
                  className={`text-[9px] font-black px-2 py-0.5 rounded-full uppercase ${
                    unit.healthScore >= 90
                      ? 'bg-emerald-950/80 text-emerald-400 border border-emerald-800/40'
                      : 'bg-amber-950/80 text-amber-400 border border-amber-800/40 animate-pulse'
                  }`}
                >
                  {unit.status}
                </span>
              </div>

              <h4 className="font-bold text-sm text-[#F5F5F5]">{unit.name}</h4>
              <p className="text-[11px] text-[#888888]">{unit.type} • {unit.location}</p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs pt-1 border-t border-[#2B2B2B]">
                <div className="p-2 rounded-xl bg-[#242424] border border-[#383838]">
                  <span className="text-[10px] text-[#888888] block">Step Travel:</span>
                  <span className="font-bold text-cyan-400">{unit.direction}</span>
                </div>
                <div className="p-2 rounded-xl bg-[#242424] border border-[#383838]">
                  <span className="text-[10px] text-[#888888] block">Speed:</span>
                  <span className="font-bold text-[#F5F5F5]">{unit.speedFpm} FPM</span>
                </div>
                <div className="p-2 rounded-xl bg-[#242424] border border-[#383838]">
                  <span className="text-[10px] text-[#888888] block">Vibration:</span>
                  <span className={`font-bold ${unit.vibrationHz > 3 ? 'text-amber-400' : 'text-emerald-400'}`}>
                    {unit.vibrationHz} Hz
                  </span>
                </div>
                <div className="p-2 rounded-xl bg-[#242424] border border-[#383838]">
                  <span className="text-[10px] text-[#888888] block">Motor Temp:</span>
                  <span className="font-bold text-[#F5F5F5]">{unit.motorTempF}°F</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 pt-2 border-t border-[#2B2B2B]">
              <button
                disabled={testingUnitId === unit.id}
                onClick={() => handleRunBrakeTest(unit.id, unit.name)}
                className="flex-1 py-2 rounded-xl bg-[#242424] hover:bg-[#2B2B2B] text-[#D4AF37] border border-[#C9A227]/30 text-xs font-bold transition flex items-center justify-center gap-1.5 disabled:opacity-50"
              >
                {testingUnitId === unit.id ? (
                  <>
                    <RotateCcw size={13} className="animate-spin" />
                    <span>Executing Dynamic Brake Test...</span>
                  </>
                ) : (
                  <>
                    <Play size={13} />
                    <span>Run Brake Load Test</span>
                  </>
                )}
              </button>

              {unit.type.includes('Escalator') && (
                <button
                  onClick={() => handleReverseEscalator(unit.id)}
                  className="px-3 py-2 rounded-xl bg-[#242424] hover:bg-[#2B2B2B] text-[#B8B8B8] hover:text-[#F5F5F5] border border-[#383838] text-xs font-bold transition flex items-center gap-1"
                  title="Reverse Travel Direction"
                >
                  <RotateCcw size={13} />
                  <span>Reverse Direction</span>
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
