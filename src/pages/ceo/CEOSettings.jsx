import React, { useState } from 'react';
import { Settings, ShieldCheck, CheckCircle2, Lock, FileText, Globe } from 'lucide-react';
import { useNotification } from '../../context/NotificationContext';

export default function CEOSettings() {
  const { showToast } = useNotification();

  const [companyName, setCompanyName] = useState('SmartMall Global Retail REIT');
  const [governanceTier, setGovernanceTier] = useState('Tier 1 Public Commercial REIT');
  const [reportingCurrency, setReportingCurrency] = useState('USD ($)');
  const [auditCycle, setAuditCycle] = useState('Quarterly Mandatory');

  const handleSave = (e) => {
    e.preventDefault();
    showToast('Corporate governance and disclosure policies updated!', 'success');
  };

  return (
    <div className="bg-white dark:bg-slate-800/90 rounded-3xl border border-slate-200 dark:border-slate-700/80 p-6 sm:p-8 space-y-8 shadow-sm">
      <div className="pb-6 border-b border-slate-100 dark:border-slate-700">
        <h1 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2">
          <Settings size={22} className="text-indigo-600" />
          <span>Corporate Governance & Executive Policies</span>
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
          Enterprise REIT parameters, legal audit mandates, and fiduciary disclosures.
        </p>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
              Holding Entity Name
            </label>
            <input
              type="text"
              required
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 dark:text-white outline-none focus:border-indigo-500 font-bold"
            />
          </div>

          <div>
            <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
              Governance & Regulatory Tier
            </label>
            <input
              type="text"
              required
              value={governanceTier}
              onChange={(e) => setGovernanceTier(e.target.value)}
              className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 dark:text-white outline-none focus:border-indigo-500"
            />
          </div>

          <div>
            <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
              Primary Financial Reporting Currency
            </label>
            <select
              value={reportingCurrency}
              onChange={(e) => setReportingCurrency(e.target.value)}
              className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2.5 text-xs text-slate-900 dark:text-white outline-none focus:border-indigo-500"
            >
              <option value="USD ($)">United States Dollar (USD $)</option>
              <option value="EUR (€)">Euro (EUR €)</option>
              <option value="GBP (£)">British Pound (GBP £)</option>
              <option value="INR (₹)">Indian Rupee (INR ₹)</option>
            </select>
          </div>

          <div>
            <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
              External Audit Mandate Cycle
            </label>
            <select
              value={auditCycle}
              onChange={(e) => setAuditCycle(e.target.value)}
              className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2.5 text-xs text-slate-900 dark:text-white outline-none focus:border-indigo-500"
            >
              <option value="Quarterly Mandatory">Quarterly Mandatory (Big 4 Auditor)</option>
              <option value="Semi-Annual">Semi-Annual Reviews</option>
              <option value="Annual Standard">Annual Standard</option>
            </select>
          </div>
        </div>

        <button
          type="submit"
          className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-8 rounded-xl transition shadow-md flex items-center gap-2 text-xs"
        >
          <CheckCircle2 size={16} />
          <span>Save Governance Standards</span>
        </button>
      </form>
    </div>
  );
}
