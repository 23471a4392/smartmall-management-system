import React, { useState, useEffect } from 'react';
import {
  Droplets,
  Activity,
  CheckCircle2,
  Clock,
  Download,
  Filter,
  Search,
  RotateCcw,
  Sliders,
  ShieldCheck,
  Zap,
  Play,
  ArrowRight
} from 'lucide-react';
import MetricCard from '../../components/charts/MetricCard';
import { useNotification } from '../../context/NotificationContext';
import mallWaterUtilityTelemetryService from '../../services/mallWaterUtilityTelemetryService';

export default function WaterUtilityInfrastructureHub() {
  const { showToast } = useNotification();

  const [nodes, setNodes] = useState([]);
  const [summary, setSummary] = useState({});
  const [cyclingNodeId, setCyclingNodeId] = useState(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    setNodes(mallWaterUtilityTelemetryService.getNodes());
    setSummary(mallWaterUtilityTelemetryService.getUtilitySummary());
  };

  const handleTriggerBackwash = (nodeId, name) => {
    setCyclingNodeId(nodeId);
    showToast(`Initiating high-pressure backwash purge on ${name}...`, 'info', 'Backwash Active');

    setTimeout(() => {
      mallWaterUtilityTelemetryService.triggerBackwashCycle(nodeId);
      loadData();
      setCyclingNodeId(null);
      showToast(`Filter backwash purge completed for ${name}! Turbidity restored to nominal 0.15 NTU.`, 'success', 'Filter Regenerated');
    }, 1600);
  };

  const handleExportCSV = () => {
    const headers = 'Node ID,Name,Category,Current Volume (Gal),Max Capacity (Gal),Fill %,Status\n';
    const rows = nodes
      .map((n) => `"${n.nodeId}","${n.name}","${n.category}",${n.currentVolumeGallons},${n.maxCapacityGallons},${n.fillLevelPct}%,"${n.status}"`)
      .join('\n');

    const blob = new Blob([headers + rows], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `smartmall_water_utility_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    showToast('Downloaded Water Utility & Stormwater Infrastructure Telemetry CSV.', 'success', 'Export Complete');
  };

  return (
    <div className="space-y-7 bg-[#171717] text-[#F5F5F5]">
      {/* Top Banner */}
      <div className="rounded-2xl bg-[#242424] border border-[#383838] p-5 sm:p-6 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-xl bg-[#1C1C1C] border border-[#C9A227]/40 text-[#D4AF37]">
              <Droplets size={20} />
            </span>
            <span className="text-[10px] font-black uppercase tracking-wider text-[#D4AF37] bg-[#1C1C1C] px-2.5 py-0.5 rounded-full border border-[#C9A227]/30">
              Subterranean Hydrological Systems
            </span>
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-[#F5F5F5]">
            Water Utilities, Stormwater Retention & Reverse Osmosis
          </h1>
          <p className="text-xs text-[#888888] max-w-xl">
            Real-time SCADA telemetry for the 600,000-gallon Basement 3 stormwater retention vault, graywater bioreactor, cooling tower biocide, and potable RO filtration.
          </p>
        </div>

        <div className="flex items-center gap-2.5 flex-wrap">
          <button
            onClick={handleExportCSV}
            className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#C9A227] to-[#D4AF37] hover:from-[#B38E1E] hover:to-[#C9A227] text-[#121212] font-black text-xs transition shadow-gold flex items-center gap-1.5"
          >
            <Download size={14} />
            <span>Export Water SCADA Audit</span>
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Total Stored Water"
          value={`${(summary.totalWaterStoredGallons || 535500).toLocaleString()} Gal`}
          change="Across All Subterranean Cisterns"
          icon={<Droplets size={18} />}
          color="primary"
        />
        <MetricCard
          title="Graywater Recycled Today"
          value={`${(summary.recycledTodayGallons || 32400).toLocaleString()} Gal`}
          change="Irrigation & Flush Supply"
          icon={<Activity size={18} />}
          color="emerald"
        />
        <MetricCard
          title="Drinking Water Purity"
          value="18 PPM TDS"
          change="Ultra-Pure RO Permeate"
          icon={<CheckCircle2 size={18} />}
          color="gold"
        />
        <MetricCard
          title="Turbidity Compliance"
          value="100.0%"
          change="EPA Standard < 1.0 NTU"
          icon={<ShieldCheck size={18} />}
          color="emerald"
        />
      </div>

      {/* Water Nodes Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {nodes.map((node) => (
          <div
            key={node.nodeId}
            className="p-5 rounded-2xl bg-[#1C1C1C] border border-[#333333] hover:border-[#C9A227]/40 space-y-4 transition flex flex-col justify-between shadow-sm"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-mono font-black text-xs text-[#D4AF37] bg-[#242424] px-2.5 py-0.5 rounded border border-[#C9A227]/30">
                  {node.nodeId}
                </span>
                <span className="text-[9px] font-black bg-emerald-950/80 text-emerald-400 border border-emerald-800/40 px-2 py-0.5 rounded-full uppercase">
                  {node.status}
                </span>
              </div>

              <h4 className="font-bold text-sm text-[#F5F5F5]">{node.name}</h4>
              <p className="text-[11px] text-[#888888]">Category: {node.category}</p>

              {/* Tank Fill Level Progress Bar */}
              <div className="space-y-1 pt-1 border-t border-[#2B2B2B]">
                <div className="flex justify-between text-[11px] text-[#888888]">
                  <span>Basin Fill Level:</span>
                  <span className="font-bold text-[#F5F5F5]">{node.fillLevelPct}% ({node.currentVolumeGallons.toLocaleString()} / {node.maxCapacityGallons.toLocaleString()} Gal)</span>
                </div>
                <div className="w-full bg-[#2B2B2B] h-2 rounded-full overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-cyan-500 to-blue-500 h-full rounded-full transition-all duration-300"
                    style={{ width: `${node.fillLevelPct}%` }}
                  />
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 pt-2 border-t border-[#2B2B2B]">
              <button
                disabled={cyclingNodeId === node.nodeId}
                onClick={() => handleTriggerBackwash(node.nodeId, node.name)}
                className="w-full py-2.5 rounded-xl bg-[#242424] hover:bg-[#2B2B2B] text-[#D4AF37] border border-[#C9A227]/30 text-xs font-bold transition flex items-center justify-center gap-1.5 disabled:opacity-50"
              >
                {cyclingNodeId === node.nodeId ? (
                  <>
                    <RotateCcw size={13} className="animate-spin" />
                    <span>Executing High-Pressure Backwash...</span>
                  </>
                ) : (
                  <>
                    <RotateCcw size={13} />
                    <span>Run Filter Membrane Backwash Cycle</span>
                  </>
                )}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
