import React from 'react';
import { FileDown, FileText, Calendar, Download, CheckCircle2 } from 'lucide-react';
import { useNotification } from '../../context/NotificationContext';

export default function ManagerReports() {
  const { showToast } = useNotification();

  const reports = [
    { title: 'Monthly Tenant Gross Sales Ledger', type: 'Financial & Revenue', format: 'PDF & CSV', size: '2.4 MB', date: 'September 2024' },
    { title: 'Mall Cash vs UPI vs Card Reconciliation', type: 'POS Audit', format: 'Excel (.xlsx)', size: '1.8 MB', date: 'Daily Closeout' },
    { title: 'Staff Biometric Attendance & Overtime Timesheet', type: 'Human Resources', format: 'PDF', size: '3.1 MB', date: 'Pay Period 18' },
    { title: 'Mall Footfall & Peak Occupancy Analysis', type: 'Operations & Facilities', format: 'CSV', size: '850 KB', date: 'August 2024' },
    { title: 'Tenant Lease Rental & Concession Settlements', type: 'Accounts Receivable', format: 'PDF', size: '4.2 MB', date: 'Q3 2024' }
  ];

  const handleDownload = (repTitle) => {
    showToast(`Downloading "${repTitle}"...`, 'success');
  };

  return (
    <div className="bg-white dark:bg-slate-800/90 rounded-3xl border border-slate-200 dark:border-slate-700/80 p-6 sm:p-8 space-y-8 shadow-sm">
      <div className="pb-6 border-b border-slate-100 dark:border-slate-700">
        <h1 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2">
          <FileDown size={22} className="text-purple-600" />
          <span>Operational & Executive Management Reports</span>
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
          Generate, preview, and download compliance audits and revenue settlement packets.
        </p>
      </div>

      <div className="space-y-4">
        {reports.map((rep, idx) => (
          <div
            key={idx}
            className="p-5 rounded-3xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-purple-100 dark:bg-purple-950 text-purple-600 dark:text-purple-400 flex items-center justify-center shrink-0">
                <FileText size={22} />
              </div>
              <div className="space-y-1">
                <h4 className="font-extrabold text-sm text-slate-900 dark:text-white">{rep.title}</h4>
                <div className="flex items-center gap-3 text-xs text-slate-400">
                  <span>Type: {rep.type}</span>
                  <span>•</span>
                  <span>Format: {rep.format}</span>
                  <span>•</span>
                  <span>{rep.size}</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => handleDownload(rep.title)}
              className="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs transition flex items-center gap-2 shadow-sm self-start sm:self-center"
            >
              <Download size={14} />
              <span>Export Report</span>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
