import React from 'react';
import { Calendar, Clock, Check, X, CheckCircle2, AlertCircle, User } from 'lucide-react';
import { useMallOperations } from '../../context/MallOperationsContext';
import { useNotification } from '../../context/NotificationContext';

export default function ManagerShifts() {
  const { leaves, approveLeave, rejectLeave } = useMallOperations();
  const { showToast } = useNotification();

  const handleApprove = (leaveId, empName) => {
    approveLeave(leaveId);
    showToast(`Approved leave request for ${empName}!`, 'success', 'Leave Approved');
  };

  const handleReject = (leaveId, empName) => {
    rejectLeave(leaveId);
    showToast(`Rejected leave request for ${empName}.`, 'info', 'Leave Rejected');
  };

  const pendingLeaves = leaves.filter(l => l.status === 'Pending');
  const pastLeaves = leaves.filter(l => l.status !== 'Pending');

  return (
    <div className="bg-white dark:bg-slate-800/90 rounded-3xl border border-slate-200 dark:border-slate-700/80 p-6 sm:p-8 space-y-8 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100 dark:border-slate-700">
        <div>
          <h1 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2">
            <Calendar size={22} className="text-purple-600" />
            <span>Shift Planning & Leave Authorization</span>
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Approve employee vacation, emergency leaves, and balance counter shift staffing.
          </p>
        </div>

        <span className="bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 font-bold text-xs px-3.5 py-1.5 rounded-full border border-amber-200 dark:border-amber-800 self-start sm:self-center">
          {pendingLeaves.length} Pending Approval Requests
        </span>
      </div>

      {/* Pending Approval Cards */}
      <div className="space-y-4">
        <h3 className="font-extrabold text-sm text-slate-900 dark:text-white flex items-center gap-2">
          <AlertCircle size={16} className="text-amber-500" />
          <span>Pending Staff Leave Applications ({pendingLeaves.length})</span>
        </h3>

        {pendingLeaves.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {pendingLeaves.map((lv) => (
              <div
                key={lv.id}
                className="p-5 rounded-3xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 space-y-3 flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-1.5">
                      <User size={14} className="text-purple-600" />
                      <span>{lv.employeeName}</span>
                    </span>
                    <span className="text-[10px] font-bold text-slate-400 font-mono">{lv.id}</span>
                  </div>

                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-md bg-purple-100 dark:bg-purple-950 text-purple-700 dark:text-purple-300">
                        {lv.leaveType}
                      </span>
                      <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
                        {lv.numberOfDays} Days ({lv.fromDate} to {lv.toDate})
                      </span>
                    </div>

                    <p className="text-xs text-slate-500 pt-1 leading-relaxed">
                      Reason: "{lv.reason}"
                    </p>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-200/60 dark:border-slate-800 flex items-center justify-end gap-2">
                  <button
                    onClick={() => handleReject(lv.id, lv.employeeName)}
                    className="px-3.5 py-1.5 rounded-xl bg-rose-50 dark:bg-rose-950/60 hover:bg-rose-600 hover:text-white text-rose-600 dark:text-rose-300 font-bold text-xs transition flex items-center gap-1"
                  >
                    <X size={13} />
                    <span>Reject</span>
                  </button>
                  <button
                    onClick={() => handleApprove(lv.id, lv.employeeName)}
                    className="px-4 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs transition flex items-center gap-1 shadow-sm"
                  >
                    <Check size={14} />
                    <span>Approve Leave</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="p-8 text-center rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-400 text-xs">
            No pending leave applications. All shift rosters are filled.
          </div>
        )}
      </div>

      {/* Processed Leaves History */}
      <div className="space-y-4 pt-4 border-t border-slate-100 dark:border-slate-700">
        <h3 className="font-extrabold text-sm text-slate-900 dark:text-white">
          Decided Leave Records
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-100 dark:border-slate-700 text-slate-400 uppercase text-[10px] tracking-wider">
                <th className="py-3 font-bold">Staff Name</th>
                <th className="py-3 font-bold">Leave Type</th>
                <th className="py-3 font-bold">Period</th>
                <th className="py-3 font-bold">Days</th>
                <th className="py-3 font-bold">Reason</th>
                <th className="py-3 font-bold text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-700/60">
              {pastLeaves.map((pl) => (
                <tr key={pl.id} className="hover:bg-slate-50 dark:hover:bg-slate-700/40 transition">
                  <td className="py-4 font-bold text-slate-900 dark:text-white">{pl.employeeName}</td>
                  <td className="py-4 font-medium text-slate-700 dark:text-slate-300">{pl.leaveType}</td>
                  <td className="py-4 text-slate-500">{pl.fromDate} to {pl.toDate}</td>
                  <td className="py-4 font-bold text-slate-800 dark:text-slate-200">{pl.numberOfDays}</td>
                  <td className="py-4 text-slate-500 max-w-xs truncate">{pl.reason}</td>
                  <td className="py-4 text-right">
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase ${
                        pl.status === 'Approved'
                          ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                          : 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'
                      }`}
                    >
                      {pl.status}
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
