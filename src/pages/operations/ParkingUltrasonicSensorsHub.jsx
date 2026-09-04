import React, { useState, useEffect } from 'react';
import {
  Car,
  Zap,
  CheckCircle2,
  Clock,
  Download,
  Filter,
  Search,
  Plus,
  ArrowRight,
  RotateCcw,
  Sliders,
  ShieldCheck,
  Radio,
  Layers
} from 'lucide-react';
import MetricCard from '../../components/charts/MetricCard';
import { useNotification } from '../../context/NotificationContext';
import parkingGuidanceSensorService from '../../services/parkingGuidanceSensorService';

export default function ParkingUltrasonicSensorsHub() {
  const { showToast } = useNotification();

  const [bays, setBays] = useState([]);
  const [stats, setStats] = useState({});
  const [activeLevelFilter, setActiveLevelFilter] = useState('all');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    setBays(parkingGuidanceSensorService.getBays());
    setStats(parkingGuidanceSensorService.getGuidanceStats());
  };

  const handleToggleBay = (bayCode) => {
    const updated = parkingGuidanceSensorService.toggleBayOccupancy(bayCode);
    loadData();
    if (updated.occupied) {
      showToast(`Vehicle docked at stall ${bayCode}! Overhead LED turned RED.`, 'info', 'Stall Occupied');
    } else {
      showToast(`Vehicle departed stall ${bayCode}! Overhead LED turned GREEN.`, 'success', 'Stall Vacant');
    }
  };

  const handleExportCSV = () => {
    const headers = 'Bay Code,Level,Aisle,Type,Occupied,Plate,Dwell Mins,LED Color\n';
    const rows = bays
      .map(
        (b) =>
          `"${b.bayCode}","${b.level}","${b.aisle}","${b.type}",${b.occupied},"${b.vehiclePlate || 'None'}",${b.dwellMinutes},"${b.ledColor}"`
      )
      .join('\n');

    const blob = new Blob([headers + rows], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `smartmall_parking_sensors_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    showToast('Downloaded ultrasonic parking guidance stall telemetry CSV.', 'success', 'Telemetry Exported');
  };

  const filteredBays = bays.filter(
    (b) => activeLevelFilter === 'all' || b.level.toLowerCase().includes(activeLevelFilter.toLowerCase())
  );

  const getLedIndicatorClass = (ledColor) => {
    switch (ledColor) {
      case 'Red':
        return 'bg-rose-500 shadow-[0_0_12px_rgba(244,63,94,0.8)] animate-pulse';
      case 'Green':
        return 'bg-emerald-500 shadow-[0_0_12px_rgba(16,185,129,0.8)]';
      case 'Blue':
        return 'bg-cyan-500 shadow-[0_0_12px_rgba(6,182,212,0.8)]';
      case 'Purple':
      case 'Amber':
        return 'bg-amber-400 shadow-[0_0_12px_rgba(251,191,36,0.8)]';
      default:
        return 'bg-emerald-500';
    }
  };

  return (
    <div className="space-y-7 bg-[#171717] text-[#F5F5F5]">
      {/* Top Banner */}
      <div className="rounded-2xl bg-[#242424] border border-[#383838] p-5 sm:p-6 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-xl bg-[#1C1C1C] border border-[#C9A227]/40 text-[#D4AF37]">
              <Radio size={20} />
            </span>
            <span className="text-[10px] font-black uppercase tracking-wider text-[#D4AF37] bg-[#1C1C1C] px-2.5 py-0.5 rounded-full border border-[#C9A227]/30">
              Ultrasonic Parking Guidance System (PGS)
            </span>
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-[#F5F5F5]">
            Overhead Ultrasonic Bay Sensors & LED Guidance
          </h1>
          <p className="text-xs text-[#888888] max-w-xl">
            Live ultrasonic detector telemetry across 850 subterranean stalls, RGB over-bay LED indicators, and automated lane directional matrices.
          </p>
        </div>

        <div className="flex items-center gap-2.5 flex-wrap">
          <button
            onClick={handleExportCSV}
            className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#C9A227] to-[#D4AF37] hover:from-[#B38E1E] hover:to-[#C9A227] text-[#121212] font-black text-xs transition shadow-gold flex items-center gap-1.5"
          >
            <Download size={14} />
            <span>Export Sensor Telemetry</span>
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Overall Occupancy Rate"
          value={`${stats.occupancyRatePct || 55.6}%`}
          change={`${stats.occupiedStalls || 5} / ${stats.monitoredStalls || 9} Stalls Taken`}
          icon={<Car size={18} />}
          color="gold"
        />
        <MetricCard
          title="Vacant Open Stalls"
          value={`${stats.vacantStalls || 4} Bays`}
          change="Green LED Stalls"
          icon={<CheckCircle2 size={18} />}
          color="emerald"
        />
        <MetricCard
          title="EV Superchargers Free"
          value={`${stats.evChargersAvailable || 1} Bays`}
          change="150kW DC Fast Charge"
          icon={<Zap size={18} />}
          color="primary"
        />
        <MetricCard
          title="Guidance Uptime"
          value="100.0%"
          change="All Overhead Beacons Active"
          icon={<Radio size={18} />}
          color="emerald"
        />
      </div>

      {/* Filter by Level */}
      <div className="bg-[#242424] border border-[#383838] p-3 rounded-2xl flex items-center gap-2">
        <span className="text-xs font-bold text-[#888888] uppercase tracking-wider px-2">Select Sub-Level:</span>
        {['all', 'basement 1', 'basement 2'].map((lvl) => (
          <button
            key={lvl}
            onClick={() => setActiveLevelFilter(lvl)}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold uppercase transition ${
              activeLevelFilter === lvl
                ? 'bg-[#D4AF37] text-[#121212] font-black'
                : 'bg-[#1C1C1C] text-[#888888] border border-[#333333]'
            }`}
          >
            {lvl}
          </button>
        ))}
      </div>

      {/* Stall Grid Visualizer */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredBays.map((bay) => (
          <div
            key={bay.bayCode}
            className="p-5 rounded-2xl bg-[#1C1C1C] border border-[#333333] hover:border-[#C9A227]/40 space-y-3.5 transition flex flex-col justify-between shadow-sm"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className={`w-3.5 h-3.5 rounded-full ${getLedIndicatorClass(bay.ledColor)}`} />
                  <span className="font-mono font-black text-sm text-[#F5F5F5]">{bay.bayCode}</span>
                </div>
                <span
                  className={`text-[9px] font-black px-2 py-0.5 rounded-full uppercase ${
                    bay.occupied
                      ? 'bg-rose-950/80 text-rose-400 border border-rose-800/40'
                      : 'bg-emerald-950/80 text-emerald-400 border border-emerald-800/40'
                  }`}
                >
                  {bay.occupied ? 'Occupied' : 'Vacant'}
                </span>
              </div>

              <div className="space-y-1 text-xs">
                <p className="text-[#888888]">{bay.level} • {bay.aisle}</p>
                <p className="font-bold text-[#D4AF37]">{bay.type}</p>
              </div>

              <div className="p-2.5 rounded-xl bg-[#242424] border border-[#383838] text-[11px] text-[#888888] flex items-center justify-between">
                <span>Vehicle Plate:</span>
                <span className="font-mono font-bold text-[#F5F5F5]">{bay.vehiclePlate || '—'}</span>
              </div>
            </div>

            <button
              onClick={() => handleToggleBay(bay.bayCode)}
              className="w-full py-2.5 rounded-xl bg-[#242424] hover:bg-[#2B2B2B] text-[#D4AF37] border border-[#C9A227]/30 text-xs font-bold transition flex items-center justify-center gap-1.5"
            >
              <Car size={13} />
              <span>{bay.occupied ? 'Simulate Vehicle Egress (Depart)' : 'Simulate Vehicle Ingress (Park)'}</span>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
