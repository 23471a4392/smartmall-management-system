import React, { useState, useEffect } from 'react';
import {
  Wrench,
  Flame,
  ShieldCheck,
  CheckCircle2,
  Clock,
  Download,
  Filter,
  Search,
  Plus,
  ArrowRight,
  Sliders,
  DollarSign,
  AlertTriangle,
  RotateCcw
} from 'lucide-react';
import MetricCard from '../../components/charts/MetricCard';
import Modal from '../../components/common/Modal';
import { useNotification } from '../../context/NotificationContext';
import { useTheme } from '../../context/ThemeContext';
import tenantFitOutProjectService, { FITOUT_STATUSES } from '../../services/tenantFitOutProjectService';

export default function TenantFitOutPermitsHub() {
  const { showToast } = useNotification();
  const { formatPrice } = useTheme();

  const [projects, setProjects] = useState([]);
  const [selectedProjectForProgress, setSelectedProjectForProgress] = useState(null);
  const [progressValue, setProgressValue] = useState(50);

  const [showCreateModal, setShowCreateModal] = useState(false);
  const [tenantName, setTenantName] = useState('Louis Vuitton Maison');
  const [unitNumber, setUnitNumber] = useState('Unit 105 (Level 1 South)');
  const [contractor, setContractor] = useState('Hensel Phelps Retail Construction');
  const [superintendent, setSuperintendent] = useState('Robert Vance');
  const [openingDate, setOpeningDate] = useState('2025-02-15');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    setProjects(tenantFitOutProjectService.getProjects());
  };

  const handleToggleHotWork = (projectId, active) => {
    tenantFitOutProjectService.toggleHotWorkPermit(projectId, active);
    loadData();
    if (active) {
      showToast('Hot-Work Welding & Grinding Permit ACTIVATED! Fire watch security notified.', 'warning', 'Hot-Work Active');
    } else {
      showToast('Hot-Work Permit closed. Fire watch cleared after mandatory 60m cool down.', 'success', 'Hot-Work Closed');
    }
  };

  const handleProgressSubmit = (e) => {
    e.preventDefault();
    if (!selectedProjectForProgress) return;

    tenantFitOutProjectService.updateProgress(selectedProjectForProgress.projectId, progressValue);
    loadData();
    setSelectedProjectForProgress(null);
    showToast(`Updated buildout progress to ${progressValue}%! Status updated.`, 'success', 'Milestone Updated');
  };

  const handleCreateProjectSubmit = (e) => {
    e.preventDefault();
    if (!tenantName.trim()) return;

    tenantFitOutProjectService.createProject({
      tenantName,
      unitNumber,
      generalContractor: contractor,
      superintendent,
      targetOpeningDate: openingDate
    });

    loadData();
    setShowCreateModal(false);
    showToast(`Fit-out project record registered for ${tenantName}! Hoarding permit issued.`, 'success', 'Project Registered');
  };

  const handleExportCSV = () => {
    const headers = 'Project ID,Tenant,Unit,Contractor,Superintendent,Badges,Hoarding Permit,Hot Work,Target Opening,Progress %,Status\n';
    const rows = projects
      .map(
        (p) =>
          `"${p.projectId}","${p.tenantName}","${p.unitNumber}","${p.generalContractor}","${p.superintendent}",${p.contractorBadgesIssued},"${p.hoardingPermitNumber}",${p.hotWorkPermitActive},"${p.targetOpeningDate}",${p.progressPct}%,"${p.status}"`
      )
      .join('\n');

    const blob = new Blob([headers + rows], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `smartmall_tenant_fitouts_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    showToast('Downloaded Tenant Fit-Out Architectural Buildout CSV.', 'success', 'Export Complete');
  };

  return (
    <div className="space-y-7 bg-[#171717] text-[#F5F5F5]">
      {/* Top Banner */}
      <div className="rounded-2xl bg-[#242424] border border-[#383838] p-5 sm:p-6 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-xl bg-[#1C1C1C] border border-[#C9A227]/40 text-[#D4AF37]">
              <Wrench size={20} />
            </span>
            <span className="text-[10px] font-black uppercase tracking-wider text-[#D4AF37] bg-[#1C1C1C] px-2.5 py-0.5 rounded-full border border-[#C9A227]/30">
              Retail Fit-Out & Architectural Buildout
            </span>
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-[#F5F5F5]">
            Tenant Fit-Out Permits, Hot-Work & Contractor Badges
          </h1>
          <p className="text-xs text-[#888888] max-w-xl">
            Store construction hoarding permits, hot-work fire watch certifications, night noise curfew variances, and escrow deposit releases.
          </p>
        </div>

        <div className="flex items-center gap-2.5 flex-wrap">
          <button
            onClick={() => setShowCreateModal(true)}
            className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#C9A227] to-[#D4AF37] hover:from-[#B38E1E] hover:to-[#C9A227] text-[#121212] font-black text-xs transition shadow-gold flex items-center gap-1.5"
          >
            <Plus size={14} />
            <span>Register New Fit-Out</span>
          </button>

          <button
            onClick={handleExportCSV}
            className="px-4 py-2.5 rounded-xl bg-[#1C1C1C] hover:bg-[#2B2B2B] text-[#D4AF37] border border-[#C9A227]/40 text-xs font-bold transition flex items-center gap-1.5"
          >
            <Download size={14} />
            <span>Export Fit-Out Ledger</span>
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Active Fit-Outs"
          value={`${projects.length} Buildouts`}
          change="Turnover Anticipated"
          icon={<Wrench size={18} />}
          color="primary"
        />
        <MetricCard
          title="Contractor Badges"
          value="50 Issued"
          change="Cryptographic Access"
          icon={<ShieldCheck size={18} />}
          color="emerald"
        />
        <MetricCard
          title="Hot-Work Permits"
          value={`${projects.filter((p) => p.hotWorkPermitActive).length} Active`}
          change="Fire Watch Posted"
          icon={<Flame size={18} />}
          color="gold"
        />
        <MetricCard
          title="Fit-Out Deposits"
          value={formatPrice(projects.reduce((sum, p) => sum + p.fitOutDepositHeld, 0))}
          change="Held in Trust Account"
          icon={<DollarSign size={18} />}
          color="emerald"
        />
      </div>

      {/* Projects List */}
      <div className="space-y-4">
        {projects.map((proj) => (
          <div
            key={proj.projectId}
            className="p-5 rounded-2xl bg-[#1C1C1C] border border-[#333333] hover:border-[#C9A227]/40 space-y-4 transition shadow-sm"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#2B2B2B]">
              <div className="space-y-0.5">
                <div className="flex items-center gap-2">
                  <span className="font-mono font-black text-sm text-[#D4AF37] bg-[#242424] px-2.5 py-0.5 rounded border border-[#C9A227]/30">
                    {proj.projectId}
                  </span>
                  <h3 className="font-extrabold text-sm text-[#F5F5F5]">{proj.tenantName}</h3>
                  <span className="text-[10px] text-[#888888]">({proj.unitNumber})</span>
                  <span className="text-[9px] font-black bg-cyan-950/80 text-cyan-400 border border-cyan-800/40 px-2 py-0.5 rounded-full uppercase">
                    {proj.status}
                  </span>
                </div>
                <p className="text-[11px] text-[#888888]">
                  GC: <b className="text-[#B8B8B8]">{proj.generalContractor}</b> • Superintendent: {proj.superintendent} ({proj.superintendentPhone})
                </p>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-sm font-black text-emerald-400">{proj.progressPct}% Complete</span>
              </div>
            </div>

            {/* Buildout Parameters Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
              <div className="p-2.5 rounded-xl bg-[#242424] border border-[#383838]">
                <span className="text-[10px] text-[#888888] block">Hoarding Permit:</span>
                <span className="font-bold text-[#F5F5F5] font-mono">{proj.hoardingPermitNumber}</span>
              </div>
              <div className="p-2.5 rounded-xl bg-[#242424] border border-[#383838]">
                <span className="text-[10px] text-[#888888] block">Active Badges:</span>
                <span className="font-bold text-cyan-400">{proj.contractorBadgesIssued} Workers</span>
              </div>
              <div className="p-2.5 rounded-xl bg-[#242424] border border-[#383838]">
                <span className="text-[10px] text-[#888888] block">Noise Curfew:</span>
                <span className="font-bold text-[#D4AF37]">{proj.noiseVarianceWindow}</span>
              </div>
              <div className="p-2.5 rounded-xl bg-[#242424] border border-[#383838]">
                <span className="text-[10px] text-[#888888] block">Target Opening:</span>
                <span className="font-bold text-emerald-400">{proj.targetOpeningDate}</span>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="space-y-1">
              <div className="flex justify-between text-[11px] text-[#888888]">
                <span>Architectural Buildout Milestone Progress:</span>
                <span className="font-bold text-[#F5F5F5]">{proj.progressPct}%</span>
              </div>
              <div className="w-full bg-[#2B2B2B] h-2 rounded-full overflow-hidden">
                <div
                  className="bg-gradient-to-r from-[#C9A227] to-[#D4AF37] h-full rounded-full transition-all duration-300"
                  style={{ width: `${proj.progressPct}%` }}
                />
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#2B2B2B] text-xs">
              <div className="flex items-center gap-2">
                <span className="text-[11px] text-[#888888]">Hot-Work Welding Status:</span>
                <span
                  className={`text-[9px] font-black px-2 py-0.5 rounded-full uppercase ${
                    proj.hotWorkPermitActive
                      ? 'bg-amber-950/80 text-amber-400 border border-amber-800/40'
                      : 'bg-[#242424] text-[#666666] border border-[#333333]'
                  }`}
                >
                  {proj.hotWorkPermitActive ? 'Active Welding' : 'Inactive'}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    setSelectedProjectForProgress(proj);
                    setProgressValue(proj.progressPct);
                  }}
                  className="px-3.5 py-1.5 rounded-xl bg-[#242424] hover:bg-[#2B2B2B] text-[#D4AF37] border border-[#C9A227]/30 text-xs font-bold transition flex items-center gap-1"
                >
                  <Sliders size={13} />
                  <span>Update Progress</span>
                </button>

                <button
                  onClick={() => handleToggleHotWork(proj.projectId, !proj.hotWorkPermitActive)}
                  className={`px-3.5 py-1.5 rounded-xl font-bold text-xs transition flex items-center gap-1 ${
                    proj.hotWorkPermitActive
                      ? 'bg-[#1C1C1C] hover:bg-[#2B2B2B] text-[#B8B8B8] border border-[#383838]'
                      : 'bg-amber-600 hover:bg-amber-500 text-white'
                  }`}
                >
                  <Flame size={13} />
                  <span>{proj.hotWorkPermitActive ? 'Revoke Hot-Work' : 'Authorize Hot-Work'}</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Update Progress Modal */}
      {selectedProjectForProgress && (
        <Modal
          isOpen={!!selectedProjectForProgress}
          onClose={() => setSelectedProjectForProgress(null)}
          title={`Update Buildout Progress — ${selectedProjectForProgress.tenantName}`}
          size="sm"
        >
          <form onSubmit={handleProgressSubmit} className="space-y-4 text-xs">
            <div>
              <div className="flex justify-between text-[#888888] mb-1">
                <span>Completed Milestone Progress:</span>
                <span className="font-bold text-[#D4AF37]">{progressValue}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={progressValue}
                onChange={(e) => setProgressValue(Number(e.target.value))}
                className="w-full accent-[#D4AF37]"
              />
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setSelectedProjectForProgress(null)}
                className="px-4 py-2 rounded-xl bg-[#1C1C1C] border border-[#383838] text-[#B8B8B8] font-bold text-xs"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#C9A227] to-[#D4AF37] text-[#121212] font-black text-xs transition shadow-gold"
              >
                Save Milestone
              </button>
            </div>
          </form>
        </Modal>
      )}

      {/* Create Project Modal */}
      {showCreateModal && (
        <Modal
          isOpen={showCreateModal}
          onClose={() => setShowCreateModal(false)}
          title="Register Commercial Fit-Out Buildout"
          size="md"
        >
          <form onSubmit={handleCreateProjectSubmit} className="space-y-4 text-xs">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-bold text-[#F5F5F5] uppercase tracking-wider mb-1">
                  Tenant Brand Name
                </label>
                <input
                  type="text"
                  required
                  value={tenantName}
                  onChange={(e) => setTenantName(e.target.value)}
                  className="w-full bg-[#1C1C1C] border border-[#383838] text-[#F5F5F5] p-2.5 rounded-xl text-xs outline-none focus:border-[#C9A227]"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-[#F5F5F5] uppercase tracking-wider mb-1">
                  Leased Unit / Location
                </label>
                <input
                  type="text"
                  required
                  value={unitNumber}
                  onChange={(e) => setUnitNumber(e.target.value)}
                  className="w-full bg-[#1C1C1C] border border-[#383838] text-[#F5F5F5] p-2.5 rounded-xl text-xs outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-bold text-[#F5F5F5] uppercase tracking-wider mb-1">
                  General Contractor Company
                </label>
                <input
                  type="text"
                  required
                  value={contractor}
                  onChange={(e) => setContractor(e.target.value)}
                  className="w-full bg-[#1C1C1C] border border-[#383838] text-[#F5F5F5] p-2.5 rounded-xl text-xs outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-[#F5F5F5] uppercase tracking-wider mb-1">
                  Lead Superintendent
                </label>
                <input
                  type="text"
                  required
                  value={superintendent}
                  onChange={(e) => setSuperintendent(e.target.value)}
                  className="w-full bg-[#1C1C1C] border border-[#383838] text-[#F5F5F5] p-2.5 rounded-xl text-xs outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-[#F5F5F5] uppercase tracking-wider mb-1">
                Target Store Opening Date
              </label>
              <input
                type="date"
                required
                value={openingDate}
                onChange={(e) => setOpeningDate(e.target.value)}
                className="w-full bg-[#1C1C1C] border border-[#383838] text-[#F5F5F5] p-2.5 rounded-xl text-xs outline-none"
              />
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowCreateModal(false)}
                className="px-4 py-2 rounded-xl bg-[#1C1C1C] border border-[#383838] text-[#B8B8B8] font-bold text-xs"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#C9A227] to-[#D4AF37] text-[#121212] font-black text-xs transition shadow-gold"
              >
                Authorize Buildout
              </button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
}
