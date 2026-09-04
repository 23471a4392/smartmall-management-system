import React, { useState } from 'react';
import { ScrollText, Search, ShieldCheck, Clock, User, Filter } from 'lucide-react';
import { useStoreData } from '../../context/StoreDataContext';
import { formatDateTime } from '../../utils/formatters';

export default function AdminAuditLogs() {
  const { auditLogs } = useStoreData();
  const [searchQuery, setSearchQuery] = useState('');
  const [levelFilter, setLevelFilter] = useState('all');

  const filtered = auditLogs.filter((log) => {
    const matchesSearch =
      log.action.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.user.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.details.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesLevel = levelFilter === 'all' || (log.level || 'info') === levelFilter;
    return matchesSearch && matchesLevel;
  });

  return (
    <div className="bg-white dark:bg-slate-800/90 rounded-3xl border border-slate-200 dark:border-slate-700/80 p-6 sm:p-8 space-y-6 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100 dark:border-slate-700">
        <div>
          <h1 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2">
            <ScrollText size={22} className="text-purple-600" />
            <span>System Security & Audit Trail ({auditLogs.length})</span>
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Immutable log of administrative operations, price modifications, and logins.
          </p>
        </div>

        <span className="bg-purple-50 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 font-bold text-xs px-3.5 py-1.5 rounded-full border border-purple-200 dark:border-purple-800 self-start sm:self-center">
          {filtered.length} Events Logged
        </span>
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="relative w-full sm:w-80">
          <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search audit trail..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl pl-9 pr-3.5 py-2 text-xs text-slate-900 dark:text-white outline-none focus:border-purple-500"
          />
        </div>

        <div className="flex items-center gap-2">
          {['all', 'info', 'warning', 'security'].map((lvl) => (
            <button
              key={lvl}
              onClick={() => setLevelFilter(lvl)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold capitalize transition ${
                levelFilter === lvl
                  ? 'bg-purple-600 text-white'
                  : 'bg-slate-100 dark:bg-slate-700/60 text-slate-600 dark:text-slate-300'
              }`}
            >
              {lvl}
            </button>
          ))}
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-slate-100 dark:border-slate-700 text-slate-400 uppercase text-[10px] tracking-wider">
              <th className="py-3 font-bold">Timestamp</th>
              <th className="py-3 font-bold">Admin / Operator</th>
              <th className="py-3 font-bold">Action</th>
              <th className="py-3 font-bold">Details</th>
              <th className="py-3 font-bold">IP Address</th>
              <th className="py-3 font-bold text-right">Severity</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-700/60">
            {filtered.map((log) => (
              <tr key={log.id} className="hover:bg-slate-50 dark:hover:bg-slate-700/40 transition">
                <td className="py-3.5 text-slate-400 text-[11px] whitespace-nowrap">
                  {formatDateTime(log.timestamp)}
                </td>
                <td className="py-3.5 font-bold text-slate-900 dark:text-white whitespace-nowrap">
                  {log.user}
                </td>
                <td className="py-3.5 font-bold text-purple-600 dark:text-purple-400 whitespace-nowrap">
                  {log.action}
                </td>
                <td className="py-3.5 text-slate-600 dark:text-slate-300 max-w-sm truncate">
                  {log.details}
                </td>
                <td className="py-3.5 font-mono text-[11px] text-slate-400">
                  {log.ip || '192.168.1.104'}
                </td>
                <td className="py-3.5 text-right">
                  <span
                    className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                      log.level === 'warning'
                        ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                        : log.level === 'security'
                        ? 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'
                        : 'bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300'
                    }`}
                  >
                    {log.level || 'info'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
