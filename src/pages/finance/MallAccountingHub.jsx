import React, { useState, useEffect } from 'react';
import {
  DollarSign,
  BookOpen,
  FileText,
  CreditCard,
  Building,
  CheckCircle2,
  TrendingUp,
  Download,
  Filter,
  Search,
  Plus,
  ArrowRight,
  RotateCcw,
  Zap,
  Droplets,
  Calendar
} from 'lucide-react';
import MetricCard from '../../components/charts/MetricCard';
import Modal from '../../components/common/Modal';
import { useNotification } from '../../context/NotificationContext';
import { useTheme } from '../../context/ThemeContext';
import accountingLedgerService, { CHART_OF_ACCOUNTS } from '../../services/accountingLedgerService';

export default function MallAccountingHub() {
  const { showToast } = useNotification();
  const { formatPrice } = useTheme();

  const [activeTab, setActiveTab] = useState('journal'); // 'journal' | 'meters' | 'chart'
  const [entries, setEntries] = useState([]);
  const [meters, setMeters] = useState([]);
  const [summary, setSummary] = useState({});
  const [searchQuery, setSearchQuery] = useState('');

  // Post Journal Entry Modal State
  const [showPostModal, setShowPostModal] = useState(false);
  const [refCode, setRefCode] = useState('');
  const [description, setDescription] = useState('');
  const [debitAcct, setDebitAcct] = useState(CHART_OF_ACCOUNTS[0].code + ' - ' + CHART_OF_ACCOUNTS[0].name);
  const [creditAcct, setCreditAcct] = useState(CHART_OF_ACCOUNTS[9].code + ' - ' + CHART_OF_ACCOUNTS[9].name);
  const [entryAmount, setEntryAmount] = useState(25000);

  useEffect(() => {
    loadLedger();
  }, []);

  const loadLedger = () => {
    setEntries(accountingLedgerService.getJournalEntries());
    setMeters(accountingLedgerService.getUtilityMeters());
    setSummary(accountingLedgerService.getFinancialLedgerSummary());
  };

  const handlePostEntrySubmit = (e) => {
    e.preventDefault();
    if (!description.trim() || entryAmount <= 0) return;

    accountingLedgerService.postJournalEntry({
      reference: refCode || 'MANUAL-JRN',
      description: description.trim(),
      debitAccount: debitAcct,
      creditAccount: creditAcct,
      amount: Number(entryAmount),
      postedBy: 'Senior Accounting Controller'
    });

    loadLedger();
    setShowPostModal(false);
    setDescription('');
    setRefCode('');
    showToast(`Posted journal entry for ${formatPrice(entryAmount)} to general ledger!`, 'success', 'Entry Recorded');
  };

  const handleRunUtilityBatch = () => {
    const result = accountingLedgerService.generateUtilityInvoiceBatch('October 2024');
    loadLedger();
    showToast(
      `Generated utility statements for ${result.totalMetersBilled} tenant submeters (${formatPrice(result.totalAmountBilled)} total). Journal entry auto-posted.`,
      'success',
      'Utility Batch Processed'
    );
  };

  const handleExecutePOSSettlement = () => {
    const res = accountingLedgerService.executeMerchantGatewaySettlement(142500.0);
    loadLedger();
    showToast(
      `Executed batch clearing of ${formatPrice(res.settledAmount)} into operating account (${res.depositAccount})!`,
      'success',
      'Merchant Settlement Cleared'
    );
  };

  const handleExportJournalCSV = () => {
    const headers = 'Entry ID,Date,Reference,Description,Debit Account,Credit Account,Amount,Posted By,Status\n';
    const rows = entries
      .map(
        (e) =>
          `"${e.id}","${e.date}","${e.reference}","${e.description}","${e.debitAccount}","${e.creditAccount}",${e.amount},"${e.postedBy}","${e.status}"`
      )
      .join('\n');

    const blob = new Blob([headers + rows], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `smartmall_general_ledger_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    showToast('Downloaded GAAP General Ledger journal audit entries CSV.', 'success', 'Ledger Exported');
  };

  const filteredEntries = entries.filter(
    (e) =>
      e.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      e.reference.toLowerCase().includes(searchQuery.toLowerCase()) ||
      e.id.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-7 bg-[#171717] text-[#F5F5F5]">
      {/* Top Banner */}
      <div className="rounded-2xl bg-[#242424] border border-[#383838] p-5 sm:p-6 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-xl bg-[#1C1C1C] border border-[#C9A227]/40 text-[#D4AF37]">
              <DollarSign size={20} />
            </span>
            <span className="text-[10px] font-black uppercase tracking-wider text-[#D4AF37] bg-[#1C1C1C] px-2.5 py-0.5 rounded-full border border-[#C9A227]/30">
              Corporate Controller & Financial Ledger
            </span>
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-[#F5F5F5]">
            General Ledger, Utility Submetering & POS Settlement
          </h1>
          <p className="text-xs text-[#888888] max-w-xl">
            Double-entry GAAP compliant accounting ledger, tenant electric & chilled water submeter generation, and daily multi-store merchant till settlement clearing.
          </p>
        </div>

        <div className="flex items-center gap-2.5 flex-wrap">
          <button
            onClick={() => setShowPostModal(true)}
            className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#C9A227] to-[#D4AF37] hover:from-[#B38E1E] hover:to-[#C9A227] text-[#121212] font-black text-xs transition shadow-gold flex items-center gap-1.5"
          >
            <Plus size={14} />
            <span>Post Journal Entry</span>
          </button>

          <button
            onClick={handleRunUtilityBatch}
            className="px-4 py-2.5 rounded-xl bg-[#1C1C1C] hover:bg-[#2B2B2B] text-cyan-400 border border-cyan-800/40 text-xs font-bold transition flex items-center gap-1.5"
          >
            <Zap size={14} />
            <span>Generate Utility Batch</span>
          </button>

          <button
            onClick={handleExecutePOSSettlement}
            className="px-4 py-2.5 rounded-xl bg-[#1C1C1C] hover:bg-[#2B2B2B] text-emerald-400 border border-emerald-800/40 text-xs font-bold transition flex items-center gap-1.5"
          >
            <CreditCard size={14} />
            <span>Settle POS Merchant Till</span>
          </button>

          <button
            onClick={handleExportJournalCSV}
            className="px-4 py-2.5 rounded-xl bg-[#1C1C1C] hover:bg-[#2B2B2B] text-[#D4AF37] border border-[#C9A227]/40 text-xs font-bold transition flex items-center gap-1.5"
          >
            <Download size={14} />
            <span>Export General Ledger</span>
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Operating Cash (Chase)"
          value={formatPrice(summary.cashBalanceOperating || 4820450)}
          change="Available Liquid Reserves"
          icon={<DollarSign size={18} />}
          color="emerald"
        />
        <MetricCard
          title="Accounts Receivable (AR)"
          value={formatPrice(summary.accountsReceivableOutstanding || 142800)}
          change="Tenant Lease Billings"
          icon={<FileText size={18} />}
          color="gold"
        />
        <MetricCard
          title="Security Deposits in Trust"
          value={formatPrice(summary.securityDepositsHeldInTrust || 2480000)}
          change="Restricted Escrow Account"
          icon={<Building size={18} />}
          color="primary"
        />
        <MetricCard
          title="Ledger Balanced"
          value="100% Balanced"
          change={`${summary.totalEntriesCount || 5} Posted Entries`}
          icon={<CheckCircle2 size={18} />}
          color="emerald"
        />
      </div>

      {/* Navigation Tabs */}
      <div className="flex items-center gap-2 bg-[#242424] p-1.5 rounded-2xl border border-[#383838] w-fit">
        {[
          { id: 'journal', label: 'General Ledger Entries' },
          { id: 'meters', label: 'Tenant Utility Submeters' },
          { id: 'chart', label: 'Chart of Accounts (GAAP)' }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition ${
              activeTab === tab.id
                ? 'bg-gradient-to-r from-[#C9A227] to-[#D4AF37] text-[#121212] font-black shadow-gold'
                : 'text-[#888888] hover:text-[#F5F5F5]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab 1: General Ledger */}
      {activeTab === 'journal' && (
        <div className="bg-[#242424] rounded-2xl border border-[#383838] p-5 space-y-4 shadow-sm">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pb-3 border-b border-[#333333]">
            <div className="relative w-full sm:w-80">
              <Search size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#888888]" />
              <input
                type="text"
                placeholder="Search ledger entries by description or reference..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-[#1C1C1C] border border-[#383838] rounded-xl pl-9 pr-3.5 py-2 text-xs text-[#F5F5F5] outline-none focus:border-[#C9A227]"
              />
            </div>
            <span className="text-xs text-[#888888]">Double-entry balancing: Debits = Credits verified</span>
          </div>

          <div className="space-y-3">
            {filteredEntries.map((entry) => (
              <div
                key={entry.id}
                className="p-4 rounded-2xl bg-[#1C1C1C] border border-[#333333] hover:border-[#C9A227]/40 space-y-2.5 transition text-xs shadow-sm"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-[#2B2B2B]">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-[#F5F5F5]">{entry.reference}</span>
                    <span className="text-[10px] text-[#D4AF37] bg-[#242424] px-2 py-0.2 rounded border border-[#C9A227]/30">
                      {entry.id}
                    </span>
                    <span className="text-[9px] font-black bg-emerald-950/80 text-emerald-400 border border-emerald-800/40 px-2 py-0.2 rounded-full uppercase">
                      {entry.status}
                    </span>
                  </div>
                  <span className="text-[11px] text-[#888888]">{entry.date} • {entry.postedBy}</span>
                </div>

                <p className="text-[11px] text-[#B8B8B8]">{entry.description}</p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1 text-[11px]">
                  <div>
                    <span className="text-[#666666] block text-[10px]">Debit Account:</span>
                    <span className="font-bold text-cyan-400">{entry.debitAccount}</span>
                  </div>
                  <div>
                    <span className="text-[#666666] block text-[10px]">Credit Account:</span>
                    <span className="font-bold text-amber-400">{entry.creditAccount}</span>
                  </div>
                  <div className="sm:text-right">
                    <span className="text-[#666666] block text-[10px]">Balanced Amount:</span>
                    <span className="font-black text-sm text-[#D4AF37]">{formatPrice(entry.amount)}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 2: Tenant Utility Submeters */}
      {activeTab === 'meters' && (
        <div className="bg-[#242424] rounded-2xl border border-[#383838] p-5 space-y-4 shadow-sm">
          <div className="flex items-center justify-between pb-3 border-b border-[#333333]">
            <div>
              <h3 className="font-extrabold text-sm text-[#F5F5F5] flex items-center gap-2">
                <Zap size={16} className="text-[#D4AF37]" />
                <span>Submetered Tenant Utility Rebillings</span>
              </h3>
              <p className="text-[11px] text-[#888888]">Automated IoT digital sub-meter pulse readings per tenant lease space</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {meters.map((m) => (
              <div
                key={m.meterId}
                className="p-4 rounded-2xl bg-[#1C1C1C] border border-[#333333] hover:border-[#C9A227]/40 space-y-3 transition flex flex-col justify-between"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-black text-[#D4AF37] bg-[#242424] px-2 py-0.2 rounded border border-[#C9A227]/30">
                      {m.meterId}
                    </span>
                    <span className="text-[9px] font-black bg-emerald-950/80 text-emerald-400 border border-emerald-800/40 px-2 py-0.5 rounded-full">
                      {m.status}
                    </span>
                  </div>

                  <h4 className="font-bold text-xs text-[#F5F5F5]">{m.tenantName} ({m.unitNumber})</h4>
                  <p className="text-[11px] text-[#888888]">{m.utilityType}</p>

                  <div className="grid grid-cols-3 gap-2 text-[11px] pt-1 border-t border-[#2B2B2B]">
                    <div>
                      <span className="text-[#666666] block text-[10px]">Previous:</span>
                      <span className="font-bold text-[#F5F5F5]">{m.previousReading.toLocaleString()}</span>
                    </div>
                    <div>
                      <span className="text-[#666666] block text-[10px]">Current:</span>
                      <span className="font-bold text-[#F5F5F5]">{m.currentReading.toLocaleString()}</span>
                    </div>
                    <div>
                      <span className="text-[#666666] block text-[10px]">Consumption:</span>
                      <span className="font-bold text-cyan-400">{m.consumptionKwh.toLocaleString()}</span>
                    </div>
                  </div>
                </div>

                <div className="pt-2 border-t border-[#2B2B2B] flex items-center justify-between text-xs">
                  <span className="text-[#888888] text-[11px]">Period: {m.billingPeriod}</span>
                  <span className="font-black text-sm text-[#D4AF37]">{formatPrice(m.billedAmount)}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 3: Chart of Accounts */}
      {activeTab === 'chart' && (
        <div className="bg-[#242424] rounded-2xl border border-[#383838] p-5 space-y-4 shadow-sm">
          <div className="pb-3 border-b border-[#333333]">
            <h3 className="font-extrabold text-sm text-[#F5F5F5]">Standard Commercial Real Estate Chart of Accounts</h3>
            <p className="text-[11px] text-[#888888]">GAAP / IFRS compliant account hierarchies for shopping mall asset management</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
            {CHART_OF_ACCOUNTS.map((acct) => (
              <div key={acct.code} className="p-3 rounded-xl bg-[#1C1C1C] border border-[#333333] flex items-center justify-between">
                <div>
                  <span className="font-black text-[#D4AF37] mr-2">{acct.code}</span>
                  <span className="font-bold text-[#F5F5F5]">{acct.name}</span>
                </div>
                <div className="text-right">
                  <span className="text-[10px] text-[#888888] uppercase block">{acct.type}</span>
                  <span className="text-[10px] font-semibold text-emerald-400">{acct.normalBalance}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Post Journal Entry Modal */}
      {showPostModal && (
        <Modal
          isOpen={showPostModal}
          onClose={() => setShowPostModal(false)}
          title="Post Double-Entry General Ledger Journal"
          size="md"
        >
          <form onSubmit={handlePostEntrySubmit} className="space-y-4 text-xs">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-bold text-[#F5F5F5] uppercase tracking-wider mb-1">
                  Reference Code / Wire #
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. WIRE-OCT-4819"
                  value={refCode}
                  onChange={(e) => setRefCode(e.target.value)}
                  className="w-full bg-[#1C1C1C] border border-[#383838] text-[#F5F5F5] p-2.5 rounded-xl text-xs outline-none focus:border-[#C9A227]"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-[#F5F5F5] uppercase tracking-wider mb-1">
                  Balanced Amount ($)
                </label>
                <input
                  type="number"
                  required
                  value={entryAmount}
                  onChange={(e) => setEntryAmount(e.target.value)}
                  className="w-full bg-[#1C1C1C] border border-[#383838] text-[#F5F5F5] p-2.5 rounded-xl text-xs outline-none focus:border-[#C9A227]"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-[#F5F5F5] uppercase tracking-wider mb-1">
                Transaction Memo / Description
              </label>
              <textarea
                rows={2}
                required
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Explain the commercial accounting rationale..."
                className="w-full bg-[#1C1C1C] border border-[#383838] text-[#F5F5F5] p-2.5 rounded-xl text-xs outline-none focus:border-[#C9A227]"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-bold text-[#F5F5F5] uppercase tracking-wider mb-1">
                  Debit Account (Receives Value)
                </label>
                <select
                  value={debitAcct}
                  onChange={(e) => setDebitAcct(e.target.value)}
                  className="w-full bg-[#1C1C1C] border border-[#383838] text-[#F5F5F5] p-2.5 rounded-xl text-xs outline-none"
                >
                  {CHART_OF_ACCOUNTS.map((a) => (
                    <option key={a.code} value={`${a.code} - ${a.name}`}>
                      {a.code} - {a.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-[#F5F5F5] uppercase tracking-wider mb-1">
                  Credit Account (Provides Value)
                </label>
                <select
                  value={creditAcct}
                  onChange={(e) => setCreditAcct(e.target.value)}
                  className="w-full bg-[#1C1C1C] border border-[#383838] text-[#F5F5F5] p-2.5 rounded-xl text-xs outline-none"
                >
                  {CHART_OF_ACCOUNTS.map((a) => (
                    <option key={a.code} value={`${a.code} - ${a.name}`}>
                      {a.code} - {a.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowPostModal(false)}
                className="px-4 py-2 rounded-xl bg-[#1C1C1C] border border-[#383838] text-[#B8B8B8] font-bold text-xs"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#C9A227] to-[#D4AF37] text-[#121212] font-black text-xs transition shadow-gold"
              >
                Post to General Ledger
              </button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
}
