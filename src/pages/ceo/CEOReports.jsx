import React from 'react';
import { FileDown, FileText, Download, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { useNotification } from '../../context/NotificationContext';

export default function CEOReports() {
  const { showToast } = useNotification();

  const boardReports = [
    { title: 'Board of Directors Quarterly Performance Deck (Q3 2024)', type: 'Executive Board Pack', size: '14.2 MB', format: 'PDF' },
    { title: 'Audited Financial Statements & Balance Sheet 2023-2024', type: 'External Audit (Deloitte)', size: '8.5 MB', format: 'PDF' },
    { title: 'Mall Valuation & Commercial Asset Appraisal Report', type: 'Appraisal (JLL Global)', size: '18.4 MB', format: 'PDF' },
    { title: 'ESG Sustainability & Net-Zero Carbon Roadmap 2025', type: 'Sustainability Council', size: '6.2 MB', format: 'PDF' },
    { title: 'Commercial Tenant Lease Expirations & Re-leasing Plan', type: 'Asset Management', size: '3.8 MB', format: 'Excel (.xlsx)' }
  ];

  const handleDownload = (title) => {
    showToast(`Exporting confidential file: "${title}"...`, 'success');
  };

  return (
    <div className="bg-white dark:bg-slate-800/90 rounded-3xl border border-slate-200 dark:border-slate-700/80 p-6 sm:p-8 space-y-8 shadow-sm">
      <div className="pb-6 border-b border-slate-100 dark:border-slate-700">
        <h1 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2">
          <FileDown size={22} className="text-indigo-600" />
          <span>Board Governance & Investor Relations Packets</span>
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
          Confidential director decks, third-party audited statements, and valuation appraisals.
        </p>
      </div>

      <div className="space-y-4">
        {boardReports.map((rep, idx) => (
          <div
            key={idx}
            className="p-5 rounded-3xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-indigo-100 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 flex items-center justify-center shrink-0">
                <FileText size={22} />
              </div>
              <div className="space-y-1">
                <h4 className="font-extrabold text-sm text-slate-900 dark:text-white">{rep.title}</h4>
                <div className="flex items-center gap-3 text-xs text-slate-400">
                  <span className="text-indigo-600 dark:text-indigo-400 font-semibold">{rep.type}</span>
                  <span>•</span>
                  <span>{rep.format}</span>
                  <span>•</span>
                  <span>{rep.size}</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => handleDownload(rep.title)}
              className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs transition flex items-center gap-2 shadow-sm self-start sm:self-center"
            >
              <Download size={14} />
              <span>Download Packet</span>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
