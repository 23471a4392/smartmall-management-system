import React, { useState, useEffect } from 'react';
import {
  ShieldAlert,
  Radio,
  MapPin,
  Clock,
  CheckCircle2,
  AlertTriangle,
  Download,
  RotateCcw,
  Send,
  Plus,
  ArrowRight,
  UserCheck,
  PhoneCall,
  ShieldCheck,
  Search,
  Filter
} from 'lucide-react';
import MetricCard from '../../components/charts/MetricCard';
import Modal from '../../components/common/Modal';
import { useNotification } from '../../context/NotificationContext';
import { useMallOperations } from '../../context/MallOperationsContext';
import mallSecuritySurveillanceService, { INITIAL_PATROL_CHECKPOINTS } from '../../services/mallSecuritySurveillanceService';

export default function GuardPatrolDispatch() {
  const { showToast } = useNotification();
  const { sendDepartmentNotification } = useMallOperations();

  const [checkpoints, setCheckpoints] = useState([]);
  const [activePatrolUnits, setActivePatrolUnits] = useState([
    {
      unitId: 'PATROL-ALPHA',
      officerName: 'Officer John Martinez',
      callsign: 'Alpha-1',
      assignedZone: 'Level 1 Atrium & North Promenade',
      currentStatus: 'On Active Foot Patrol',
      batteryPct: 92,
      bodyCamStatus: 'Streaming Live (1080p)',
      lastCheckinTime: '14:28'
    },
    {
      unitId: 'PATROL-BRAVO',
      officerName: 'Officer Marcus Cole',
      callsign: 'Bravo-2',
      assignedZone: 'Level 2 Retail Arcades & Skybridge',
      currentStatus: 'On Active Foot Patrol',
      batteryPct: 86,
      bodyCamStatus: 'Streaming Live (1080p)',
      lastCheckinTime: '14:20'
    },
    {
      unitId: 'PATROL-CHARLIE',
      officerName: 'Officer David Zhao',
      callsign: 'Charlie-3',
      assignedZone: 'Level 3 Food Court & CineMax',
      currentStatus: 'On Active Foot Patrol',
      batteryPct: 78,
      bodyCamStatus: 'Streaming Live (1080p)',
      lastCheckinTime: '14:25'
    },
    {
      unitId: 'TACTICAL-LEAD',
      officerName: 'Captain Arthur Vance',
      callsign: 'Sierra-Lead',
      assignedZone: 'Basement Levels B1/B2 & Cash Vault',
      currentStatus: 'Armed Standby (Tactical Office)',
      batteryPct: 95,
      bodyCamStatus: 'Standby / Armed',
      lastCheckinTime: '14:35'
    }
  ]);

  const [selectedCheckpoint, setSelectedCheckpoint] = useState(null);
  const [scanningOfficer, setScanningOfficer] = useState('Officer John Martinez');
  const [dispatchModalOpen, setDispatchModalOpen] = useState(false);
  const [targetLocation, setTargetLocation] = useState('Level 1 North Promenade outside Zara');
  const [emergencyCode, setEmergencyCode] = useState('Code Yellow — Shoplifting / Rapid Response');

  useEffect(() => {
    loadCheckpoints();
  }, []);

  const loadCheckpoints = () => {
    setCheckpoints(mallSecuritySurveillanceService.getCheckpoints());
  };

  const handleScanCheckpointSubmit = (e) => {
    e.preventDefault();
    if (!selectedCheckpoint) return;

    const updated = mallSecuritySurveillanceService.recordPatrolCheckpointScan(selectedCheckpoint.id, scanningOfficer);
    loadCheckpoints();
    setSelectedCheckpoint(null);

    showToast(
      `NFC Patrol Tag verified at ${updated.zone}! Logged by ${scanningOfficer}.`,
      'success',
      'Patrol Sweep Verified'
    );
  };

  const handleDispatchRapidResponse = (e) => {
    e.preventDefault();

    sendDepartmentNotification({
      targetRole: 'security_staff',
      title: `TACTICAL DISPATCH: ${emergencyCode}`,
      message: `Immediate response mobilized to ${targetLocation}. Assigned unit: PATROL-ALPHA & SIERRA-LEAD.`,
      module: 'Security & CCTV',
      customerName: 'Central Dispatch Command',
      referenceId: `DSP-${Math.floor(100 + Math.random() * 900)}`,
      priority: 'Urgent',
      link: '/staff/security',
      type: 'status_change'
    });

    sendDepartmentNotification({
      targetRole: 'manager',
      title: `SECURITY DISPATCH MOBILIZED`,
      message: `${emergencyCode} triggered at ${targetLocation}. Patrol en route.`,
      module: 'Security & CCTV',
      customerName: 'Central Dispatch Command',
      referenceId: `DSP-MGR`,
      priority: 'Urgent',
      link: '/manager',
      type: 'status_change'
    });

    setDispatchModalOpen(false);
    showToast(`Tactical unit dispatched to ${targetLocation}! Radio callsign Alpha-1 alerted.`, 'warning', 'Security Mobilized');
  };

  const handleExportCSV = () => {
    const headers = 'Checkpoint ID,Zone,NFC Tag,Interval,Last Scanned,Officer,Status\n';
    const rows = checkpoints
      .map((c) => `"${c.id}","${c.zone}","${c.nfcTagId}",${c.scheduledIntervalMinutes}m,"${c.lastScannedTime}","${c.patrolOfficer}","${c.status}"`)
      .join('\n');

    const blob = new Blob([headers + rows], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `smartmall_guard_patrol_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    showToast('Downloaded Guard Tour NFC Verification Log CSV.', 'success', 'Export Complete');
  };

  return (
    <div className="space-y-7 bg-[#171717] text-[#F5F5F5]">
      {/* Top Banner */}
      <div className="rounded-2xl bg-[#242424] border border-[#383838] p-5 sm:p-6 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-xl bg-[#1C1C1C] border border-[#C9A227]/40 text-[#D4AF37]">
              <ShieldCheck size={20} />
            </span>
            <span className="text-[10px] font-black uppercase tracking-wider text-[#D4AF37] bg-[#1C1C1C] px-2.5 py-0.5 rounded-full border border-[#C9A227]/30">
              Tactical Operations Command
            </span>
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-[#F5F5F5]">
            Security Guard Tour & Tactical Dispatch
          </h1>
          <p className="text-xs text-[#888888] max-w-xl">
            Live NFC guard sweep verification, bodycam telemetry feeds, GPS officer positioning, and rapid response crisis mobilization.
          </p>
        </div>

        <div className="flex items-center gap-2.5 flex-wrap">
          <button
            onClick={() => setDispatchModalOpen(true)}
            className="px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs transition shadow-sm flex items-center gap-1.5"
          >
            <ShieldAlert size={14} />
            <span>Mobilize Tactical Dispatch</span>
          </button>

          <button
            onClick={handleExportCSV}
            className="px-4 py-2.5 rounded-xl bg-[#1C1C1C] hover:bg-[#2B2B2B] text-[#D4AF37] border border-[#C9A227]/40 text-xs font-bold transition flex items-center gap-1.5"
          >
            <Download size={14} />
            <span>Export Patrol Logs</span>
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Active Patrol Officers"
          value={`${activePatrolUnits.length} Officers`}
          change="100% On-Duty Sweep"
          icon={<UserCheck size={18} />}
          color="emerald"
        />
        <MetricCard
          title="Tour Compliance Rate"
          value="99.4%"
          change="NFC Tag Sweeps On-Time"
          icon={<CheckCircle2 size={18} />}
          color="gold"
        />
        <MetricCard
          title="Average Response Time"
          value="1.8 Mins"
          change="SLA Target < 3.0 Mins"
          icon={<Clock size={18} />}
          color="primary"
        />
        <MetricCard
          title="Bodycam Feeds"
          value="4 Streams"
          change="AES-256 Encrypted"
          icon={<Radio size={18} />}
          color="emerald"
        />
      </div>

      {/* Active Roaming Patrol Units */}
      <div className="bg-[#242424] rounded-2xl border border-[#383838] p-5 sm:p-6 space-y-4 shadow-sm">
        <div className="flex items-center justify-between pb-3 border-b border-[#333333]">
          <div>
            <h3 className="font-extrabold text-sm text-[#F5F5F5] flex items-center gap-2">
              <Radio size={16} className="text-[#D4AF37]" />
              <span>Active Field Security Patrol Units (Radio Mesh Network)</span>
            </h3>
            <p className="text-[11px] text-[#888888]">Live VHF digital tactical radios with automated GPS beacon tracking</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {activePatrolUnits.map((u) => (
            <div
              key={u.unitId}
              className="p-4 rounded-2xl bg-[#1C1C1C] border border-[#333333] hover:border-[#C9A227]/40 space-y-3 transition flex flex-col justify-between"
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="font-black text-xs text-[#D4AF37]">{u.callsign}</span>
                    <span className="text-[10px] bg-[#242424] text-[#B8B8B8] px-2 py-0.2 rounded border border-[#383838]">
                      {u.unitId}
                    </span>
                  </div>
                  <span className="text-[9px] font-black bg-emerald-950/80 text-emerald-400 border border-emerald-800/40 px-2 py-0.5 rounded-full uppercase">
                    {u.currentStatus}
                  </span>
                </div>

                <h4 className="font-bold text-sm text-[#F5F5F5]">{u.officerName}</h4>
                <p className="text-[11px] text-[#888888] flex items-center gap-1">
                  <MapPin size={11} className="text-[#D4AF37]" />
                  <span>{u.assignedZone}</span>
                </p>

                <div className="grid grid-cols-3 gap-2 text-[11px] pt-1 border-t border-[#2B2B2B]">
                  <div>
                    <span className="text-[#666666] block text-[10px]">Radio Battery:</span>
                    <span className="font-bold text-emerald-400">{u.batteryPct}%</span>
                  </div>
                  <div>
                    <span className="text-[#666666] block text-[10px]">Bodycam:</span>
                    <span className="font-bold text-[#F5F5F5]">{u.bodyCamStatus.split(' ')[0]}</span>
                  </div>
                  <div>
                    <span className="text-[#666666] block text-[10px]">Last Check-In:</span>
                    <span className="font-bold text-cyan-400">{u.lastCheckinTime}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* NFC Patrol Checkpoint Sweeps */}
      <div className="bg-[#242424] rounded-2xl border border-[#383838] p-5 sm:p-6 space-y-4 shadow-sm">
        <div className="flex items-center justify-between pb-3 border-b border-[#333333]">
          <div>
            <h3 className="font-extrabold text-sm text-[#F5F5F5] flex items-center gap-2">
              <MapPin size={16} className="text-[#D4AF37]" />
              <span>NFC Electronic Guard Tour Checkpoint Sweeps</span>
            </h3>
            <p className="text-[11px] text-[#888888]">Physical cryptographic NFC tags mounted in sensitive mall infrastructure corridors</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {checkpoints.map((chk) => (
            <div
              key={chk.id}
              className="p-4 rounded-2xl bg-[#1C1C1C] border border-[#333333] hover:border-[#C9A227]/40 space-y-3 transition flex flex-col justify-between"
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-black text-[#D4AF37] bg-[#242424] px-2 py-0.2 rounded border border-[#C9A227]/30">
                    {chk.nfcTagId}
                  </span>
                  <span className="text-[9px] font-black bg-emerald-950/80 text-emerald-400 border border-emerald-800/40 px-2 py-0.5 rounded-full">
                    {chk.status}
                  </span>
                </div>

                <h4 className="font-bold text-xs text-[#F5F5F5]">{chk.zone}</h4>
                <p className="text-[11px] text-[#888888]">
                  Sweep Interval: <b className="text-[#B8B8B8]">{chk.scheduledIntervalMinutes} Minutes</b> • Last Officer: {chk.patrolOfficer}
                </p>

                <div className="p-2.5 rounded-xl bg-[#242424] border border-[#383838] flex items-center justify-between text-xs">
                  <span className="text-[#888888]">Last Scanned Timestamp:</span>
                  <span className="font-black text-[#D4AF37]">{chk.lastScannedTime}</span>
                </div>
              </div>

              <button
                onClick={() => {
                  setSelectedCheckpoint(chk);
                }}
                className="w-full mt-2 py-2 rounded-xl bg-[#242424] hover:bg-[#2B2B2B] text-[#D4AF37] border border-[#C9A227]/30 text-xs font-bold transition flex items-center justify-center gap-1.5"
              >
                <CheckCircle2 size={13} />
                <span>Simulate NFC Tag Scan</span>
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* NFC Scan Modal */}
      {selectedCheckpoint && (
        <Modal
          isOpen={!!selectedCheckpoint}
          onClose={() => setSelectedCheckpoint(null)}
          title={`Simulate NFC Scan — ${selectedCheckpoint.zone}`}
          size="sm"
        >
          <form onSubmit={handleScanCheckpointSubmit} className="space-y-4 text-xs">
            <div className="p-3 rounded-xl bg-[#1C1C1C] border border-[#383838] space-y-1">
              <span className="text-[10px] text-[#888888] block">NFC Tag Identification:</span>
              <p className="font-bold text-[#F5F5F5]">{selectedCheckpoint.zone} ({selectedCheckpoint.nfcTagId})</p>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-[#F5F5F5] uppercase tracking-wider mb-1">
                Patrol Officer Scanning Tag
              </label>
              <select
                value={scanningOfficer}
                onChange={(e) => setScanningOfficer(e.target.value)}
                className="w-full bg-[#1C1C1C] border border-[#383838] text-[#F5F5F5] p-2.5 rounded-xl text-xs outline-none"
              >
                <option value="Officer John Martinez">Officer John Martinez (Alpha-1)</option>
                <option value="Officer Marcus Cole">Officer Marcus Cole (Bravo-2)</option>
                <option value="Officer David Zhao">Officer David Zhao (Charlie-3)</option>
                <option value="Tactical Lead Arthur Vance">Tactical Lead Arthur Vance (Sierra-Lead)</option>
              </select>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setSelectedCheckpoint(null)}
                className="px-4 py-2 rounded-xl bg-[#1C1C1C] border border-[#383838] text-[#B8B8B8] font-bold text-xs"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#C9A227] to-[#D4AF37] text-[#121212] font-black text-xs transition shadow-gold"
              >
                Confirm NFC Sweep
              </button>
            </div>
          </form>
        </Modal>
      )}

      {/* Rapid Response Modal */}
      {dispatchModalOpen && (
        <Modal
          isOpen={dispatchModalOpen}
          onClose={() => setDispatchModalOpen(false)}
          title="Mobilize Tactical Rapid Response"
          size="sm"
        >
          <form onSubmit={handleDispatchRapidResponse} className="space-y-4 text-xs">
            <div>
              <label className="block text-[11px] font-bold text-[#F5F5F5] uppercase tracking-wider mb-1">
                Emergency Priority Code
              </label>
              <select
                value={emergencyCode}
                onChange={(e) => setEmergencyCode(e.target.value)}
                className="w-full bg-[#1C1C1C] border border-[#383838] text-[#F5F5F5] p-2.5 rounded-xl text-xs outline-none"
              >
                <option value="Code Yellow — Shoplifting / Rapid Response">Code Yellow — Shoplifting / Rapid Response</option>
                <option value="Code Red — Physical Altercation / Threat">Code Red — Physical Altercation / Threat</option>
                <option value="Code Blue — Medical Emergency / AED Needed">Code Blue — Medical Emergency / AED Needed</option>
                <option value="Code Amber — Missing Child Broadcast">Code Amber — Missing Child Broadcast</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-[#F5F5F5] uppercase tracking-wider mb-1">
                Target Mall Location / Storefront
              </label>
              <input
                type="text"
                required
                value={targetLocation}
                onChange={(e) => setTargetLocation(e.target.value)}
                className="w-full bg-[#1C1C1C] border border-[#383838] text-[#F5F5F5] p-2.5 rounded-xl text-xs outline-none"
              />
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setDispatchModalOpen(false)}
                className="px-4 py-2 rounded-xl bg-[#1C1C1C] border border-[#383838] text-[#B8B8B8] font-bold text-xs"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs transition"
              >
                Mobilize Units Immediately
              </button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
}
