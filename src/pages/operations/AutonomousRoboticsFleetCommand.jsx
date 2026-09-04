import React, { useState, useEffect } from 'react';
import {
  Bot,
  Activity,
  Battery,
  BatteryCharging,
  Radio,
  AlertTriangle,
  Play,
  RotateCcw,
  Sliders,
  CheckCircle2,
  Download,
  Plus,
  ArrowRight,
  ShieldCheck,
  Zap,
  Navigation,
  Compass,
  MapPin,
  RefreshCw,
  Eye,
  Crosshair
} from 'lucide-react';
import MetricCard from '../../components/charts/MetricCard';
import Modal from '../../components/common/Modal';
import { useNotification } from '../../context/NotificationContext';
import mallRoboticsFleetService, {
  ROBOT_TYPES,
  ROBOT_STATUSES
} from '../../services/mallRoboticsFleetService';

export default function AutonomousRoboticsFleetCommand() {
  const { showToast } = useNotification();

  const [fleet, setFleet] = useState([]);
  const [selectedBot, setSelectedBot] = useState(null);
  const [filterType, setFilterType] = useState('all');
  const [showDispatchModal, setShowDispatchModal] = useState(false);
  const [newTaskInput, setNewTaskInput] = useState('');
  const [selectedFloor, setSelectedFloor] = useState('L1');

  useEffect(() => {
    loadFleet();
    const interval = setInterval(() => {
      // Simulate minor telemetry fluctuations
      setFleet(prev =>
        prev.map(b => {
          if (b.status === ROBOT_STATUSES.ACTIVE) {
            const deltaX = (Math.random() - 0.5) * 0.8;
            const deltaY = (Math.random() - 0.5) * 0.8;
            return {
              ...b,
              coordinates: {
                x: Math.min(95, Math.max(5, Number((b.coordinates.x + deltaX).toFixed(1)))),
                y: Math.min(95, Math.max(5, Number((b.coordinates.y + deltaY).toFixed(1))))
              }
            };
          }
          return b;
        })
      );
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  const loadFleet = () => {
    const data = mallRoboticsFleetService.getFleet();
    setFleet(data);
    if (!selectedBot && data.length > 0) {
      setSelectedBot(data[0]);
    }
  };

  const handleDispatchTask = (e) => {
    e.preventDefault();
    if (!selectedBot || !newTaskInput.trim()) return;

    const updated = mallRoboticsFleetService.dispatchTask(selectedBot.id, newTaskInput.trim());
    setFleet(updated);
    setSelectedBot(updated.find(b => b.id === selectedBot.id));
    setShowDispatchModal(false);
    setNewTaskInput('');

    showToast(`Task assigned to ${selectedBot.name}: "${newTaskInput.trim()}". Path route calculating...`, 'success', 'Robot Dispatched');
  };

  const handleReturnToDock = (botId) => {
    const updated = mallRoboticsFleetService.returnToDock(botId);
    setFleet(updated);
    if (selectedBot?.id === botId) {
      setSelectedBot(updated.find(b => b.id === botId));
    }
    showToast(`${botId} is returning to automated inductive charging pad.`, 'info', 'Returning to Base');
  };

  const handleEmergencyStop = () => {
    const updated = mallRoboticsFleetService.triggerEmergencyStop();
    setFleet(updated);
    if (selectedBot) {
      setSelectedBot(updated.find(b => b.id === selectedBot.id));
    }
    showToast('EMERGENCY STOP (E-STOP) ENGAGED: All automated rovers, drones, and scrubbers halted with electromagnetic brakes!', 'error', 'Fleet Emergency Halt');
  };

  const handleResumeFleet = () => {
    const updated = mallRoboticsFleetService.resumeAllRobots();
    setFleet(updated);
    if (selectedBot) {
      setSelectedBot(updated.find(b => b.id === selectedBot.id));
    }
    showToast('Fleet safety locks released. Autonomous navigation loops resumed.', 'success', 'Fleet Resumed');
  };

  const handleExportCSV = () => {
    const headers = 'Bot ID,Name,Type,Floor,Assigned Zone,Battery %,Status,Current Task\n';
    const rows = fleet
      .map(
        b =>
          `"${b.id}","${b.name}","${b.type}","${b.floor}","${b.assignedZone}",${b.batteryPct}%,"${b.status}","${b.currentTask}"`
      )
      .join('\n');

    const blob = new Blob([headers + rows], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `smartmall_robotics_fleet_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    showToast('Exported autonomous robotics fleet telemetry CSV.', 'success', 'Telemetry Exported');
  };

  const filteredBots = fleet.filter(b => (filterType === 'all' ? true : b.type === filterType));
  const activeBotsCount = fleet.filter(b => b.status === ROBOT_STATUSES.ACTIVE).length;
  const avgBattery = Math.round(fleet.reduce((sum, b) => sum + b.batteryPct, 0) / (fleet.length || 1));

  return (
    <div className="space-y-7 bg-[#171717] text-[#F5F5F5]">
      {/* Top Banner */}
      <div className="rounded-2xl bg-[#242424] border border-[#383838] p-5 sm:p-6 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-xl bg-[#1C1C1C] border border-[#C9A227]/40 text-[#D4AF37]">
              <Bot size={20} />
            </span>
            <span className="text-[10px] font-black uppercase tracking-wider text-[#D4AF37] bg-[#1C1C1C] px-2.5 py-0.5 rounded-full border border-[#C9A227]/30">
              Autonomous Mobile Robotics (AMR) SCADA
            </span>
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-[#F5F5F5]">
            Robotics Fleet Master Command & LiDAR Telemetry
          </h1>
          <p className="text-xs text-[#888888] max-w-xl">
            Real-time multi-robot coordination, autonomous scrubber hygiene sweeps, high-altitude security drone patrols, and indoor contactless courier rovers.
          </p>
        </div>

        <div className="flex items-center gap-2.5 flex-wrap">
          <button
            onClick={handleEmergencyStop}
            className="px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-black text-xs transition shadow-lg flex items-center gap-1.5"
          >
            <AlertTriangle size={14} />
            <span>Emergency Fleet E-STOP</span>
          </button>

          <button
            onClick={handleResumeFleet}
            className="px-4 py-2.5 rounded-xl bg-[#1C1C1C] hover:bg-[#2B2B2B] text-[#D4AF37] border border-[#C9A227]/40 text-xs font-bold transition flex items-center gap-1.5"
          >
            <Play size={14} />
            <span>Resume Operations</span>
          </button>

          <button
            onClick={handleExportCSV}
            className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#C9A227] to-[#D4AF37] hover:from-[#B38E1E] hover:to-[#C9A227] text-[#121212] font-black text-xs transition shadow-gold flex items-center gap-1.5"
          >
            <Download size={14} />
            <span>Export Fleet Log</span>
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Active Robot Units"
          value={`${activeBotsCount} / ${fleet.length} Active`}
          change="Autonomous Navigation Loop"
          icon={<Bot size={18} />}
          color="emerald"
        />
        <MetricCard
          title="Avg Fleet Battery"
          value={`${avgBattery}% Nominal`}
          change="Fast Inductive Charging"
          icon={<BatteryCharging size={18} />}
          color="gold"
        />
        <MetricCard
          title="Floor Sanitization"
          value="7,570 m² Cleaned"
          change="Autonomous Scrubbing Coverage"
          icon={<CheckCircle2 size={18} />}
          color="primary"
        />
        <MetricCard
          title="LiDAR Collision Status"
          value="0 Safety Halts"
          change="360° Real-time SLAM"
          icon={<ShieldCheck size={18} />}
          color="emerald"
        />
      </div>

      {/* Main Command Center: 2D Spatial Map & Robot Details */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: 2D Spatial Floor Visualizer */}
        <div className="lg:col-span-2 bg-[#242424] rounded-3xl border border-[#383838] p-5 sm:p-6 space-y-4 shadow-xl flex flex-col justify-between">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#333333]">
            <div>
              <h3 className="font-extrabold text-sm text-[#F5F5F5] flex items-center gap-2">
                <Crosshair size={16} className="text-[#D4AF37]" />
                <span>2D Spatial SLAM Floor Plan Visualizer</span>
              </h3>
              <p className="text-[11px] text-[#888888]">Live simulated coordinates & LiDAR positioning</p>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-[10px] text-[#888888] font-bold uppercase">Floor:</span>
              <div className="flex bg-[#1C1C1C] p-1 rounded-xl border border-[#383838]">
                {['L1', 'L2', 'L3', 'B1'].map(fl => (
                  <button
                    key={fl}
                    onClick={() => setSelectedFloor(fl)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-bold transition ${
                      selectedFloor === fl ? 'bg-[#D4AF37] text-black' : 'text-[#888888] hover:text-[#F5F5F5]'
                    }`}
                  >
                    {fl}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Spatial Canvas Container */}
          <div className="relative w-full h-80 bg-[#121212] rounded-2xl border border-[#333333] overflow-hidden p-4 flex items-center justify-center">
            {/* Floor grid pattern */}
            <div
              className="absolute inset-0 opacity-15"
              style={{
                backgroundImage:
                  'radial-gradient(#D4AF37 1px, transparent 1px), radial-gradient(#D4AF37 1px, #121212 1px)',
                backgroundSize: '24px 24px'
              }}
            />

            {/* Mall Core Blueprint Zones */}
            <div className="absolute left-8 top-8 w-40 h-24 border border-dashed border-[#C9A227]/30 rounded-xl flex items-center justify-center text-[9px] text-[#888888] font-mono">
              NORTH PROMENADE
            </div>
            <div className="absolute right-8 top-8 w-44 h-28 border border-dashed border-[#C9A227]/30 rounded-xl flex items-center justify-center text-[9px] text-[#888888] font-mono">
              CENTRAL ATRIUM OCULUS
            </div>
            <div className="absolute bottom-8 left-12 w-52 h-20 border border-dashed border-[#C9A227]/30 rounded-xl flex items-center justify-center text-[9px] text-[#888888] font-mono">
              SOUTH LUXURY GALLERIA
            </div>

            {/* Robot Markers on Canvas */}
            {fleet.map(bot => {
              const isSelected = selectedBot?.id === bot.id;
              return (
                <div
                  key={bot.id}
                  onClick={() => setSelectedBot(bot)}
                  style={{
                    left: `${bot.coordinates.x}%`,
                    top: `${bot.coordinates.y}%`,
                    transform: 'translate(-50%, -50%)'
                  }}
                  className={`absolute cursor-pointer transition-all duration-700 flex flex-col items-center group z-20`}
                >
                  <div
                    className={`w-9 h-9 rounded-2xl flex items-center justify-center transition-all ${
                      isSelected
                        ? 'bg-[#D4AF37] text-black shadow-gold scale-125 border-2 border-white'
                        : bot.status === ROBOT_STATUSES.EMERGENCY_STOP
                        ? 'bg-rose-600 text-white animate-pulse'
                        : 'bg-[#242424] text-[#D4AF37] border border-[#C9A227]/50 hover:scale-110'
                    }`}
                  >
                    <Bot size={18} />
                  </div>
                  <span className="text-[9px] font-bold font-mono text-[#F5F5F5] bg-[#1C1C1C]/90 px-1.5 py-0.5 rounded mt-1 border border-[#383838] whitespace-nowrap">
                    {bot.name} ({bot.batteryPct}%)
                  </span>
                </div>
              );
            })}
          </div>

          <div className="flex items-center justify-between text-[11px] text-[#888888] pt-2">
            <span>Click on any robot marker to inspect live telemetry and teleoperation overrides.</span>
            <span className="text-emerald-400 font-bold font-mono">Telemetry Link: 5.8 GHz Low-Latency</span>
          </div>
        </div>

        {/* Right Col: Selected Robot Detail Panel */}
        {selectedBot && (
          <div className="bg-[#242424] rounded-3xl border border-[#383838] p-5 sm:p-6 space-y-4 shadow-xl flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-[#333333]">
                <div>
                  <span className="font-mono text-xs font-black text-[#D4AF37] bg-[#1C1C1C] px-2.5 py-0.5 rounded border border-[#C9A227]/30">
                    {selectedBot.id}
                  </span>
                  <h3 className="font-black text-base text-[#F5F5F5] mt-1">{selectedBot.name}</h3>
                  <p className="text-[11px] text-[#888888]">{selectedBot.type}</p>
                </div>

                <span
                  className={`text-[9px] font-black px-2 py-0.5 rounded-full uppercase ${
                    selectedBot.status === ROBOT_STATUSES.ACTIVE
                      ? 'bg-emerald-950/80 text-emerald-400 border border-emerald-800/40'
                      : selectedBot.status === ROBOT_STATUSES.EMERGENCY_STOP
                      ? 'bg-rose-950/80 text-rose-400 border border-rose-800/40'
                      : 'bg-amber-950/80 text-amber-400 border border-amber-800/40'
                  }`}
                >
                  {selectedBot.status}
                </span>
              </div>

              {/* Live Mission Status */}
              <div className="p-3 rounded-2xl bg-[#1C1C1C] border border-[#383838] space-y-1">
                <span className="text-[10px] text-[#888888] uppercase tracking-wider block font-bold">Current Active Mission:</span>
                <p className="text-xs text-[#F5F5F5] font-semibold">{selectedBot.currentTask}</p>
                <p className="text-[10px] text-[#D4AF37]">Assigned: {selectedBot.assignedZone}</p>
              </div>

              {/* Telemetry Metrics */}
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="p-2.5 rounded-xl bg-[#1C1C1C] border border-[#383838]">
                  <span className="text-[10px] text-[#888888] block">Battery Level:</span>
                  <span className="font-bold text-[#D4AF37]">{selectedBot.batteryPct}%</span>
                </div>
                <div className="p-2.5 rounded-xl bg-[#1C1C1C] border border-[#383838]">
                  <span className="text-[10px] text-[#888888] block">Speed:</span>
                  <span className="font-bold text-cyan-400">{selectedBot.currentSpeedMps} m/s</span>
                </div>
                <div className="p-2.5 rounded-xl bg-[#1C1C1C] border border-[#383838]">
                  <span className="text-[10px] text-[#888888] block">LiDAR Sensor:</span>
                  <span className="font-bold text-emerald-400">{selectedBot.lidarStatus}</span>
                </div>
                <div className="p-2.5 rounded-xl bg-[#1C1C1C] border border-[#383838]">
                  <span className="text-[10px] text-[#888888] block">Location:</span>
                  <span className="font-bold text-[#F5F5F5] font-mono">
                    X:{selectedBot.coordinates.x} Y:{selectedBot.coordinates.y}
                  </span>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-2 pt-2 border-t border-[#333333]">
              <button
                onClick={() => setShowDispatchModal(true)}
                className="w-full py-2.5 rounded-xl bg-gradient-to-r from-[#C9A227] to-[#D4AF37] hover:from-[#B38E1E] hover:to-[#C9A227] text-[#121212] font-black text-xs transition shadow-gold flex items-center justify-center gap-1.5"
              >
                <Navigation size={13} />
                <span>Assign New Waypoint Mission</span>
              </button>

              <button
                onClick={() => handleReturnToDock(selectedBot.id)}
                className="w-full py-2.5 rounded-xl bg-[#1C1C1C] hover:bg-[#2B2B2B] text-[#B8B8B8] hover:text-[#D4AF37] border border-[#383838] text-xs font-bold transition flex items-center justify-center gap-1.5"
              >
                <BatteryCharging size={13} />
                <span>Recall to Inductive Charging Dock</span>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Fleet Inventory Directory */}
      <div className="bg-[#242424] rounded-3xl border border-[#383838] p-5 sm:p-6 space-y-4 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#333333]">
          <div>
            <h3 className="font-extrabold text-sm text-[#F5F5F5] flex items-center gap-2">
              <Bot size={16} className="text-[#D4AF37]" />
              <span>Full Autonomous Robotics Fleet Registry</span>
            </h3>
            <p className="text-[11px] text-[#888888]">Comprehensive operational status of all active autonomous machines</p>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-[10px] text-[#888888] font-bold uppercase">Filter:</span>
            <select
              value={filterType}
              onChange={e => setFilterType(e.target.value)}
              className="bg-[#1C1C1C] border border-[#383838] text-[#D4AF37] text-xs font-bold px-3 py-1.5 rounded-xl outline-none"
            >
              <option value="all">All Robot Types ({fleet.length})</option>
              <option value={ROBOT_TYPES.SCRUBBER}>Floor Scrubbers</option>
              <option value={ROBOT_TYPES.DELIVERY_ROVER}>Delivery Rovers</option>
              <option value={ROBOT_TYPES.SECURITY_DRONE}>Security Drones</option>
              <option value={ROBOT_TYPES.CONCIERGE_BOT}>Concierge Bots</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredBots.map(b => (
            <div
              key={b.id}
              onClick={() => setSelectedBot(b)}
              className={`p-4 rounded-2xl border cursor-pointer transition flex flex-col justify-between space-y-3 ${
                selectedBot?.id === b.id
                  ? 'bg-[#1C1C1C] border-[#C9A227] shadow-gold'
                  : 'bg-[#1C1C1C] border-[#333333] hover:border-[#C9A227]/40'
              }`}
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="font-mono font-black text-xs text-[#D4AF37] bg-[#242424] px-2.5 py-0.5 rounded border border-[#C9A227]/30">
                    {b.id}
                  </span>
                  <span
                    className={`text-[9px] font-black px-2 py-0.5 rounded-full uppercase ${
                      b.status === ROBOT_STATUSES.ACTIVE
                        ? 'bg-emerald-950/80 text-emerald-400 border border-emerald-800/40'
                        : b.status === ROBOT_STATUSES.EMERGENCY_STOP
                        ? 'bg-rose-950/80 text-rose-400 border border-rose-800/40'
                        : 'bg-[#242424] text-[#888888] border border-[#383838]'
                    }`}
                  >
                    {b.status}
                  </span>
                </div>

                <h4 className="font-bold text-sm text-[#F5F5F5]">{b.name}</h4>
                <p className="text-[11px] text-[#888888]">{b.type} • Floor {b.floor}</p>
                <p className="text-[10px] text-[#D4AF37] line-clamp-1">{b.currentTask}</p>
              </div>

              <div className="flex items-center justify-between text-[11px] pt-2 border-t border-[#2B2B2B]">
                <span className="text-[#888888]">Battery: <b className="text-emerald-400">{b.batteryPct}%</b></span>
                <span className="text-[#D4AF37] font-bold flex items-center gap-1">
                  <span>Inspect</span>
                  <ArrowRight size={10} />
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Task Dispatch Modal */}
      {showDispatchModal && selectedBot && (
        <Modal
          isOpen={showDispatchModal}
          onClose={() => setShowDispatchModal(false)}
          title={`Dispatch Mission: ${selectedBot.name} (${selectedBot.id})`}
          size="sm"
        >
          <form onSubmit={handleDispatchTask} className="space-y-4 text-xs">
            <div>
              <label className="block text-[11px] font-bold text-[#F5F5F5] uppercase tracking-wider mb-1">
                Enter Mission / Destination Directive
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Sanitize Concourse B near Store G-104 spillage"
                value={newTaskInput}
                onChange={e => setNewTaskInput(e.target.value)}
                className="w-full bg-[#1C1C1C] border border-[#383838] text-[#F5F5F5] p-2.5 rounded-xl text-xs outline-none focus:border-[#C9A227]"
              />
            </div>

            <div className="p-3 rounded-xl bg-[#1C1C1C] border border-[#383838] text-[11px] space-y-1">
              <div>Robot Type: <b className="text-[#F5F5F5]">{selectedBot.type}</b></div>
              <div>Assigned Floor: <b className="text-[#D4AF37]">{selectedBot.floor}</b></div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowDispatchModal(false)}
                className="px-4 py-2 rounded-xl bg-[#1C1C1C] border border-[#383838] text-[#B8B8B8] font-bold text-xs"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#C9A227] to-[#D4AF37] text-[#121212] font-black text-xs transition shadow-gold"
              >
                Transmit Directive
              </button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
}
