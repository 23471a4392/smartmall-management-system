import React, { useState } from 'react';
import {
  ShieldAlert,
  Radio,
  Lock,
  Unlock,
  AlertOctagon,
  Download,
  Plus,
  ArrowRight,
  PhoneCall,
  CheckCircle2,
  FileText,
  RotateCcw,
  Search,
  Eye
} from 'lucide-react';
import MetricCard from '../../components/charts/MetricCard';
import Modal from '../../components/common/Modal';
import { useNotification } from '../../context/NotificationContext';
import { useMallOperations } from '../../context/MallOperationsContext';

export default function SecurityIncidentCommandWorkbench() {
  const { showToast } = useNotification();
  const { sendDepartmentNotification } = useMallOperations();

  const [evidenceItems, setEvidenceItems] = useState([
    {
      id: 'EVD-901',
      incidentRef: 'INC-L1-4819',
      category: 'Digital Video Footage (4K)',
      itemDescription: 'Camera CAM-103 East Corridor surveillance video export (14:15 - 14:35)',
      custodyOfficer: 'Officer John Martinez',
      storageLocation: 'Digital Evidence SAN Vault Rack B',
      hashSha256: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
      status: 'Sealed & Logged'
    },
    {
      id: 'EVD-902',
      incidentRef: 'INC-L2-3310',
      category: 'Physical Property',
      itemDescription: 'Unattended leather briefcase recovered from Level 2 Concourse',
      custodyOfficer: 'Officer Marcus Cole',
      storageLocation: 'Physical Evidence Safe Locker 04',
      hashSha256: 'BARCODE-PHYS-884102',
      status: 'Awaiting Owner Identification'
    }
  ]);

  const [cadLinkActive, setCadLinkActive] = useState(true);
  const [gatesLockedDown, setGatesLockedDown] = useState(false);

  const [showEvidenceModal, setShowEvidenceModal] = useState(false);
  const [incidentRef, setIncidentRef] = useState('INC-2024-884');
  const [evdCategory, setEvdCategory] = useState('Digital Video Footage');
  const [evdDescription, setEvdDescription] = useState('');
  const [evdOfficer, setEvdOfficer] = useState('Officer John Martinez');

  const handleCreateEvidenceSubmit = (e) => {
    e.preventDefault();
    if (!evdDescription.trim()) return;

    const newItem = {
      id: `EVD-${Math.floor(900 + Math.random() * 99)}`,
      incidentRef,
      category: evdCategory,
      itemDescription: evdDescription.trim(),
      custodyOfficer: evdOfficer,
      storageLocation: 'Evidence Locker Unit 02',
      hashSha256: `SHA-${Math.floor(10000000 + Math.random() * 90000000)}`,
      status: 'Sealed & Logged'
    };

    setEvidenceItems([newItem, ...evidenceItems]);
    setShowEvidenceModal(false);
    setEvdDescription('');

    showToast(`Evidence item #${newItem.id} logged under chain-of-custody seal!`, 'success', 'Evidence Recorded');
  };

  const handleToggleLockdown = () => {
    const nextState = !gatesLockedDown;
    setGatesLockedDown(nextState);

    if (nextState) {
      sendDepartmentNotification({
        targetRole: 'security_staff',
        title: 'PERIMETER LOCKDOWN INITIATED',
        message: 'All exterior vehicular gates and sliding glass portals locked down.',
        module: 'Security & CCTV',
        customerName: 'Tactical Workbench Operator',
        referenceId: 'LOCKDOWN',
        priority: 'Urgent',
        link: '/staff/security',
        type: 'status_change'
      });

      sendDepartmentNotification({
        targetRole: 'manager',
        title: 'TACTICAL PERIMETER LOCKDOWN ACTIVE',
        message: 'Emergency electromagnetic gate locking engaged.',
        module: 'Security & CCTV',
        customerName: 'Tactical Workbench Operator',
        referenceId: 'LOCKDOWN',
        priority: 'Urgent',
        link: '/manager',
        type: 'status_change'
      });

      showToast('PERIMETER LOCKDOWN: Exterior barriers lowered and doors secured!', 'error', 'Lockdown Active');
    } else {
      showToast('Perimeter lockdown released. Nominal entry/exit resumed.', 'success', 'Lockdown Cleared');
    }
  };

  const handleExportCSV = () => {
    const headers = 'Evidence ID,Incident Ref,Category,Description,Custodian Officer,Location,Status\n';
    const rows = evidenceItems
      .map(
        (e) =>
          `"${e.id}","${e.incidentRef}","${e.category}","${e.itemDescription}","${e.custodyOfficer}","${e.storageLocation}","${e.status}"`
      )
      .join('\n');

    const blob = new Blob([headers + rows], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `smartmall_evidence_chain_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    showToast('Downloaded evidence chain of custody manifest CSV.', 'success', 'Export Complete');
  };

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
              Tactical Security & Incident Desk
            </span>
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-[#F5F5F5]">
            Security Incident Command & Evidence Chain
          </h1>
          <p className="text-xs text-[#888888] max-w-xl">
            Direct 911 CAD integration, physical and digital evidence locker logging, perimeter lockdown control switches, and forensic incident dossiers.
          </p>
        </div>

        <div className="flex items-center gap-2.5 flex-wrap">
          <button
            onClick={handleToggleLockdown}
            className={`px-4 py-2.5 rounded-xl font-bold text-xs transition flex items-center gap-1.5 shadow-sm ${
              gatesLockedDown
                ? 'bg-rose-600 hover:bg-rose-500 text-white animate-pulse'
                : 'bg-[#1C1C1C] hover:bg-[#2B2B2B] text-rose-400 border border-rose-800/40'
            }`}
          >
            {gatesLockedDown ? <Unlock size={14} /> : <Lock size={14} />}
            <span>{gatesLockedDown ? 'Release Perimeter Lockdown' : 'Trigger Perimeter Lockdown'}</span>
          </button>

          <button
            onClick={() => setShowEvidenceModal(true)}
            className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#C9A227] to-[#D4AF37] hover:from-[#B38E1E] hover:to-[#C9A227] text-[#121212] font-black text-xs transition shadow-gold flex items-center gap-1.5"
          >
            <Plus size={14} />
            <span>Log Evidence Item</span>
          </button>

          <button
            onClick={handleExportCSV}
            className="px-4 py-2.5 rounded-xl bg-[#1C1C1C] hover:bg-[#2B2B2B] text-[#D4AF37] border border-[#C9A227]/40 text-xs font-bold transition flex items-center gap-1.5"
          >
            <Download size={14} />
            <span>Export Evidence Log</span>
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Direct CAD 911 Link"
          value="Connected"
          change="Metro Police CAD Uplink Active"
          icon={<PhoneCall size={18} />}
          color="emerald"
        />
        <MetricCard
          title="Perimeter Gates"
          value={gatesLockedDown ? 'LOCKED DOWN' : 'All Clear / Open'}
          change="Electromagnetic Barrier Status"
          icon={<Lock size={18} />}
          color={gatesLockedDown ? 'rose' : 'emerald'}
        />
        <MetricCard
          title="Logged Evidence"
          value={`${evidenceItems.length} Items`}
          change="Chain of Custody Verified"
          icon={<FileText size={18} />}
          color="gold"
        />
        <MetricCard
          title="Tactical SLA"
          value="100% Passed"
          change="All Calls Dispatched < 3m"
          icon={<CheckCircle2 size={18} />}
          color="emerald"
        />
      </div>

      {/* Evidence Locker Manifest */}
      <div className="bg-[#242424] rounded-2xl border border-[#383838] p-5 sm:p-6 space-y-4 shadow-sm">
        <div className="flex items-center justify-between pb-3 border-b border-[#333333]">
          <div>
            <h3 className="font-extrabold text-sm text-[#F5F5F5] flex items-center gap-2">
              <FileText size={16} className="text-[#D4AF37]" />
              <span>Forensic Evidence Locker (Chain of Custody Log)</span>
            </h3>
            <p className="text-[11px] text-[#888888]">Tamper-evident logs with cryptographic SHA-256 digital signatures</p>
          </div>
        </div>

        <div className="space-y-3">
          {evidenceItems.map((evd) => (
            <div
              key={evd.id}
              className="p-4 rounded-2xl bg-[#1C1C1C] border border-[#333333] hover:border-[#C9A227]/40 space-y-2.5 transition text-xs shadow-sm"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-[#2B2B2B]">
                <div className="flex items-center gap-2">
                  <span className="font-mono font-black text-sm text-[#D4AF37]">{evd.id}</span>
                  <span className="font-bold text-[#F5F5F5]">{evd.category}</span>
                  <span className="text-[10px] bg-[#242424] text-[#B8B8B8] px-2 py-0.2 rounded border border-[#383838]">
                    Ref: {evd.incidentRef}
                  </span>
                  <span className="text-[9px] font-black bg-emerald-950/80 text-emerald-400 border border-emerald-800/40 px-2 py-0.2 rounded-full uppercase">
                    {evd.status}
                  </span>
                </div>
                <span className="text-[11px] text-[#888888]">Custodian: <b className="text-[#F5F5F5]">{evd.custodyOfficer}</b></span>
              </div>

              <p className="text-[11px] text-[#B8B8B8]">{evd.itemDescription}</p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[10px] text-[#666666] pt-1">
                <div>Storage Location: <b className="text-[#F5F5F5]">{evd.storageLocation}</b></div>
                <div className="truncate">Digital Signature / Seal: <b className="font-mono text-cyan-400">{evd.hashSha256}</b></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Log Evidence Modal */}
      {showEvidenceModal && (
        <Modal
          isOpen={showEvidenceModal}
          onClose={() => setShowEvidenceModal(false)}
          title="Log Item into Forensic Evidence Locker"
          size="sm"
        >
          <form onSubmit={handleCreateEvidenceSubmit} className="space-y-4 text-xs">
            <div>
              <label className="block text-[11px] font-bold text-[#F5F5F5] uppercase tracking-wider mb-1">
                Incident Reference #
              </label>
              <input
                type="text"
                required
                value={incidentRef}
                onChange={(e) => setIncidentRef(e.target.value)}
                className="w-full bg-[#1C1C1C] border border-[#383838] text-[#F5F5F5] p-2.5 rounded-xl text-xs outline-none focus:border-[#C9A227]"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-[#F5F5F5] uppercase tracking-wider mb-1">
                Evidence Category
              </label>
              <select
                value={evdCategory}
                onChange={(e) => setEvdCategory(e.target.value)}
                className="w-full bg-[#1C1C1C] border border-[#383838] text-[#F5F5F5] p-2.5 rounded-xl text-xs outline-none"
              >
                <option value="Digital Video Footage (4K)">Digital Video Footage (4K)</option>
                <option value="Physical Property / Unattended Item">Physical Property / Unattended Item</option>
                <option value="Written Eyewitness Statement">Written Eyewitness Statement</option>
                <option value="Audio Dispatch Recording">Audio Dispatch Recording</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-[#F5F5F5] uppercase tracking-wider mb-1">
                Detailed Item Description
              </label>
              <textarea
                rows={2}
                required
                value={evdDescription}
                onChange={(e) => setEvdDescription(e.target.value)}
                placeholder="Describe physical characteristics, serial numbers, or video timestamps..."
                className="w-full bg-[#1C1C1C] border border-[#383838] text-[#F5F5F5] p-2.5 rounded-xl text-xs outline-none focus:border-[#C9A227]"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-[#F5F5F5] uppercase tracking-wider mb-1">
                Custody Receiving Officer
              </label>
              <input
                type="text"
                required
                value={evdOfficer}
                onChange={(e) => setEvdOfficer(e.target.value)}
                className="w-full bg-[#1C1C1C] border border-[#383838] text-[#F5F5F5] p-2.5 rounded-xl text-xs outline-none"
              />
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowEvidenceModal(false)}
                className="px-4 py-2 rounded-xl bg-[#1C1C1C] border border-[#383838] text-[#B8B8B8] font-bold text-xs"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#C9A227] to-[#D4AF37] text-[#121212] font-black text-xs transition shadow-gold"
              >
                Seal & Store in Locker
              </button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
}
