import React from 'react';
import { Clock, CheckCircle2, AlertCircle, Calendar, ShieldCheck, ArrowRight } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useMallOperations } from '../../context/MallOperationsContext';
import { useNotification } from '../../context/NotificationContext';

export default function EmployeeAttendance() {
  const { currentUser } = useAuth();
  const { attendance, checkInEmployee, checkOutEmployee } = useMallOperations();
  const { showToast } = useNotification();

  const todayStr = new Date().toISOString().slice(0, 10);
  const myRecord = attendance.find(a => a.employeeId === (currentUser?.id || 'usr-employee-john') && a.date === todayStr);

  const handleCheckIn = () => {
    checkInEmployee(currentUser?.id || 'usr-employee-john', currentUser?.name || 'John Miller');
    showToast('Check-in timestamp recorded successfully!', 'success', 'Attendance Marked');
  };

  const handleCheckOut = () => {
    checkOutEmployee(currentUser?.id || 'usr-employee-john');
    showToast('Check-out timestamp and working hours calculated!', 'info', 'Shift Completed');
  };

  // Employee's own attendance records
  const myHistory = attendance.filter(a => a.employeeId === (currentUser?.id || 'usr-employee-john'));

  return (
    <div className="bg-white dark:bg-slate-800/90 rounded-3xl border border-slate-200 dark:border-slate-700/80 p-6 sm:p-8 space-y-8 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100 dark:border-slate-700">
        <div>
          <h1 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2">
            <Clock size={22} className="text-blue-600" />
            <span>Shift Attendance & Clocking Terminal</span>
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Log your daily shift check-in, check-out, and track biometric working hours.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {!myRecord || myRecord.status !== 'Present' ? (
            <button
              onClick={handleCheckIn}
              className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-5 py-2.5 rounded-xl text-xs transition shadow-md shadow-emerald-600/30 flex items-center gap-2"
            >
              <CheckCircle2 size={16} />
              <span>Clock In Now</span>
            </button>
          ) : (
            <button
              onClick={handleCheckOut}
              className="bg-amber-600 hover:bg-amber-700 text-white font-bold px-5 py-2.5 rounded-xl text-xs transition shadow-md shadow-amber-600/30 flex items-center gap-2"
            >
              <Clock size={16} />
              <span>Clock Out (Calculate Hours)</span>
            </button>
          )}
        </div>
      </div>

      {/* Today's Punch Summary Card */}
      <div className="p-6 rounded-3xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 space-y-4">
        <h3 className="font-extrabold text-sm text-slate-900 dark:text-white flex items-center gap-2">
          <Calendar size={16} className="text-blue-600" />
          <span>Today's Shift Record ({todayStr})</span>
        </h3>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
          <div className="p-4 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
            <span className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Check-In Time</span>
            <span className="text-sm font-black text-slate-900 dark:text-white">
              {myRecord?.checkIn || 'Not Clocked In'}
            </span>
          </div>

          <div className="p-4 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
            <span className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Check-Out Time</span>
            <span className="text-sm font-black text-slate-900 dark:text-white">
              {myRecord?.checkOut || 'On Shift (Pending)'}
            </span>
          </div>

          <div className="p-4 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
            <span className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Working Hours</span>
            <span className="text-sm font-black text-emerald-600 dark:text-emerald-400">
              {myRecord?.workingHours || '0.0 hrs'}
            </span>
          </div>

          <div className="p-4 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
            <span className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Attendance Status</span>
            <span
              className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase ${
                myRecord?.status === 'Present'
                  ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                  : 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
              }`}
            >
              {myRecord?.status || 'Scheduled'}
            </span>
          </div>
        </div>
      </div>

      {/* Attendance History Table */}
      <div className="space-y-4">
        <h3 className="font-extrabold text-sm text-slate-900 dark:text-white">
          My Biometric Attendance History
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-100 dark:border-slate-700 text-slate-400 uppercase text-[10px] tracking-wider">
                <th className="py-3 font-bold">Date</th>
                <th className="py-3 font-bold">Shift Schedule</th>
                <th className="py-3 font-bold">Check-In</th>
                <th className="py-3 font-bold">Check-Out</th>
                <th className="py-3 font-bold">Working Hours</th>
                <th className="py-3 font-bold text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-700/60">
              {myHistory.map((rec) => (
                <tr key={rec.id} className="hover:bg-slate-50 dark:hover:bg-slate-700/40 transition">
                  <td className="py-4 font-bold text-slate-900 dark:text-white">{rec.date}</td>
                  <td className="py-4 text-slate-600 dark:text-slate-300">{rec.shift}</td>
                  <td className="py-4 text-emerald-600 font-bold">{rec.checkIn || '-'}</td>
                  <td className="py-4 text-amber-600 font-bold">{rec.checkOut || '-'}</td>
                  <td className="py-4 font-semibold text-slate-700 dark:text-slate-300">{rec.workingHours}</td>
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
    </div>
  );
}
