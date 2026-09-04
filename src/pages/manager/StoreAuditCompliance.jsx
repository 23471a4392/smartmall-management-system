import React, { useState, useEffect } from 'react';
import {
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  FileCheck,
  Star,
  Sliders,
  Volume2,
  Download,
  Filter,
  Search,
  RotateCcw,
  Camera,
  AlertCircle,
  Plus
} from 'lucide-react';
import MetricCard from '../../components/charts/MetricCard';
import Modal from '../../components/common/Modal';
import { useNotification } from '../../context/NotificationContext';
import { useMallOperations } from '../../context/MallOperationsContext';
import leasingContractService from '../../services/leasingContractService';

export default function StoreAuditCompliance() {
  const { showToast } = useNotification();
  const { sendDepartmentNotification } = useMallOperations();

  const [audits, setAudits] = useState([]);
  const [leases, setLeases] = useState([]);
  const [showAuditModal, setShowAuditModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Form State
  const [tenantName, setTenantName] = useState('Urban Fashion Co.');
  const [storeId, setStoreId] = useState('store-01');
  const [auditorName, setAuditorName] = useState('Sarah Jenkins (Head of Mall Standards)');
  const [signageScore, setSignageScore] = useState(95);
  const [lightingScore, setLightingScore] = useState(90);
  const [fireSafetyScore, setFireSafetyScore] = useState(95);
  const [hospitalityScore, setHospitalityScore] = useState(92);
  const [soundDb, setSoundDb] = useState(55);
  const [infractions, setInfractions] = useState('');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    setAudits(leasingContractService.getAudits());
    setLeases(leasingContractService.getLeases());
  };

  const handleConductAuditSubmit = (e) => {
    e.preventDefault();

    const infractionList = infractions
      .split('\n')
      .map((i) => i.trim())
      .filter(Boolean);

    const newAudit = leasingContractService.conductStoreAudit({
      tenantName,
      storeId,
      auditor: auditorName,
      storefrontSignageScore: Number(signageScore),
      windowDisplayLightingScore: Number(lightingScore),
      aisleClearanceFireSafetyScore: Number(fireSafetyScore),
      mysteryShopperHospitalityScore: Number(hospitalityScore),
      soundVolumeDecibels: Number(soundDb),
      infractionsFound: infractionList
    });

    loadData();
    setShowAuditModal(false);

    // Send department notification to Store Sales staff
    sendDepartmentNotification({
      targetRole: 'store_sales',
      title: `Store Standards Audit Completed: ${newAudit.overallScore}% Score`,
      message: `${tenantName} scored ${newAudit.overallScore}% in visual merchandising & safety compliance.`,
      module: 'Store Sales',
      customerName: auditorName,
      referenceId: newAudit.id,
      priority: newAudit.overallScore < 85 ? 'High' : 'Low',
      link: '/staff/store',
      type: 'status_change'
    });

    showToast(
      `Store audit recorded for ${tenantName}! Overall Score: ${newAudit.overallScore}% (${newAudit.status}).`,
      'success',
      'Audit Recorded'
    );
  };

  const handleIssueCitation = (audit) => {
    sendDepartmentNotification({
      targetRole: 'store_sales',
      title: `FORMAL CITATION: Mall Visual Standards Infraction`,
      message: `${audit.tenantName} received formal correction citation for: ${audit.infractionsFound.join(', ')}`,
      module: 'Store Sales',
      customerName: 'Compliance Directorate',
      referenceId: audit.id,
      priority: 'High',
      link: '/staff/store',
      type: 'complaint'
    });

    sendDepartmentNotification({
      targetRole: 'manager',
      title: `TENANT CITATION ISSUED: ${audit.tenantName}`,
      message: `Audit infraction citation dispatched. Tenant given 48 hours to cure.`,
      module: 'Store Sales',
      customerName: 'Compliance Directorate',
      referenceId: audit.id,
      priority: 'High',
      link: '/manager',
      type: 'complaint'
    });

    showToast(`Issued formal visual standards citation to ${audit.tenantName}!`, 'warning', 'Citation Issued');
  };

  const handleExportCSV = () => {
    const headers = 'Audit ID,Tenant Name,Date,Auditor,Overall %,Signage,Lighting,Fire Safety,Hospitality,Decibels,Status\n';
    const rows = audits
      .map(
        (a) =>
          `"${a.id}","${a.tenantName}","${a.auditDate}","${a.auditor}",${a.overallScore}%,${a.storefrontSignageScore}%,${a.windowDisplayLightingScore}%,${a.aisleClearanceFireSafetyScore}%,${a.mysteryShopperHospitalityScore}%,${a.soundVolumeDecibels}dB,"${a.status}"`
      )
      .join('\n');

    const blob = new Blob([headers + rows], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `smartmall_store_audits_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    showToast('Downloaded visual merchandising compliance audits CSV.', 'success', 'Export Complete');
  };

  const filteredAudits = audits.filter(
    (a) =>
      a.tenantName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.auditor.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const avgMallCompliance =
    audits.length > 0
      ? Math.round(audits.reduce((sum, a) => sum + a.overallScore, 0) / audits.length)
      : 96;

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
              Retail Excellence & Standards
            </span>
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-[#F5F5F5]">
            Store Merchandising, Safety & Audit Compliance
          </h1>
          <p className="text-xs text-[#888888] max-w-xl">
            Multi-point inspection scorecards for storefront architectural guidelines, window display lumens, fire egress clearances, sound acoustic levels, and mystery shopper hospitality.
          </p>
        </div>

        <div className="flex items-center gap-2.5 flex-wrap">
          <button
            onClick={() => setShowAuditModal(true)}
            className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#C9A227] to-[#D4AF37] hover:from-[#B38E1E] hover:to-[#C9A227] text-[#121212] font-black text-xs transition shadow-gold flex items-center gap-1.5"
          >
            <Plus size={14} />
            <span>Conduct New Store Audit</span>
          </button>

          <button
            onClick={handleExportCSV}
            className="px-4 py-2.5 rounded-xl bg-[#1C1C1C] hover:bg-[#2B2B2B] text-[#D4AF37] border border-[#C9A227]/40 text-xs font-bold transition flex items-center gap-1.5"
          >
            <Download size={14} />
            <span>Export Audit Ledger</span>
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Average Compliance"
          value={`${avgMallCompliance}%`}
          change="Mall-Wide Quality Index"
          icon={<Star size={18} />}
          color="gold"
        />
        <MetricCard
          title="Audits Completed"
          value={`${audits.length} Audits`}
          change="Current Fiscal Cycle"
          icon={<FileCheck size={18} />}
          color="primary"
        />
        <MetricCard
          title="Certified Stores"
          value={`${leases.length} Tenants`}
          change="100% Lease Inspection"
          icon={<CheckCircle2 size={18} />}
          color="emerald"
        />
        <MetricCard
          title="Active Citations"
          value="1 Notice"
          change="Pending 48h Resolution"
          icon={<AlertTriangle size={18} />}
          color="rose"
        />
      </div>

      {/* Search Bar */}
      <div className="bg-[#242424] border border-[#383838] p-4 rounded-2xl shadow-sm">
        <div className="relative w-full sm:w-80">
          <Search size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#888888]" />
          <input
            type="text"
            placeholder="Search audits by tenant or auditor..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-[#1C1C1C] border border-[#383838] rounded-xl pl-9 pr-3.5 py-2 text-xs text-[#F5F5F5] outline-none focus:border-[#C9A227]"
          />
        </div>
      </div>

      {/* Audit Records List */}
      <div className="space-y-4">
        {filteredAudits.map((audit) => (
          <div
            key={audit.id}
            className="p-5 rounded-2xl bg-[#1C1C1C] border border-[#333333] hover:border-[#C9A227]/40 space-y-4 transition shadow-sm"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#2B2B2B]">
              <div className="space-y-0.5">
                <div className="flex items-center gap-2">
                  <h3 className="font-extrabold text-sm text-[#F5F5F5]">{audit.tenantName}</h3>
                  <span className="text-[10px] font-black text-[#D4AF37] bg-[#242424] px-2 py-0.2 rounded border border-[#C9A227]/30">
                    {audit.id}
                  </span>
                  <span
                    className={`text-[9px] font-black px-2 py-0.5 rounded-full uppercase ${
                      audit.overallScore >= 90
                        ? 'bg-emerald-950/80 text-emerald-400 border border-emerald-800/40'
                        : 'bg-amber-950/80 text-amber-400 border border-amber-800/40'
                    }`}
                  >
                    {audit.status}
                  </span>
                </div>
                <p className="text-[11px] text-[#888888]">
                  Audited on <b className="text-[#B8B8B8]">{audit.auditDate}</b> by {audit.auditor}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs text-[#888888]">Composite Score:</span>
                <span className="text-base font-black text-[#D4AF37] bg-[#242424] px-3 py-1 rounded-xl border border-[#C9A227]/30">
                  {audit.overallScore}%
                </span>
              </div>
            </div>

            {/* Score Breakdown Pills */}
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 text-xs">
              <div className="p-3 rounded-xl bg-[#242424] border border-[#383838]">
                <span className="text-[10px] text-[#888888] block">Storefront Signage:</span>
                <span className="font-black text-emerald-400">{audit.storefrontSignageScore}%</span>
              </div>
              <div className="p-3 rounded-xl bg-[#242424] border border-[#383838]">
                <span className="text-[10px] text-[#888888] block">Window Lumens:</span>
                <span className="font-black text-[#F5F5F5]">{audit.windowDisplayLightingScore}%</span>
              </div>
              <div className="p-3 rounded-xl bg-[#242424] border border-[#383838]">
                <span className="text-[10px] text-[#888888] block">Fire Egress Safety:</span>
                <span className="font-black text-emerald-400">{audit.aisleClearanceFireSafetyScore}%</span>
              </div>
              <div className="p-3 rounded-xl bg-[#242424] border border-[#383838]">
                <span className="text-[10px] text-[#888888] block">Mystery Shopper:</span>
                <span className="font-black text-[#D4AF37]">{audit.mysteryShopperHospitalityScore}%</span>
              </div>
              <div className="p-3 rounded-xl bg-[#242424] border border-[#383838]">
                <span className="text-[10px] text-[#888888] block">Acoustic Level:</span>
                <span className="font-black text-cyan-400">{audit.soundVolumeDecibels} dB</span>
              </div>
            </div>

            {/* Infractions Section */}
            {audit.infractionsFound && audit.infractionsFound.length > 0 && (
              <div className="p-3.5 rounded-xl bg-amber-950/30 border border-amber-800/40 text-xs space-y-1.5">
                <span className="text-[10px] font-black uppercase text-amber-400 flex items-center gap-1">
                  <AlertCircle size={12} />
                  <span>Infractions Found During Audit:</span>
                </span>
                <ul className="list-disc list-inside text-[11px] text-[#B8B8B8] space-y-0.5">
                  {audit.infractionsFound.map((inf, idx) => (
                    <li key={idx}>{inf}</li>
                  ))}
                </ul>
              </div>
            )}

            {/* Bottom Actions */}
            <div className="flex items-center justify-end gap-2 pt-2 border-t border-[#2B2B2B]">
              {audit.infractionsFound && audit.infractionsFound.length > 0 && (
                <button
                  onClick={() => handleIssueCitation(audit)}
                  className="px-3.5 py-1.5 rounded-xl bg-amber-600 hover:bg-amber-500 text-white font-bold text-xs transition flex items-center gap-1"
                >
                  <AlertTriangle size={12} />
                  <span>Issue Formal Citation</span>
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Conduct Audit Modal */}
      {showAuditModal && (
        <Modal
          isOpen={showAuditModal}
          onClose={() => setShowAuditModal(false)}
          title="Conduct Retail Standards & Safety Audit"
          size="md"
        >
          <form onSubmit={handleConductAuditSubmit} className="space-y-4 text-xs">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-bold text-[#F5F5F5] uppercase tracking-wider mb-1">
                  Tenant Store
                </label>
                <select
                  value={tenantName}
                  onChange={(e) => {
                    setTenantName(e.target.value);
                    const match = leases.find((l) => l.tenantName === e.target.value);
                    if (match) setStoreId(match.storeId);
                  }}
                  className="w-full bg-[#1C1C1C] border border-[#383838] text-[#F5F5F5] p-2.5 rounded-xl text-xs outline-none"
                >
                  {leases.map((l) => (
                    <option key={l.id} value={l.tenantName}>
                      {l.tenantName} ({l.unitNumber})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-[#F5F5F5] uppercase tracking-wider mb-1">
                  Lead Inspector / Auditor
                </label>
                <input
                  type="text"
                  required
                  value={auditorName}
                  onChange={(e) => setAuditorName(e.target.value)}
                  className="w-full bg-[#1C1C1C] border border-[#383838] text-[#F5F5F5] p-2.5 rounded-xl text-xs outline-none"
                />
              </div>
            </div>

            <div className="space-y-3 p-3.5 rounded-xl bg-[#1C1C1C] border border-[#383838]">
              <span className="text-[10px] font-black uppercase text-[#D4AF37] block">Inspection Scoring Metrics</span>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <div className="flex justify-between text-[#888888] mb-1">
                    <span>Storefront Signage:</span>
                    <span className="font-bold text-[#F5F5F5]">{signageScore}%</span>
                  </div>
                  <input
                    type="range"
                    min="50"
                    max="100"
                    value={signageScore}
                    onChange={(e) => setSignageScore(e.target.value)}
                    className="w-full accent-[#D4AF37]"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-[#888888] mb-1">
                    <span>Window Display Lighting:</span>
                    <span className="font-bold text-[#F5F5F5]">{lightingScore}%</span>
                  </div>
                  <input
                    type="range"
                    min="50"
                    max="100"
                    value={lightingScore}
                    onChange={(e) => setLightingScore(e.target.value)}
                    className="w-full accent-[#D4AF37]"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-[#888888] mb-1">
                    <span>Aisle Clearance Fire Safety:</span>
                    <span className="font-bold text-[#F5F5F5]">{fireSafetyScore}%</span>
                  </div>
                  <input
                    type="range"
                    min="50"
                    max="100"
                    value={fireSafetyScore}
                    onChange={(e) => setFireSafetyScore(e.target.value)}
                    className="w-full accent-[#D4AF37]"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-[#888888] mb-1">
                    <span>Mystery Shopper Hospitality:</span>
                    <span className="font-bold text-[#F5F5F5]">{hospitalityScore}%</span>
                  </div>
                  <input
                    type="range"
                    min="50"
                    max="100"
                    value={hospitalityScore}
                    onChange={(e) => setHospitalityScore(e.target.value)}
                    className="w-full accent-[#D4AF37]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-[#888888] uppercase mb-1">
                  Ambient Music Volume (dB)
                </label>
                <input
                  type="number"
                  min="40"
                  max="85"
                  value={soundDb}
                  onChange={(e) => setSoundDb(e.target.value)}
                  className="w-full bg-[#242424] border border-[#383838] text-[#F5F5F5] p-2 rounded-xl text-xs outline-none"
                />
                <span className="text-[10px] text-[#666666] mt-0.5 block">Mall lease covenant requires background music &lt; 60 dB</span>
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-[#F5F5F5] uppercase tracking-wider mb-1">
                Infractions Found (One per line, optional)
              </label>
              <textarea
                rows={2}
                value={infractions}
                onChange={(e) => setInfractions(e.target.value)}
                placeholder="e.g. Promotional poster affixed to exterior glass without approval..."
                className="w-full bg-[#1C1C1C] border border-[#383838] text-[#F5F5F5] p-2.5 rounded-xl text-xs outline-none"
              />
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowAuditModal(false)}
                className="px-4 py-2 rounded-xl bg-[#1C1C1C] border border-[#383838] text-[#B8B8B8] font-bold text-xs"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#C9A227] to-[#D4AF37] text-[#121212] font-black text-xs transition shadow-gold"
              >
                Certify & Record Audit
              </button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
}
