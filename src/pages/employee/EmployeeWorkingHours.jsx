import React from 'react';
import { Coffee, Clock, Calendar, CheckCircle2, AlertCircle } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useMallOperations } from '../../context/MallOperationsContext';

export default function EmployeeWorkingHours() {
  const { currentUser } = useAuth();
  const { attendance } = useMallOperations();

  const workingHoursLog = [
    {
      date: '2024-09-02',
      shift: 'Morning Shift (09:00 - 17:00)',
      checkIn: '08:55 AM',
      checkOut: '05:30 PM',
      breakTime: '45 Mins',
      totalHours: '8.0 Hours',
      overtime: '30 Mins (Approved)'
    },
    {
      date: '2024-09-01',
      shift: 'Morning Shift (09:00 - 17:00)',
      checkIn: '08:50 AM',
      checkOut: '05:15 PM',
      breakTime: '45 Mins',
      totalHours: '8.0 Hours',
      overtime: '15 Mins (Approved)'
    },
    {
      date: '2024-08-31',
      shift: 'Morning Shift (09:00 - 17:00)',
      checkIn: '08:58 AM',
      checkOut: '05:00 PM',
      breakTime: '45 Mins',
      totalHours: '8.0 Hours',
      overtime: 'None'
    },
    {
      date: '2024-08-30',
      shift: 'Morning Shift (09:00 - 17:00)',
      checkIn: '08:45 AM',
      checkOut: '06:00 PM',
      breakTime: '45 Mins',
      totalHours: '8.0 Hours',
      overtime: '60 Mins (Overtime 1.5x)'
    }
  ];

  return (
    <div className="bg-white dark:bg-slate-800/90 rounded-3xl border border-slate-200 dark:border-slate-700/80 p-6 sm:p-8 space-y-8 shadow-sm">
      <div className="pb-6 border-b border-slate-100 dark:border-slate-700">
        <h1 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2">
          <Coffee size={22} className="text-blue-600" />
          <span>Working Hours, Shift Durations & Overtime Log</span>
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
          Detailed breakdown of scheduled shift hours, meal breaks, and authorized overtime.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 space-y-1">
          <span className="text-[10px] uppercase font-bold text-slate-400">Standard Weekly Shift</span>
          <div className="text-2xl font-black text-slate-900 dark:text-white">40.0 Hours</div>
          <span className="text-[11px] text-slate-500">5 Days • 8 Hours per shift</span>
        </div>

        <div className="p-5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 space-y-1">
          <span className="text-[10px] uppercase font-bold text-emerald-800 dark:text-emerald-300">Overtime Accumulated</span>
          <div className="text-2xl font-black text-emerald-600 dark:text-emerald-400">2.5 Hours</div>
          <span className="text-[11px] text-emerald-700 dark:text-emerald-400">Bonus rate applicable</span>
        </div>

        <div className="p-5 rounded-2xl bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-800 space-y-1">
          <span className="text-[10px] uppercase font-bold text-blue-800 dark:text-blue-300">Mandatory Rest Breaks</span>
          <div className="text-2xl font-black text-blue-600 dark:text-blue-400">60 Mins / Day</div>
          <span className="text-[11px] text-blue-700 dark:text-blue-400">45m Lunch + 15m Tea Break</span>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="font-extrabold text-sm text-slate-900 dark:text-white">
          Weekly Working Hours Ledger
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-100 dark:border-slate-700 text-slate-400 uppercase text-[10px] tracking-wider">
                <th className="py-3 font-bold">Date</th>
                <th className="py-3 font-bold">Assigned Shift</th>
                <th className="py-3 font-bold">Check-In</th>
                <th className="py-3 font-bold">Check-Out</th>
                <th className="py-3 font-bold">Break Time</th>
                <th className="py-3 font-bold">Regular Hours</th>
                <th className="py-3 font-bold text-right">Overtime</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-700/60">
              {workingHoursLog.map((log, idx) => (
                <tr key={idx} className="hover:bg-slate-50 dark:hover:bg-slate-700/40 transition">
                  <td className="py-4 font-bold text-slate-900 dark:text-white">{log.date}</td>
                  <td className="py-4 text-slate-600 dark:text-slate-300">{log.shift}</td>
                  <td className="py-4 text-emerald-600 font-bold">{log.checkIn}</td>
                  <td className="py-4 text-amber-600 font-bold">{log.checkOut}</td>
                  <td className="py-4 text-slate-500">{log.breakTime}</td>
                  <td className="py-4 font-bold text-slate-900 dark:text-white">{log.totalHours}</td>
                  <td className="py-4 text-right font-black text-purple-600 dark:text-purple-400">
                    {log.overtime}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
