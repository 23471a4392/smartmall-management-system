import React, { useState } from 'react';
import { Clock, Search, CheckCircle2, AlertCircle, Calendar, User, Filter } from 'lucide-react';
import { useMallOperations } from '../../context/MallOperationsContext';

export default function ManagerAttendance() {
  const { attendance } = useMallOperations();
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const filtered = attendance.filter(a => {
    const matchesSearch = a.employeeName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          a.date.includes(searchQuery);
    const matchesStatus = statusFilter === 'all' || a.status.toLowerCase() === statusFilter.toLowerCase();
    return matchesSearch && matchesStatus;
  });

  const presentCount = attendance.filter(a => a.status === 'Present').length;

  return (
    <div className="bg-white dark:bg-slate-800/90 rounded-3xl border border-slate-200 dark:border-slate-700/80 p-6 sm:p-8 space-y-6 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100 dark:border-slate-700">
        <div>
          <h1 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2">
            <Clock size={22} className="text-purple-600" />
            <span>Mall-Wide Staff Attendance & Punch Register</span>
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Real-time biometric attendance across all 15 tenant stores and service kiosks.
          </p>
        </div>

        <div className="bg-purple-50 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 font-bold text-xs px-4 py-2 rounded-2xl border border-purple-200 dark:border-purple-800 flex items-center gap-2 self-start sm:self-center">
          <CheckCircle2 size={16} />
          <span>{presentCount} Employees Active On-Duty</span>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="relative w-full sm:w-80">
          <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search staff by name or date..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl pl-9 pr-3.5 py-2 text-xs text-slate-900 dark:text-white outline-none focus:border-purple-500"
          />
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto">
          {['all', 'Present', 'Completed', 'Scheduled', 'Absent'].map((s) => (
            <button
              key={s}
              onClick={() => setStatusFilter(s)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold capitalize transition ${
                statusFilter === s
                  ? 'bg-purple-600 text-white shadow-sm'
                  : 'bg-slate-100 dark:bg-slate-700/60 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-slate-100 dark:border-slate-700 text-slate-400 uppercase text-[10px] tracking-wider">
              <th className="py-3 font-bold">Employee Name</th>
              <th className="py-3 font-bold">Date</th>
              <th className="py-3 font-bold">Shift Schedule</th>
              <th className="py-3 font-bold">Check-In</th>
              <th className="py-3 font-bold">Check-Out</th>
              <th className="py-3 font-bold">Total Hours</th>
              <th className="py-3 font-bold text-right">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-700/60">
            {filtered.map((rec) => (
              <tr key={rec.id} className="hover:bg-slate-50 dark:hover:bg-slate-700/40 transition">
                <td className="py-4 font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <User size={14} className="text-purple-600" />
                  <span>{rec.employeeName}</span>
                </td>
                <td className="py-4 text-slate-500">{rec.date}</td>
                <td className="py-4 text-slate-600 dark:text-slate-300 font-medium">{rec.shift}</td>
                <td className="py-4 text-emerald-600 font-bold">{rec.checkIn || '-'}</td>
                <td className="py-4 text-amber-600 font-bold">{rec.checkOut || '-'}</td>
                <td className="py-4 font-black text-slate-900 dark:text-white">{rec.workingHours}</td>
                <td className="py-4 text-right">
                  <span
                    className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase ${
                      rec.status === 'Present' || rec.status === 'Completed'
                        ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                        : 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                    }`}
                  >
                    {rec.status}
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
