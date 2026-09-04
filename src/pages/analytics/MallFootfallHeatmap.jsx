import React, { useState, useEffect } from 'react';
import {
  Users,
  Activity,
  MapPin,
  TrendingUp,
  Download,
  Filter,
  Play,
  RotateCcw,
  Clock,
  Layers,
  Sparkles,
  BarChart2,
  PieChart,
  Eye
} from 'lucide-react';
import MetricCard from '../../components/charts/MetricCard';
import LineChart from '../../components/charts/LineChart';
import Modal from '../../components/common/Modal';
import { useNotification } from '../../context/NotificationContext';
import footfallAnalyticsService, { MALL_FLOORS, HOURLY_FOOTFALL_DISTRIBUTION } from '../../services/footfallAnalyticsService';

export default function MallFootfallHeatmap() {
  const { showToast } = useNotification();

  const [activeFloor, setActiveFloor] = useState('L1');
  const [nodes, setNodes] = useState([]);
  const [metrics, setMetrics] = useState({});
  const [selectedNode, setSelectedNode] = useState(null);

  useEffect(() => {
    loadFloorData(activeFloor);
  }, [activeFloor]);

  const loadFloorData = (floor) => {
    setNodes(footfallAnalyticsService.getHeatmapNodes(floor));
    setMetrics(footfallAnalyticsService.calculateMallOccupancyMetrics());
  };

  const handleSimulateTick = () => {
    footfallAnalyticsService.simulateLiveFootfallTick();
    loadFloorData(activeFloor);
    showToast('Simulated real-time Wi-Fi probe & turnstile pedestrian movement tick!', 'info', 'Telemetry Updated');
  };

  const handleExportCSV = () => {
    const csvContent = footfallAnalyticsService.exportFootfallReportCSV(activeFloor);
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `smartmall_footfall_${activeFloor}_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    showToast(`Exported ${activeFloor} spatial footfall and dwell-time CSV.`, 'success', 'Heatmap Exported');
  };

  const getDensityColor = (density) => {
    if (density >= 85) return 'bg-rose-500/80 border-rose-400 text-rose-200 shadow-rose-950/50 animate-pulse';
    if (density >= 65) return 'bg-amber-500/80 border-amber-400 text-amber-200 shadow-amber-950/50';
    if (density >= 45) return 'bg-cyan-500/80 border-cyan-400 text-cyan-200 shadow-cyan-950/50';
    return 'bg-emerald-500/80 border-emerald-400 text-emerald-200 shadow-emerald-950/50';
  };

  const currentFloorObj = MALL_FLOORS.find((f) => f.id === activeFloor) || MALL_FLOORS[0];

  const hourlyChartData = HOURLY_FOOTFALL_DISTRIBUTION.map((h) => ({
    label: h.hour.split(' ')[0],
    value: h.visitors
  }));

  return (
    <div className="space-y-7 bg-[#171717] text-[#F5F5F5]">
      {/* Top Banner */}
      <div className="rounded-2xl bg-[#242424] border border-[#383838] p-5 sm:p-6 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-xl bg-[#1C1C1C] border border-[#C9A227]/40 text-[#D4AF37]">
              <Users size={20} />
            </span>
            <span className="text-[10px] font-black uppercase tracking-wider text-[#D4AF37] bg-[#1C1C1C] px-2.5 py-0.5 rounded-full border border-[#C9A227]/30">
              Spatial Intelligence & Density AI
            </span>
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-[#F5F5F5]">
            Mall Footfall, Heatmap & Corridor Dwell-Time
          </h1>
          <p className="text-xs text-[#888888] max-w-xl">
            Real-time optical camera turnstiles, Wi-Fi probe telemetry, and Bluetooth micro-beacon presence monitoring across all 5 architectural mall levels.
          </p>
        </div>

        <div className="flex items-center gap-2.5 flex-wrap">
          <button
            onClick={handleSimulateTick}
            className="px-4 py-2.5 rounded-xl bg-[#1C1C1C] hover:bg-[#2B2B2B] text-cyan-400 border border-cyan-800/40 text-xs font-bold transition flex items-center gap-1.5"
          >
            <RotateCcw size={14} />
            <span>Simulate Traffic Tick</span>
          </button>

          <button
            onClick={handleExportCSV}
            className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#C9A227] to-[#D4AF37] hover:from-[#B38E1E] hover:to-[#C9A227] text-[#121212] font-black text-xs transition shadow-gold flex items-center gap-1.5"
          >
            <Download size={14} />
            <span>Export Heatmap CSV</span>
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Current Mall Population"
          value={`${metrics.currentShoppersInside?.toLocaleString() || 3420} Shoppers`}
          change={`${metrics.capacityUtilizationPct || 40.2}% Safe Capacity`}
          icon={<Users size={18} />}
          color="emerald"
        />
        <MetricCard
          title="Total Footfall Today"
          value={`${metrics.totalFootfallRecordedToday?.toLocaleString() || 62000} Entrants`}
          change="Sensor Turnstiles"
          icon={<Activity size={18} />}
          color="gold"
        />
        <MetricCard
          title="Average Dwell-Time"
          value={`${metrics.avgMallDwellTimeMinutes || 76.4} Mins`}
          change="+8.2m vs industry avg"
          icon={<Clock size={18} />}
          color="primary"
        />
        <MetricCard
          title="Turnstile Flow Rate"
          value={`${metrics.turnstileIngressRatePerMin || 142} / min`}
          change="Peak Ingress Rate"
          icon={<TrendingUp size={18} />}
          color="emerald"
        />
      </div>

      {/* Floor Selection Tabs */}
      <div className="flex items-center gap-2 bg-[#242424] p-1.5 rounded-2xl border border-[#383838] overflow-x-auto">
        {MALL_FLOORS.map((f) => (
          <button
            key={f.id}
            onClick={() => setActiveFloor(f.id)}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition whitespace-nowrap ${
              activeFloor === f.id
                ? 'bg-gradient-to-r from-[#C9A227] to-[#D4AF37] text-[#121212] font-black shadow-gold'
                : 'text-[#888888] hover:text-[#F5F5F5]'
            }`}
          >
            {f.id} — {f.name.split('-')[1] || f.name}
          </button>
        ))}
      </div>

      {/* Interactive Spatial Grid Canvas */}
      <div className="bg-[#242424] rounded-2xl border border-[#383838] p-6 space-y-4 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#333333]">
          <div>
            <h3 className="font-extrabold text-sm text-[#F5F5F5] flex items-center gap-2">
              <MapPin size={16} className="text-[#D4AF37]" />
              <span>{currentFloorObj.name} — Interactive Spatial Density Matrix</span>
            </h3>
            <p className="text-[11px] text-[#888888]">
              Area: {currentFloorObj.totalAreaSqMeters.toLocaleString()} m² • Ingress Gates: {currentFloorObj.entranceGates.join(', ')}
            </p>
          </div>

          <div className="flex items-center gap-3 text-xs">
            <span className="flex items-center gap-1.5 text-[11px] text-[#888888]">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400"></span> Nominal (&lt; 45%)
            </span>
            <span className="flex items-center gap-1.5 text-[11px] text-[#888888]">
              <span className="w-2.5 h-2.5 rounded-full bg-cyan-400"></span> Flow (45-65%)
            </span>
            <span className="flex items-center gap-1.5 text-[11px] text-[#888888]">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400"></span> High (65-85%)
            </span>
            <span className="flex items-center gap-1.5 text-[11px] text-[#888888]">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-400"></span> Congested (&gt; 85%)
            </span>
          </div>
        </div>

        {/* 2D Floor Plan Simulation Canvas */}
        <div className="relative w-full h-80 sm:h-96 rounded-2xl bg-[#171717] border border-[#333333] overflow-hidden p-4">
          {/* Floor grid pattern */}
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#C9A227_1px,transparent_1px)] [background-size:16px_16px]" />

          {/* Spatial Heatmap Sensor Nodes */}
          {nodes.map((node) => (
            <button
              key={node.id}
              onClick={() => setSelectedNode(node)}
              style={{ left: `${node.x}%`, top: `${node.y}%` }}
              className={`absolute -translate-x-1/2 -translate-y-1/2 p-3 rounded-2xl border-2 shadow-xl transition-all duration-300 hover:scale-110 flex flex-col items-center justify-center text-center cursor-pointer ${getDensityColor(
                node.currentDensityPct
              )}`}
            >
              <span className="text-[10px] font-black uppercase tracking-wider">{node.currentDensityPct}%</span>
              <span className="text-[9px] font-bold mt-0.5">{node.shopperCount} pax</span>
            </button>
          ))}

          <div className="absolute bottom-3 left-3 bg-[#1C1C1C]/90 backdrop-blur-md border border-[#383838] p-2.5 rounded-xl text-[10px] text-[#888888]">
            Click any spatial node on the floor map to inspect corridor dwell-time curves and conversion telemetry.
          </div>
        </div>

        {/* Zone Detail Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-2">
          {nodes.map((n) => (
            <div
              key={n.id}
              onClick={() => setSelectedNode(n)}
              className="p-3.5 rounded-xl bg-[#1C1C1C] border border-[#333333] hover:border-[#C9A227]/40 space-y-1.5 transition cursor-pointer text-xs"
            >
              <div className="flex items-center justify-between">
                <span className="font-bold text-[#F5F5F5] truncate">{n.zone}</span>
                <span className="font-black text-[#D4AF37]">{n.currentDensityPct}%</span>
              </div>
              <div className="flex items-center justify-between text-[11px] text-[#888888]">
                <span>Shoppers: <b className="text-[#B8B8B8]">{n.shopperCount}</b></span>
                <span>Dwell: <b className="text-[#B8B8B8]">{n.avgDwellMinutes}m</b></span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Hourly Flow Chart & Funnel Analysis */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2 bg-[#242424] border border-[#383838] p-5 rounded-2xl shadow-sm space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-[#333333]">
            <div>
              <h3 className="font-extrabold text-sm text-[#F5F5F5] flex items-center gap-2">
                <BarChart2 size={16} className="text-[#D4AF37]" />
                <span>Mall-Wide Hourly Traffic Flow & Peak Hours</span>
              </h3>
              <p className="text-[11px] text-[#888888]">Turnstile sensor counts aggregated across 12 shopping hours</p>
            </div>
          </div>
          <LineChart title="Visitors by Hour" data={hourlyChartData} color="#D4AF37" height={220} />
        </div>

        {/* Conversion Funnel */}
        <div className="lg:col-span-1 bg-[#242424] border border-[#383838] p-5 rounded-2xl shadow-sm space-y-4 flex flex-col justify-between">
          <div className="space-y-1">
            <h3 className="font-extrabold text-sm text-[#F5F5F5] flex items-center gap-2">
              <TrendingUp size={16} className="text-emerald-400" />
              <span>Mall Conversion Funnel</span>
            </h3>
            <p className="text-[11px] text-[#888888]">From mall entrance to checkout</p>
          </div>

          <div className="space-y-2.5 text-xs">
            <div className="p-3 rounded-xl bg-[#1C1C1C] border border-[#383838] space-y-1">
              <div className="flex justify-between">
                <span className="text-[#888888]">1. Mall Turnstile Entrants:</span>
                <span className="font-bold text-[#F5F5F5]">62,000 (100%)</span>
              </div>
              <div className="w-full bg-[#2B2B2B] h-1.5 rounded-full overflow-hidden">
                <div className="bg-[#D4AF37] h-full w-full" />
              </div>
            </div>

            <div className="p-3 rounded-xl bg-[#1C1C1C] border border-[#383838] space-y-1">
              <div className="flex justify-between">
                <span className="text-[#888888]">2. Boutique Store Walk-Ins:</span>
                <span className="font-bold text-[#F5F5F5]">38,400 (61.9%)</span>
              </div>
              <div className="w-full bg-[#2B2B2B] h-1.5 rounded-full overflow-hidden">
                <div className="bg-cyan-400 h-full w-[61.9%]" />
              </div>
            </div>

            <div className="p-3 rounded-xl bg-[#1C1C1C] border border-[#383838] space-y-1">
              <div className="flex justify-between">
                <span className="text-[#888888]">3. POS Register Checkouts:</span>
                <span className="font-bold text-emerald-400">18,420 (29.7%)</span>
              </div>
              <div className="w-full bg-[#2B2B2B] h-1.5 rounded-full overflow-hidden">
                <div className="bg-emerald-400 h-full w-[29.7%]" />
              </div>
            </div>
          </div>

          <div className="p-3 rounded-xl bg-[#1C1C1C] border border-[#383838] text-[11px] text-[#888888]">
            Average Basket Size: <b className="text-[#D4AF37]">$118.50</b> per purchasing patron.
          </div>
        </div>
      </div>

      {/* Node Inspection Modal */}
      {selectedNode && (
        <Modal
          isOpen={!!selectedNode}
          onClose={() => setSelectedNode(null)}
          title={`Spatial Node Inspection — ${selectedNode.zone}`}
          size="sm"
        >
          <div className="space-y-4 text-xs">
            <div className="p-3 rounded-xl bg-[#1C1C1C] border border-[#383838] space-y-1">
              <span className="text-[10px] text-[#D4AF37] font-black uppercase">Sensor Telemetry</span>
              <p className="font-bold text-[#F5F5F5]">{selectedNode.zone} ({selectedNode.id})</p>
              <p className="text-[#888888]">Level: {selectedNode.floor} • Status: {selectedNode.status}</p>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-3 rounded-xl bg-[#1C1C1C] border border-[#383838]">
                <span className="text-[10px] text-[#888888] block">Current Density:</span>
                <span className="text-base font-black text-[#D4AF37]">{selectedNode.currentDensityPct}%</span>
              </div>
              <div className="p-3 rounded-xl bg-[#1C1C1C] border border-[#383838]">
                <span className="text-[10px] text-[#888888] block">Shopper Count:</span>
                <span className="text-base font-black text-[#F5F5F5]">{selectedNode.shopperCount} Pax</span>
              </div>
              <div className="p-3 rounded-xl bg-[#1C1C1C] border border-[#383838]">
                <span className="text-[10px] text-[#888888] block">Avg Dwell-Time:</span>
                <span className="text-base font-black text-cyan-400">{selectedNode.avgDwellMinutes} Minutes</span>
              </div>
              <div className="p-3 rounded-xl bg-[#1C1C1C] border border-[#383838]">
                <span className="text-[10px] text-[#888888] block">Ingress Rate:</span>
                <span className="text-base font-black text-emerald-400">18 / min</span>
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <button
                onClick={() => setSelectedNode(null)}
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#C9A227] to-[#D4AF37] text-[#121212] font-black text-xs transition shadow-gold"
              >
                Close Inspection
              </button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
