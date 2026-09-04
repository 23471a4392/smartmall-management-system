import React, { useState, useEffect } from 'react';
import {
  ShieldAlert,
  AlertOctagon,
  Volume2,
  Lock,
  Unlock,
  Radio,
  Flame,
  Wind,
  Droplets,
  Download,
  RotateCcw,
  CheckCircle2,
  PhoneCall,
  Activity,
  Megaphone,
  BellRing,
  Send,
  Eye
} from 'lucide-react';
import MetricCard from '../../components/charts/MetricCard';
import Modal from '../../components/common/Modal';
import { useNotification } from '../../context/NotificationContext';
import { useMallOperations } from '../../context/MallOperationsContext';
import mallIoTDataService from '../../services/mallIoTDataService';

export default function EmergencyCommandCenter() {
  const { showToast } = useNotification();
  const { sendDepartmentNotification } = useMallOperations();

  const [emergencyZones, setEmergencyZones] = useState([]);
  const [paMessage, setPaMessage] = useState('Attention all shoppers: Please proceed calmly to the nearest marked emergency exit.');
  const [selectedChannel, setSelectedChannel] = useState('all');
  const [broadcastHistory, setBroadcastHistory] = useState([
    {
      id: 'PA-901',
      time: '14:20',
      channel: 'Level 1 Atrium',
      message: 'Notice: Lost child reported at Central Concierge Desk.',
      operator: 'Dispatcher 01'
    },
    {
      id: 'PA-902',
      time: '12:00',
      channel: 'Mall-Wide All Zones',
      message: 'Daily scheduled audio chime and welcome announcement.',
      operator: 'Automated Scheduler'
    }
  ]);

  const [incidentModalOpen, setIncidentModalOpen] = useState(false);
  const [incidentType, setIncidentType] = useState('Unattended Bag');
  const [incidentLocation, setIncidentLocation] = useState('Level 1 North Atrium');
  const [incidentNotes, setIncidentNotes] = useState('');

  useEffect(() => {
    loadZones();
  }, []);

  const loadZones = () => {
    setEmergencyZones(mallIoTDataService.getEmergencyZones());
  };

  const handleToggleStrobes = (zoneId, activate) => {
    mallIoTDataService.toggleEvacuationStrobes(zoneId, activate);
    loadZones();

    if (activate) {
      sendDepartmentNotification({
        targetRole: 'security_staff',
        title: `CRITICAL: Evacuation Triggered for ${zoneId}`,
        message: 'Fire strobes activated, smoke exhaust fans spun up, and exit turnstiles released.',
        module: 'Security & CCTV',
        customerName: 'Emergency Command System',
        referenceId: zoneId,
        priority: 'Urgent',
        link: '/staff/security',
        type: 'status_change'
      });

      sendDepartmentNotification({
        targetRole: 'manager',
        title: `EMERGENCY ALERT: Zone Evacuation Dispatched (${zoneId})`,
        message: 'Life safety systems activated. Emergency services CAD link notified.',
        module: 'Security & CCTV',
        customerName: 'Emergency Command System',
        referenceId: zoneId,
        priority: 'Urgent',
        link: '/manager',
        type: 'status_change'
      });

      showToast(`ZONE EVACUATION ACTIVATED: Strobes flashing and turnstiles unlocked in ${zoneId}!`, 'error', 'Evacuation Active');
    } else {
      showToast(`Zone ${zoneId} de-escalated. Returned to normal standby operations.`, 'success', 'Zone Normalized');
    }
  };

  const handleBroadcastPA = (e) => {
    e.preventDefault();
    if (!paMessage.trim()) return;

    const record = mallIoTDataService.broadcastPublicAddress(paMessage, selectedChannel);
    setBroadcastHistory([
      {
        id: record.id,
        time: record.timestamp,
        channel: selectedChannel === 'all' ? 'Mall-Wide All Zones' : selectedChannel,
        message: paMessage,
        operator: 'Current Console Operator'
      },
      ...broadcastHistory
    ]);

    showToast(`PA Message transmitted over high-output acoustic ceiling arrays (${selectedChannel})!`, 'success', 'PA Broadcast Sent');
    setPaMessage('');
  };

  const handleCreateIncident = (e) => {
    e.preventDefault();

    sendDepartmentNotification({
      targetRole: 'security_staff',
      title: `SECURITY DISPATCH: ${incidentType}`,
      message: `${incidentLocation}: ${incidentNotes || 'Immediate responder investigation requested.'}`,
      module: 'Security & CCTV',
      customerName: 'Command Dispatch',
      referenceId: `INC-${Math.floor(100 + Math.random() * 900)}`,
      priority: 'High',
      link: '/staff/security',
      type: 'status_change'
    });

    showToast(`Incident logged and tactical patrol dispatched to ${incidentLocation}!`, 'success', 'Security Mobilized');
    setIncidentModalOpen(false);
    setIncidentNotes('');
  };

  const handleExportFEMA = () => {
    const headers = 'Incident ID,Time,Channel / Zone,Message / Note,Operator\n';
    const rows = broadcastHistory
      .map((b) => `"${b.id}","${b.time}","${b.channel}","${b.message}","${b.operator}"`)
      .join('\n');

    const blob = new Blob([headers + rows], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `smartmall_incident_log_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    showToast('Downloaded official OSHA/FEMA Emergency Command Log CSV.', 'success', 'Report Exported');
  };

  const activeEvacs = emergencyZones.filter((z) => z.fireStrobesActive).length;

  return (
    <div className="space-y-7 bg-[#171717] text-[#F5F5F5]">
      {/* Top Banner */}
      <div className="rounded-2xl bg-[#242424] border border-rose-900/40 p-5 sm:p-6 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-xl bg-rose-950/80 border border-rose-800/50 text-rose-400">
              <ShieldAlert size={20} />
            </span>
            <span className="text-[10px] font-black uppercase tracking-wider text-rose-400 bg-[#1C1C1C] px-2.5 py-0.5 rounded-full border border-rose-800/40">
              Life Safety & Crisis Dispatch
            </span>
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-[#F5F5F5]">
            Emergency Operations & Evacuation Command
          </h1>
          <p className="text-xs text-[#888888] max-w-xl">
            Integrated command over optical smoke exhaust dampers, zone strobe relays, automatic turnstile fail-safe unlocks, and multi-channel mass notification arrays.
          </p>
        </div>

        <div className="flex items-center gap-2.5 flex-wrap">
          <button
            onClick={() => setIncidentModalOpen(true)}
            className="px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs transition shadow-sm flex items-center gap-1.5"
          >
            <AlertOctagon size={14} />
            <span>Log Security Incident</span>
          </button>

          <button
            onClick={handleExportFEMA}
            className="px-4 py-2.5 rounded-xl bg-[#1C1C1C] hover:bg-[#2B2B2B] text-[#D4AF37] border border-[#C9A227]/40 text-xs font-bold transition flex items-center gap-1.5"
          >
            <Download size={14} />
            <span>Export Incident Log</span>
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Active Evacuations"
          value={`${activeEvacs} Zones`}
          change={activeEvacs > 0 ? 'CRITICAL EVACUATION' : 'All Clear / Standby'}
          icon={<AlertOctagon size={18} />}
          color={activeEvacs > 0 ? 'rose' : 'emerald'}
        />
        <MetricCard
          title="Sprinkler Main Header"
          value="142 PSI"
          change="Hydrostatic Pressure Nominal"
          icon={<Droplets size={18} />}
          color="primary"
        />
        <MetricCard
          title="Emergency Exits"
          value="48 Doors"
          change="Electromagnetic Locks Online"
          icon={<Unlock size={18} />}
          color="emerald"
        />
        <MetricCard
          title="Smoke Damper Fans"
          value="12 Units"
          change="Negative Pressure Exhaust"
          icon={<Wind size={18} />}
          color="gold"
        />
      </div>

      {/* Four Emergency Zones Controls */}
      <div className="bg-[#242424] rounded-2xl border border-[#383838] p-5 sm:p-6 space-y-4 shadow-sm">
        <div className="flex items-center justify-between pb-3 border-b border-[#333333]">
          <div>
            <h3 className="font-extrabold text-sm text-[#F5F5F5] flex items-center gap-2">
              <Flame size={16} className="text-[#D4AF37]" />
              <span>Mall Fire Compartments & Life-Safety Zones</span>
            </h3>
            <p className="text-[11px] text-[#888888]">Direct PLC relay triggers for acoustic alarms, smoke curtains, and automatic turnstile releases</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {emergencyZones.map((z) => (
            <div
              key={z.id}
              className={`p-4 rounded-2xl border space-y-3 transition flex flex-col justify-between ${
                z.fireStrobesActive
                  ? 'bg-rose-950/40 border-rose-600 ring-2 ring-rose-500/40 shadow-lg animate-pulse'
                  : 'bg-[#1C1C1C] border-[#333333]'
              }`}
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-xs text-[#F5F5F5]">{z.name}</h4>
                  <span
                    className={`text-[9px] font-black px-2 py-0.5 rounded-full uppercase ${
                      z.fireStrobesActive
                        ? 'bg-rose-600 text-white'
                        : 'bg-[#242424] text-emerald-400 border border-emerald-800/40'
                    }`}
                  >
                    {z.evacuationStatus}
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-2 text-[11px] pt-1 border-t border-[#2B2B2B]">
                  <div>
                    <span className="text-[#666666] block text-[10px]">Sprinkler Head:</span>
                    <span className="font-bold text-emerald-400">{z.sprinklerPressurePsi} PSI</span>
                  </div>
                  <div>
                    <span className="text-[#666666] block text-[10px]">Exhaust Fans:</span>
                    <span className="font-bold text-[#F5F5F5]">
                      {z.smokeExhaustFansRunning ? 'Active (High)' : 'Standby'}
                    </span>
                  </div>
                  <div>
                    <span className="text-[#666666] block text-[10px]">Egress Doors:</span>
                    <span className="font-bold text-emerald-400">Unlocked (Safe)</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 pt-2 border-t border-[#2B2B2B]">
                {z.fireStrobesActive ? (
                  <button
                    onClick={() => handleToggleStrobes(z.id, false)}
                    className="w-full py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs transition flex items-center justify-center gap-1.5"
                  >
                    <CheckCircle2 size={13} />
                    <span>De-escalate Zone & Reset Standby</span>
                  </button>
                ) : (
                  <button
                    onClick={() => handleToggleStrobes(z.id, true)}
                    className="w-full py-2 rounded-xl bg-rose-600/90 hover:bg-rose-600 text-white font-bold text-xs transition flex items-center justify-center gap-1.5 shadow-md shadow-rose-950/40"
                  >
                    <AlertOctagon size={13} />
                    <span>Trigger Zone Evacuation Strobe</span>
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Mass PA Broadcast Console */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2 bg-[#242424] border border-[#383838] p-5 rounded-2xl shadow-sm space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-[#333333]">
            <div>
              <h3 className="font-extrabold text-sm text-[#F5F5F5] flex items-center gap-2">
                <Megaphone size={16} className="text-[#D4AF37]" />
                <span>Emergency Public Address (PA) & Mass Broadcast Console</span>
              </h3>
              <p className="text-[11px] text-[#888888]">Overrides local audio channels with high-decibel life safety speech synthesizer</p>
            </div>
          </div>

          <form onSubmit={handleBroadcastPA} className="space-y-3">
            <div>
              <label className="block text-[11px] font-bold text-[#F5F5F5] uppercase tracking-wider mb-1">
                Target Zone Acoustic Channel
              </label>
              <select
                value={selectedChannel}
                onChange={(e) => setSelectedChannel(e.target.value)}
                className="w-full bg-[#1C1C1C] border border-[#383838] text-[#F5F5F5] p-2.5 rounded-xl text-xs outline-none"
              >
                <option value="all">Mall-Wide Synchronous Broadcast (All 4 Levels & Basement)</option>
                <option value="Level 1 Atrium">Zone 1 - Grand Central Atrium & Concourse</option>
                <option value="Level 2 Retail">Zone 2 - Level 2 Fashion & Tech Galleria</option>
                <option value="Level 3 Dining">Zone 3 - Level 3 Food Court & Cinema</option>
                <option value="Basement Parking">Zone 4 - Basements 1 & 2 Parking & Docks</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-[#F5F5F5] uppercase tracking-wider mb-1">
                Broadcast Announcement Text
              </label>
              <textarea
                rows={3}
                required
                value={paMessage}
                onChange={(e) => setPaMessage(e.target.value)}
                placeholder="Enter public address broadcast message..."
                className="w-full bg-[#1C1C1C] border border-[#383838] text-[#F5F5F5] p-3 rounded-xl text-xs outline-none focus:border-[#C9A227]"
              />
            </div>

            <div className="flex items-center justify-between pt-1">
              <span className="text-[11px] text-[#888888]">Output: 105 dB High-Intelligibility Arrays</span>
              <button
                type="submit"
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#C9A227] to-[#D4AF37] hover:from-[#B38E1E] hover:to-[#C9A227] text-[#121212] font-black text-xs transition shadow-gold flex items-center gap-1.5"
              >
                <Send size={13} />
                <span>Transmit Voice Broadcast</span>
              </button>
            </div>
          </form>
        </div>

        {/* Live Broadcast Log */}
        <div className="lg:col-span-1 bg-[#242424] border border-[#383838] p-5 rounded-2xl shadow-sm space-y-3 flex flex-col justify-between">
          <div className="space-y-1">
            <h3 className="font-extrabold text-sm text-[#F5F5F5] flex items-center gap-2">
              <Radio size={16} className="text-[#D4AF37]" />
              <span>Broadcast Activity Feed</span>
            </h3>
            <p className="text-[11px] text-[#888888]">Audit trail of public messages</p>
          </div>

          <div className="space-y-2.5 max-h-56 overflow-y-auto pr-1">
            {broadcastHistory.map((b) => (
              <div key={b.id} className="p-3 rounded-xl bg-[#1C1C1C] border border-[#333333] space-y-1 text-xs">
                <div className="flex items-center justify-between text-[10px] text-[#888888]">
                  <span className="text-[#D4AF37] font-bold">{b.channel}</span>
                  <span>{b.time}</span>
                </div>
                <p className="text-[#F5F5F5] text-[11px] leading-relaxed">"{b.message}"</p>
                <span className="text-[9px] text-[#666666] block">Operator: {b.operator}</span>
              </div>
            ))}
          </div>

          <div className="pt-2 border-t border-[#333333] text-[11px] text-[#888888] flex items-center justify-between">
            <span>Direct 911 CAD Link:</span>
            <span className="text-emerald-400 font-bold">Connected & Armed</span>
          </div>
        </div>
      </div>

      {/* Incident Modal */}
      {incidentModalOpen && (
        <Modal
          isOpen={incidentModalOpen}
          onClose={() => setIncidentModalOpen(false)}
          title="Log Life Safety / Security Incident"
          size="sm"
        >
          <form onSubmit={handleCreateIncident} className="space-y-4 text-xs">
            <div>
              <label className="block text-[11px] font-bold text-[#F5F5F5] uppercase tracking-wider mb-1">
                Incident Category
              </label>
              <select
                value={incidentType}
                onChange={(e) => setIncidentType(e.target.value)}
                className="w-full bg-[#1C1C1C] border border-[#383838] text-[#F5F5F5] p-2.5 rounded-xl text-xs outline-none"
              >
                <option value="Unattended Bag">Unattended Bag / Package</option>
                <option value="Slip and Fall">Patron Slip and Fall / Medical</option>
                <option value="Elevator Trap">Elevator Cabin Stall</option>
                <option value="Smoke Odor">Smoke / Electrical Burn Odor</option>
                <option value="Shoplifting Alert">Shoplifting / Concealed Theft</option>
                <option value="Disorderly Conduct">Disorderly Conduct</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-[#F5F5F5] uppercase tracking-wider mb-1">
                Mall Location / Landmark
              </label>
              <input
                type="text"
                required
                value={incidentLocation}
                onChange={(e) => setIncidentLocation(e.target.value)}
                placeholder="e.g. Level 1 North Atrium outside Sephora"
                className="w-full bg-[#1C1C1C] border border-[#383838] text-[#F5F5F5] p-2.5 rounded-xl text-xs outline-none"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-[#F5F5F5] uppercase tracking-wider mb-1">
                Dispatcher Notes & Observations
              </label>
              <textarea
                rows={3}
                value={incidentNotes}
                onChange={(e) => setIncidentNotes(e.target.value)}
                placeholder="Describe situation, CCTV camera angle, or eyewitness details..."
                className="w-full bg-[#1C1C1C] border border-[#383838] text-[#F5F5F5] p-2.5 rounded-xl text-xs outline-none"
              />
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setIncidentModalOpen(false)}
                className="px-4 py-2 rounded-xl bg-[#1C1C1C] border border-[#383838] text-[#B8B8B8] font-bold text-xs"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs transition"
              >
                Dispatch Security Patrol
              </button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
}
