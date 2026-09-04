import React, { useState, useEffect } from 'react';
import {
  FileText,
  DollarSign,
  TrendingUp,
  Percent,
  Calendar,
  Building,
  CheckCircle2,
  AlertCircle,
  Download,
  Filter,
  Search,
  Sliders,
  ShieldCheck,
  RotateCcw,
  ArrowRight,
  Send,
  Eye
} from 'lucide-react';
import MetricCard from '../../components/charts/MetricCard';
import Modal from '../../components/common/Modal';
import { useNotification } from '../../context/NotificationContext';
import { useTheme } from '../../context/ThemeContext';
import leasingContractService, { LEASE_STATUSES } from '../../services/leasingContractService';

export default function TenantLeasingHub() {
  const { showToast } = useNotification();
  const { formatPrice } = useTheme();

  const [leases, setLeases] = useState([]);
  const [portfolioMetrics, setPortfolioMetrics] = useState({});
  const [activeCategoryFilter, setActiveCategoryFilter] = useState('all');
  const [activeStatusFilter, setActiveStatusFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const [selectedBillingLease, setSelectedBillingLease] = useState(null);
  const [billingDetails, setBillingDetails] = useState(null);

  const [selectedAmendLease, setSelectedAmendLease] = useState(null);
  const [amendBaseRate, setAmendBaseRate] = useState(45);
  const [amendExpiration, setAmendExpiration] = useState('2028-12-31');

  const [selectedEscrowLease, setSelectedEscrowLease] = useState(null);
  const [releaseEscrowAmount, setReleaseEscrowAmount] = useState(25000);

  useEffect(() => {
    loadLeases();
  }, []);

  const loadLeases = () => {
    setLeases(leasingContractService.getLeases());
    setPortfolioMetrics(leasingContractService.calculateMallPortfolioRentTotals());
  };

  const handleOpenBillingModal = (lease) => {
    setSelectedBillingLease(lease);
    const bill = leasingContractService.calculateTenantMonthlyBilling(lease.id);
    setBillingDetails(bill);
  };

  const handleApplyAmendment = (e) => {
    e.preventDefault();
    if (!selectedAmendLease) return;

    leasingContractService.draftLeaseAmendment(selectedAmendLease.id, amendBaseRate, amendExpiration);
    loadLeases();
    showToast(
      `Lease amendment drafted for ${selectedAmendLease.tenantName}! Base rate updated to ${formatPrice(amendBaseRate)}/sq.ft.`,
      'success',
      'Lease Amended'
    );
    setSelectedAmendLease(null);
  };

  const handleReleaseEscrow = (e) => {
    e.preventDefault();
    if (!selectedEscrowLease) return;

    leasingContractService.releaseEscrowDeposit(selectedEscrowLease.id, releaseEscrowAmount);
    loadLeases();
    showToast(
      `Released ${formatPrice(releaseEscrowAmount)} fit-out escrow deposit to ${selectedEscrowLease.tenantName}!`,
      'success',
      'Escrow Released'
    );
    setSelectedEscrowLease(null);
  };

  const handleExportRentRoll = () => {
    const headers = 'Lease ID,Tenant Name,Unit,GLA SqFt,Base Rate,Turnover %,Annual Breakpoint,Gross Sales,Status\n';
    const rows = leases
      .map(
        (l) =>
          `"${l.id}","${l.tenantName}","${l.unitNumber}",${l.grossLeasableAreaSqFt},${l.baseRentPerSqFtMonthly},${l.turnoverRentPct}%,${l.annualTurnoverBreakpoint},${l.currentYearGrossSales},"${l.status}"`
      )
      .join('\n');

    const blob = new Blob([headers + rows], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `smartmall_rent_roll_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    showToast('Downloaded official Mall Rent Roll and Lease Schedule CSV.', 'success', 'Rent Roll Exported');
  };

  const filteredLeases = leases.filter((l) => {
    const matchesCategory = activeCategoryFilter === 'all' || l.category.toLowerCase().includes(activeCategoryFilter.toLowerCase());
    const matchesStatus = activeStatusFilter === 'all' || l.status === activeStatusFilter;
    const matchesSearch =
      l.tenantName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      l.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      l.unitNumber.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesCategory && matchesStatus && matchesSearch;
  });

  const getStatusBadge = (status) => {
    switch (status) {
      case LEASE_STATUSES.ACTIVE:
        return 'bg-emerald-950/80 text-emerald-400 border border-emerald-800/40';
      case LEASE_STATUSES.PENDING_RENEWAL:
        return 'bg-amber-950/80 text-amber-400 border border-amber-800/40 animate-pulse';
      case LEASE_STATUSES.UNDER_REVIEW:
        return 'bg-cyan-950/80 text-cyan-400 border border-cyan-800/40';
      default:
        return 'bg-[#242424] text-[#888888] border border-[#333333]';
    }
  };

  return (
    <div className="space-y-7 bg-[#171717] text-[#F5F5F5]">
      {/* Top Banner */}
      <div className="rounded-2xl bg-[#242424] border border-[#383838] p-5 sm:p-6 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-xl bg-[#1C1C1C] border border-[#C9A227]/40 text-[#D4AF37]">
              <Building size={20} />
            </span>
            <span className="text-[10px] font-black uppercase tracking-wider text-[#D4AF37] bg-[#1C1C1C] px-2.5 py-0.5 rounded-full border border-[#C9A227]/30">
              Commercial Asset Management
            </span>
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-[#F5F5F5]">
            Tenant Leasing, CAM Recoveries & Contracts Hub
          </h1>
          <p className="text-xs text-[#888888] max-w-xl">
            Contractual lease roll, natural turnover breakpoint calculations, Common Area Maintenance (CAM) reconciliations, and fit-out escrow accounts.
          </p>
        </div>

        <div className="flex items-center gap-2.5 flex-wrap">
          <button
            onClick={handleExportRentRoll}
            className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#C9A227] to-[#D4AF37] hover:from-[#B38E1E] hover:to-[#C9A227] text-[#121212] font-black text-xs transition shadow-gold flex items-center gap-1.5"
          >
            <Download size={14} />
            <span>Export Mall Rent Roll</span>
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Occupancy Rate"
          value={`${portfolioMetrics.occupancyRatePct || 94.8}%`}
          change={`${portfolioMetrics.totalOccupiedSqFt || 14200} sq.ft. Leased`}
          icon={<Building size={18} />}
          color="emerald"
        />
        <MetricCard
          title="Annual Base Rent"
          value={formatPrice(portfolioMetrics.totalBaseRentAnnual || 7850000)}
          change="Contracted Minimums"
          icon={<DollarSign size={18} />}
          color="gold"
        />
        <MetricCard
          title="Turnover Rent Yield"
          value={formatPrice(portfolioMetrics.totalTurnoverRentAnnual || 840000)}
          change="Gross Sales Overages"
          icon={<TrendingUp size={18} />}
          color="primary"
        />
        <MetricCard
          title="Annual CAM Recovery"
          value={formatPrice(portfolioMetrics.totalCamAnnual || 1640000)}
          change="Pro-Rata Reimbursed"
          icon={<Percent size={18} />}
          color="emerald"
        />
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-[#242424] border border-[#383838] p-4 sm:p-5 rounded-2xl shadow-sm space-y-3">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="relative w-full sm:w-80">
            <Search size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#888888]" />
            <input
              type="text"
              placeholder="Search tenant name, lease ID, or unit..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#1C1C1C] border border-[#383838] rounded-xl pl-9 pr-3.5 py-2 text-xs text-[#F5F5F5] outline-none focus:border-[#C9A227]"
            />
          </div>

          <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0">
            {['all', 'fashion', 'electronics', 'beauty', 'food'].map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategoryFilter(cat)}
                className={`px-3 py-1.5 rounded-xl text-[11px] font-bold uppercase transition ${
                  activeCategoryFilter === cat
                    ? 'bg-[#D4AF37] text-[#121212] font-black'
                    : 'bg-[#1C1C1C] text-[#888888] border border-[#333333]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Leases Table / Cards */}
      <div className="space-y-3.5">
        {filteredLeases.map((lease) => (
          <div
            key={lease.id}
            className="p-5 rounded-2xl bg-[#1C1C1C] border border-[#333333] hover:border-[#C9A227]/40 space-y-4 transition shadow-sm"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#2B2B2B]">
              <div className="space-y-0.5">
                <div className="flex items-center gap-2">
                  <h3 className="font-extrabold text-sm text-[#F5F5F5]">{lease.tenantName}</h3>
                  <span className="text-[10px] font-black text-[#D4AF37] bg-[#242424] px-2 py-0.2 rounded border border-[#C9A227]/30">
                    {lease.id}
                  </span>
                  <span className={`text-[9px] font-black px-2 py-0.5 rounded-full uppercase ${getStatusBadge(lease.status)}`}>
                    {lease.status}
                  </span>
                </div>
                <p className="text-[11px] text-[#888888]">
                  Unit: <b className="text-[#B8B8B8]">{lease.unitNumber}</b> • {lease.floor} • GLA: <b className="text-[#B8B8B8]">{lease.grossLeasableAreaSqFt} sq.ft.</b>
                </p>
              </div>

              <div className="flex items-center gap-2 text-xs">
                <span className="text-[11px] text-[#888888]">Term: {lease.leaseCommencementDate} to <b>{lease.leaseExpirationDate}</b></span>
              </div>
            </div>

            {/* Financial Parameters Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-3 text-xs">
              <div className="p-3 rounded-xl bg-[#242424] border border-[#383838]">
                <span className="text-[10px] text-[#888888] block">Base Rent / sq.ft:</span>
                <span className="font-black text-[#F5F5F5]">{formatPrice(lease.baseRentPerSqFtMonthly)}/mo</span>
                <span className="text-[9px] text-[#666666] block mt-0.5">({formatPrice(lease.baseRentPerSqFtMonthly * lease.grossLeasableAreaSqFt)}/mo)</span>
              </div>

              <div className="p-3 rounded-xl bg-[#242424] border border-[#383838]">
                <span className="text-[10px] text-[#888888] block">CAM Charge / sq.ft:</span>
                <span className="font-black text-[#F5F5F5]">{formatPrice(lease.camRatePerSqFtMonthly)}/mo</span>
                <span className="text-[9px] text-[#666666] block mt-0.5">({formatPrice(lease.camRatePerSqFtMonthly * lease.grossLeasableAreaSqFt)}/mo)</span>
              </div>

              <div className="p-3 rounded-xl bg-[#242424] border border-[#383838]">
                <span className="text-[10px] text-[#888888] block">Turnover Rent %:</span>
                <span className="font-black text-[#D4AF37]">{lease.turnoverRentPct}%</span>
                <span className="text-[9px] text-[#666666] block mt-0.5">Break: {formatPrice(lease.annualTurnoverBreakpoint / 1000000)}M</span>
              </div>

              <div className="p-3 rounded-xl bg-[#242424] border border-[#383838]">
                <span className="text-[10px] text-[#888888] block">Current Gross Sales:</span>
                <span className="font-black text-emerald-400">{formatPrice(lease.currentYearGrossSales)}</span>
                <span className="text-[9px] text-emerald-500 block mt-0.5">Turnover Triggered</span>
              </div>

              <div className="p-3 rounded-xl bg-[#242424] border border-[#383838]">
                <span className="text-[10px] text-[#888888] block">Security Escrow:</span>
                <span className="font-black text-[#F5F5F5]">{formatPrice(lease.securityDepositEscrow)}</span>
                <span className="text-[9px] text-[#666666] block mt-0.5">Held in Trust</span>
              </div>

              <div className="p-3 rounded-xl bg-[#242424] border border-[#383838]">
                <span className="text-[10px] text-[#888888] block">Fit-Out Escrow:</span>
                <span className="font-black text-amber-400">{formatPrice(lease.fitOutDepositHeld)}</span>
                <span className="text-[9px] text-[#666666] block mt-0.5">{lease.fitOutDepositHeld > 0 ? 'Retained' : 'Released'}</span>
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#2B2B2B] text-xs">
              <div className="flex items-center gap-3 text-[11px] text-[#888888]">
                <span>Contact: <b className="text-[#B8B8B8]">{lease.contactPerson}</b></span>
                <span>•</span>
                <span>Compliance Score: <b className="text-emerald-400">{lease.complianceScore}%</b></span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleOpenBillingModal(lease)}
                  className="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-[#C9A227] to-[#D4AF37] hover:from-[#B38E1E] hover:to-[#C9A227] text-[#121212] font-black transition shadow-gold flex items-center gap-1 text-xs"
                >
                  <DollarSign size={13} />
                  <span>Calculate Monthly Bill</span>
                </button>

                <button
                  onClick={() => {
                    setSelectedAmendLease(lease);
                    setAmendBaseRate(lease.baseRentPerSqFtMonthly);
                    setAmendExpiration(lease.leaseExpirationDate);
                  }}
                  className="px-3 py-1.5 rounded-xl bg-[#242424] hover:bg-[#2B2B2B] text-[#B8B8B8] hover:text-[#F5F5F5] border border-[#383838] font-bold transition flex items-center gap-1 text-xs"
                >
                  <Sliders size={13} />
                  <span>Draft Amendment</span>
                </button>

                {lease.fitOutDepositHeld > 0 && (
                  <button
                    onClick={() => {
                      setSelectedEscrowLease(lease);
                      setReleaseEscrowAmount(lease.fitOutDepositHeld);
                    }}
                    className="px-3 py-1.5 rounded-xl bg-amber-950/60 hover:bg-amber-900/60 text-amber-400 border border-amber-800/40 font-bold transition flex items-center gap-1 text-xs"
                  >
                    <ShieldCheck size={13} />
                    <span>Release Escrow</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Monthly Billing Breakdown Modal */}
      {selectedBillingLease && billingDetails && (
        <Modal
          isOpen={!!selectedBillingLease}
          onClose={() => setSelectedBillingLease(null)}
          title={`Monthly Rent & CAM Breakdown — ${selectedBillingLease.tenantName}`}
          size="md"
        >
          <div className="space-y-4 text-xs">
            <div className="p-3.5 rounded-xl bg-[#1C1C1C] border border-[#383838] space-y-1">
              <span className="text-[10px] text-[#D4AF37] font-black uppercase">Lease Reference</span>
              <p className="font-bold text-[#F5F5F5]">{billingDetails.tenantName} ({billingDetails.leaseId})</p>
              <p className="text-[#888888]">Unit: {billingDetails.unitNumber} • Leasable Area: {billingDetails.grossLeasableAreaSqFt} sq.ft.</p>
            </div>

            <div className="space-y-2 border-y border-[#333333] py-3">
              <div className="flex justify-between text-[#888888]">
                <span>Contracted Minimum Base Rent:</span>
                <span className="font-bold text-[#F5F5F5]">{formatPrice(billingDetails.monthlyBaseRent)}</span>
              </div>
              <div className="flex justify-between text-[#888888]">
                <span>Common Area Maintenance (CAM) Pro-Rata:</span>
                <span className="font-bold text-[#F5F5F5]">{formatPrice(billingDetails.monthlyCam)}</span>
              </div>
              <div className="flex justify-between text-[#888888]">
                <span>Marketing & Mall Promotional Fund:</span>
                <span className="font-bold text-[#F5F5F5]">{formatPrice(billingDetails.monthlyMarketing)}</span>
              </div>
              <div className="flex justify-between text-amber-400 font-semibold">
                <span>Estimated Monthly Turnover Rent Overage:</span>
                <span>{formatPrice(billingDetails.estimatedMonthlyTurnoverRent)}</span>
              </div>
              <div className="flex justify-between text-sm font-black text-[#D4AF37] pt-2 border-t border-[#333333]">
                <span>Total Monthly Commercial Statement:</span>
                <span>{formatPrice(billingDetails.totalMonthlyInvoice)}</span>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-[#1C1C1C] border border-[#383838] text-[11px] text-[#888888]">
              Total Annual Turnover Overage estimated this fiscal year: <b className="text-emerald-400">{formatPrice(billingDetails.annualTurnoverOveragePayable)}</b>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setSelectedBillingLease(null)}
                className="px-4 py-2 rounded-xl bg-[#1C1C1C] border border-[#383838] text-[#B8B8B8] font-bold text-xs"
              >
                Close Statement
              </button>
              <button
                onClick={() => {
                  showToast(`Dispatched official rent invoice to ${billingDetails.tenantName}!`, 'success', 'Invoice Dispatched');
                  setSelectedBillingLease(null);
                }}
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#C9A227] to-[#D4AF37] text-[#121212] font-black text-xs transition shadow-gold"
              >
                Issue Official Invoice
              </button>
            </div>
          </div>
        </Modal>
      )}

      {/* Draft Amendment Modal */}
      {selectedAmendLease && (
        <Modal
          isOpen={!!selectedAmendLease}
          onClose={() => setSelectedAmendLease(null)}
          title={`Draft Lease Amendment — ${selectedAmendLease.tenantName}`}
          size="sm"
        >
          <form onSubmit={handleApplyAmendment} className="space-y-4 text-xs">
            <div>
              <label className="block text-[11px] font-bold text-[#F5F5F5] uppercase tracking-wider mb-1">
                New Base Rate ($ / sq.ft / month)
              </label>
              <input
                type="number"
                step="0.5"
                required
                value={amendBaseRate}
                onChange={(e) => setAmendBaseRate(e.target.value)}
                className="w-full bg-[#1C1C1C] border border-[#383838] text-[#F5F5F5] p-2.5 rounded-xl text-xs outline-none focus:border-[#C9A227]"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-[#F5F5F5] uppercase tracking-wider mb-1">
                Extended Lease Expiration Date
              </label>
              <input
                type="date"
                required
                value={amendExpiration}
                onChange={(e) => setAmendExpiration(e.target.value)}
                className="w-full bg-[#1C1C1C] border border-[#383838] text-[#F5F5F5] p-2.5 rounded-xl text-xs outline-none focus:border-[#C9A227]"
              />
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setSelectedAmendLease(null)}
                className="px-4 py-2 rounded-xl bg-[#1C1C1C] border border-[#383838] text-[#B8B8B8] font-bold text-xs"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#C9A227] to-[#D4AF37] text-[#121212] font-black text-xs transition shadow-gold"
              >
                Submit for Legal Review
              </button>
            </div>
          </form>
        </Modal>
      )}

      {/* Escrow Release Modal */}
      {selectedEscrowLease && (
        <Modal
          isOpen={!!selectedEscrowLease}
          onClose={() => setSelectedEscrowLease(null)}
          title={`Release Fit-Out Escrow — ${selectedEscrowLease.tenantName}`}
          size="sm"
        >
          <form onSubmit={handleReleaseEscrow} className="space-y-4 text-xs">
            <div className="p-3 rounded-xl bg-[#1C1C1C] border border-[#383838] space-y-1">
              <span className="text-[10px] text-[#888888] block">Current Escrow Deposit Held:</span>
              <span className="text-base font-black text-amber-400">{formatPrice(selectedEscrowLease.fitOutDepositHeld)}</span>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-[#F5F5F5] uppercase tracking-wider mb-1">
                Amount to Release ($)
              </label>
              <input
                type="number"
                max={selectedEscrowLease.fitOutDepositHeld}
                required
                value={releaseEscrowAmount}
                onChange={(e) => setReleaseEscrowAmount(e.target.value)}
                className="w-full bg-[#1C1C1C] border border-[#383838] text-[#F5F5F5] p-2.5 rounded-xl text-xs outline-none focus:border-[#C9A227]"
              />
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setSelectedEscrowLease(null)}
                className="px-4 py-2 rounded-xl bg-[#1C1C1C] border border-[#383838] text-[#B8B8B8] font-bold text-xs"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-500 text-white font-bold text-xs transition"
              >
                Confirm Wire Release
              </button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
}
