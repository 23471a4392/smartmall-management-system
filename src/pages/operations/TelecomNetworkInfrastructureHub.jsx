import React, { useState, useEffect } from 'react';
import {
  Wifi,
  Radio,
  Activity,
  CheckCircle2,
  Clock,
  Download,
  RotateCcw,
  Sliders,
  ShieldCheck,
  Zap,
  Globe,
  ArrowRight,
  Server
} from 'lucide-react';
import MetricCard from '../../components/charts/MetricCard';
import { useNotification } from '../../context/NotificationContext';
import mallTelecomNetworkService from '../../services/mallTelecomNetworkService';

export default function TelecomNetworkInfrastructureHub() {
  const { showToast } = useNotification();

  const [nodes, setNodes] = useState([]);
  const [circuits, setCircuits] = useState([]);
  const [testingRf, setTestingRf] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    setNodes(mallTelecomNetworkService.getNodes());
    setCircuits(mallTelecomNetworkService.getCircuits());
  };

  const handleSimulateFailover = () => {
    mallTelecomNetworkService.simulateFailover();
    loadData();
    showToast('BGP Failover Engaged: Primary traffic seamlessly routed to Zayo Secondary 10G Circuit (0.0ms drop)!', 'warning', 'Circuit Diverted');
  };

  const handleResetCircuits = () => {
    mallTelecomNetworkService.resetCircuits();
    loadData();
    showToast('Primary Dark Fiber Ring restored to nominal transmission state.', 'success', 'Primary Ring Online');
  };

  const handleRunRfScan = () => {
    setTestingRf(true);
    showToast('Executing RF spectrum frequency sweep across all small cells...', 'info', 'RF Sweep Initiated');

    setTimeout(() => {
      setTestingRf(false);
      showToast('RF Spectrum Sweep Complete: Zero co-channel interference detected across 3.7 GHz and Wi-Fi 6E (6 GHz band)!', 'success', 'Spectrum Certified');
    }, 1800);
  };

  const handleExportCSV = () => {
    const headers = 'Node ID,Name,Carrier Bands,Connected Devices,Tx Power dBm,SNR dB,Downlink Mbps,Uplink Mbps,Status\n';
    const rows = nodes
      .map(
        (n) =>
          `"${n.nodeId}","${n.name}","${n.carrierBands}",${n.connectedDevices},${n.txPowerDbm},${n.snrDb},${n.downlinkMbps},${n.uplinkMbps},"${n.status}"`
      )
      .join('\n');

    const blob = new Blob([headers + rows], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `smartmall_telecom_network_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    showToast('Downloaded Indoor Telecom & 5G DAS Infrastructure Telemetry CSV.', 'success', 'Telemetry Exported');
  };

  const totalConnectedUsers = nodes.reduce((sum, n) => sum + n.connectedDevices, 0);

  return (
    <div className="space-y-7 bg-[#171717] text-[#F5F5F5]">
      {/* Top Banner */}
      <div className="rounded-2xl bg-[#242424] border border-[#383838] p-5 sm:p-6 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-xl bg-[#1C1C1C] border border-[#C9A227]/40 text-[#D4AF37]">
              <Wifi size={20} />
            </span>
            <span className="text-[10px] font-black uppercase tracking-wider text-[#D4AF37] bg-[#1C1C1C] px-2.5 py-0.5 rounded-full border border-[#C9A227]/30">
              Indoor 5G DAS & Enterprise Wi-Fi 6E
            </span>
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-[#F5F5F5]">
            Telecom Infrastructure & Neutral-Host 5G DAS
          </h1>
          <p className="text-xs text-[#888888] max-w-xl">
            In-building small cell antennas for Verizon, AT&T, and T-Mobile 5G Ultra-Wideband, redundant dual 10Gbps dark fiber uplinks, and FirstNet public safety radio repeaters.
          </p>
        </div>

        <div className="flex items-center gap-2.5 flex-wrap">
          <button
            onClick={handleRunRfScan}
            disabled={testingRf}
            className="px-4 py-2.5 rounded-xl bg-[#1C1C1C] hover:bg-[#2B2B2B] text-[#D4AF37] border border-[#C9A227]/40 text-xs font-bold transition flex items-center gap-1.5 disabled:opacity-50"
          >
            {testingRf ? <RotateCcw size={14} className="animate-spin" /> : <Radio size={14} />}
            <span>{testingRf ? 'Scanning Spectrum...' : 'Run RF Spectrum Scan'}</span>
          </button>

          <button
            onClick={handleExportCSV}
            className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#C9A227] to-[#D4AF37] hover:from-[#B38E1E] hover:to-[#C9A227] text-[#121212] font-black text-xs transition shadow-gold flex items-center gap-1.5"
          >
            <Download size={14} />
            <span>Export Telecom Audit</span>
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Active Connected Devices"
          value={`${totalConnectedUsers.toLocaleString()} Devices`}
          change="Concurrent 5G & Wi-Fi"
          icon={<Globe size={18} />}
          color="emerald"
        />
        <MetricCard
          title="Core Optical Latency"
          value="1.8 ms"
          change="Ultra-Low Jitter"
          icon={<Clock size={18} />}
          color="gold"
        />
        <MetricCard
          title="Dual Fiber Uplinks"
          value="20 Gbps Aggregate"
          change="100% Redundant Ring"
          icon={<Server size={18} />}
          color="primary"
        />
        <MetricCard
          title="FirstNet Public Safety"
          value="100% Coverage"
          change="Subterranean Coaxial Cable"
          icon={<ShieldCheck size={18} />}
          color="emerald"
        />
      </div>

      {/* Redundant Fiber Optic Ring Status */}
      <div className="bg-[#242424] rounded-2xl border border-[#383838] p-5 sm:p-6 space-y-4 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#333333]">
          <div>
            <h3 className="font-extrabold text-sm text-[#F5F5F5] flex items-center gap-2">
              <Server size={16} className="text-[#D4AF37]" />
              <span>Redundant 10 Gbps Dark Fiber WAN Circuits (BGP Core Router)</span>
            </h3>
            <p className="text-[11px] text-[#888888]">Dual physically diverse fiber entry pathways into Basement 2 MDF Server Room</p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleSimulateFailover}
              className="px-3 py-1.5 rounded-xl bg-amber-600 hover:bg-amber-500 text-white text-xs font-bold transition flex items-center gap-1"
            >
              <Zap size={12} />
              <span>Test BGP Failover</span>
            </button>
            <button
              onClick={handleResetCircuits}
              className="px-3 py-1.5 rounded-xl bg-[#1C1C1C] hover:bg-[#2B2B2B] text-[#B8B8B8] border border-[#383838] text-xs font-bold transition flex items-center gap-1"
            >
              <RotateCcw size={12} />
              <span>Reset to Primary</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {circuits.map((circ) => (
            <div
              key={circ.circuitId}
              className="p-4 rounded-2xl bg-[#1C1C1C] border border-[#333333] hover:border-[#C9A227]/40 space-y-3 transition flex flex-col justify-between"
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="font-mono font-black text-xs text-[#D4AF37]">{circ.circuitId}</span>
                  <span
                    className={`text-[9px] font-black px-2 py-0.5 rounded-full uppercase ${
                      circ.status.includes('Active')
                        ? 'bg-emerald-950/80 text-emerald-400 border border-emerald-800/40'
                        : 'bg-[#242424] text-[#888888] border border-[#333333]'
                    }`}
                  >
                    {circ.status}
                  </span>
                </div>

                <h4 className="font-bold text-xs text-[#F5F5F5]">{circ.provider}</h4>

                <div className="grid grid-cols-3 gap-2 text-[11px] pt-1 border-t border-[#2B2B2B]">
                  <div>
                    <span className="text-[#666666] block text-[10px]">Speed:</span>
                    <span className="font-bold text-[#F5F5F5]">{circ.bandwidthGbps} Gbps</span>
                  </div>
                  <div>
                    <span className="text-[#666666] block text-[10px]">Utilization:</span>
                    <span className="font-bold text-cyan-400">{circ.currentUtilizationPct}%</span>
                  </div>
                  <div>
                    <span className="text-[#666666] block text-[10px]">Ping Latency:</span>
                    <span className="font-bold text-emerald-400">{circ.latencyMs} ms</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 5G DAS Nodes Grid */}
      <div className="bg-[#242424] rounded-2xl border border-[#383838] p-5 sm:p-6 space-y-4 shadow-sm">
        <div className="flex items-center justify-between pb-3 border-b border-[#333333]">
          <div>
            <h3 className="font-extrabold text-sm text-[#F5F5F5] flex items-center gap-2">
              <Radio size={16} className="text-[#D4AF37]" />
              <span>In-Building Neutral Host 5G Small Cell Radio Nodes</span>
            </h3>
            <p className="text-[11px] text-[#888888]">Multi-carrier high-density MIMO coverage across all concourses</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {nodes.map((node) => (
            <div
              key={node.nodeId}
              className="p-4 rounded-2xl bg-[#1C1C1C] border border-[#333333] hover:border-[#C9A227]/40 space-y-3 transition flex flex-col justify-between"
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="font-mono font-black text-xs text-[#D4AF37] bg-[#242424] px-2.5 py-0.5 rounded border border-[#C9A227]/30">
                    {node.nodeId}
                  </span>
                  <span className="text-[9px] font-black bg-emerald-950/80 text-emerald-400 border border-emerald-800/40 px-2 py-0.5 rounded-full uppercase">
                    {node.status}
                  </span>
                </div>

                <h4 className="font-bold text-xs text-[#F5F5F5]">{node.name}</h4>
                <p className="text-[10px] text-[#888888]">{node.carrierBands}</p>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs pt-1 border-t border-[#2B2B2B]">
                  <div className="p-2 rounded-xl bg-[#242424] border border-[#383838]">
                    <span className="text-[10px] text-[#888888] block">Connected:</span>
                    <span className="font-bold text-emerald-400">{node.connectedDevices.toLocaleString()}</span>
                  </div>
                  <div className="p-2 rounded-xl bg-[#242424] border border-[#383838]">
                    <span className="text-[10px] text-[#888888] block">Downlink:</span>
                    <span className="font-bold text-[#D4AF37]">{node.downlinkMbps} Mbps</span>
                  </div>
                  <div className="p-2 rounded-xl bg-[#242424] border border-[#383838]">
                    <span className="text-[10px] text-[#888888] block">Uplink:</span>
                    <span className="font-bold text-[#F5F5F5]">{node.uplinkMbps} Mbps</span>
                  </div>
                  <div className="p-2 rounded-xl bg-[#242424] border border-[#383838]">
                    <span className="text-[10px] text-[#888888] block">Signal (SNR):</span>
                    <span className="font-bold text-cyan-400">{node.snrDb} dB</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
