import React, { useState } from 'react';
import { Calendar, Plus, Trash2, CheckCircle2, Clock, AlertCircle } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useMallOperations } from '../../context/MallOperationsContext';
import { useNotification } from '../../context/NotificationContext';
import Modal from '../../components/common/Modal';

export default function EmployeeLeaves() {
  const { currentUser } = useAuth();
  const { leaves, applyLeave, cancelLeave } = useMallOperations();
  const { showToast } = useNotification();

  const [showModal, setShowModal] = useState(false);
  const [leaveType, setLeaveType] = useState('Casual Leave');
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
  const [numberOfDays, setNumberOfDays] = useState(1);
  const [reason, setReason] = useState('');

  const myLeaves = leaves.filter(l => l.employeeId === (currentUser?.id || 'usr-employee-john'));

  const handleApply = (e) => {
    e.preventDefault();
    if (!fromDate || !toDate || !reason.trim()) return;

    applyLeave({
      employeeId: currentUser?.id || 'usr-employee-john',
      employeeName: currentUser?.name || 'John Miller',
      leaveType,
      fromDate,
      toDate,
      numberOfDays,
      reason: reason.trim()
    });

    showToast(`Leave application submitted to Store & Mall Manager!`, 'success', 'Leave Requested');
    setShowModal(false);
    setReason('');
  };

  const handleCancel = (id) => {
    cancelLeave(id);
    showToast('Pending leave request withdrawn.', 'info');
  };

  return (
    <div className="bg-white dark:bg-slate-800/90 rounded-3xl border border-slate-200 dark:border-slate-700/80 p-6 sm:p-8 space-y-8 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100 dark:border-slate-700">
        <div>
          <h1 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2">
            <Calendar size={22} className="text-blue-600" />
            <span>Leave Management & Time-Off Requests</span>
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Apply for annual time-off, monitor manager approval status, and view quota balances.
          </p>
        </div>

        <button
          onClick={() => setShowModal(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs px-4 py-2.5 rounded-xl transition flex items-center gap-2 shadow-md self-start sm:self-center"
        >
          <Plus size={15} />
          <span>Apply For Leave</span>
        </button>
      </div>

      {/* Leave Balance Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="p-4 rounded-2xl bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-800 space-y-1">
          <span className="text-[10px] font-bold uppercase text-blue-800 dark:text-blue-300">Casual Leave</span>
          <div className="text-2xl font-black text-blue-600 dark:text-blue-400">8 Days Left</div>
          <span className="text-[10px] text-slate-400">Of 12 annual days</span>
        </div>

        <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 space-y-1">
          <span className="text-[10px] font-bold uppercase text-emerald-800 dark:text-emerald-300">Sick Leave</span>
          <div className="text-2xl font-black text-emerald-600 dark:text-emerald-400">6 Days Left</div>
          <span className="text-[10px] text-slate-400">Medical cert required &gt;2d</span>
        </div>

        <div className="p-4 rounded-2xl bg-purple-50 dark:bg-purple-950/40 border border-purple-200 dark:border-purple-800 space-y-1">
          <span className="text-[10px] font-bold uppercase text-purple-800 dark:text-purple-300">Earned Leave</span>
          <div className="text-2xl font-black text-purple-600 dark:text-purple-400">14 Days Left</div>
          <span className="text-[10px] text-slate-400">Carried forward eligible</span>
        </div>

        <div className="p-4 rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 space-y-1">
          <span className="text-[10px] font-bold uppercase text-rose-800 dark:text-rose-300">Emergency Leave</span>
          <div className="text-2xl font-black text-rose-600 dark:text-rose-400">4 Days Left</div>
          <span className="text-[10px] text-slate-400">Urgent family matters</span>
        </div>
      </div>

      {/* Leaves History Table */}
      <div className="space-y-4">
        <h3 className="font-extrabold text-sm text-slate-900 dark:text-white">
          My Leave History & Status ({myLeaves.length})
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-100 dark:border-slate-700 text-slate-400 uppercase text-[10px] tracking-wider">
                <th className="py-3 font-bold">Leave ID</th>
                <th className="py-3 font-bold">Leave Type</th>
                <th className="py-3 font-bold">Duration</th>
                <th className="py-3 font-bold">Days</th>
                <th className="py-3 font-bold">Reason</th>
                <th className="py-3 font-bold">Status</th>
                <th className="py-3 font-bold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-700/60">
              {myLeaves.map((lv) => (
                <tr key={lv.id} className="hover:bg-slate-50 dark:hover:bg-slate-700/40 transition">
                  <td className="py-4 font-mono font-bold text-blue-600 dark:text-blue-400">{lv.id}</td>
                  <td className="py-4 font-bold text-slate-900 dark:text-white">{lv.leaveType}</td>
                  <td className="py-4 text-slate-600 dark:text-slate-300">{lv.fromDate} to {lv.toDate}</td>
                  <td className="py-4 font-bold text-slate-900 dark:text-white">{lv.numberOfDays} Days</td>
                  <td className="py-4 text-slate-500 max-w-xs truncate">{lv.reason}</td>
                  <td className="py-4">
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase ${
                        lv.status === 'Approved'
                          ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                          : lv.status === 'Rejected'
                          ? 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'
                          : 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                      }`}
                    >
                      {lv.status}
                    </span>
                  </td>
                  <td className="py-4 text-right">
                    {lv.status === 'Pending' && (
                      <button
                        onClick={() => handleCancel(lv.id)}
                        className="text-xs font-bold text-rose-600 hover:underline flex items-center gap-1 justify-end ml-auto"
                      >
                        <Trash2 size={13} />
                        <span>Cancel Request</span>
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Apply Leave Modal */}
      {showModal && (
        <Modal
          isOpen={showModal}
          onClose={() => setShowModal(false)}
          title="Submit Leave Application"
          maxWidth="max-w-md"
        >
          <form onSubmit={handleApply} className="space-y-4">
            <div>
              <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
                Leave Category
              </label>
              <select
                value={leaveType}
                onChange={(e) => setLeaveType(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-white outline-none focus:border-blue-500 cursor-pointer"
              >
                <option value="Casual Leave">Casual Leave</option>
                <option value="Sick Leave">Sick Leave</option>
                <option value="Earned Leave">Earned Leave</option>
                <option value="Emergency Leave">Emergency Leave</option>
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
                  From Date
                </label>
                <input
                  type="date"
                  required
                  value={fromDate}
                  onChange={(e) => setFromDate(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-white outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
                  To Date
                </label>
                <input
                  type="date"
                  required
                  value={toDate}
                  onChange={(e) => setToDate(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-white outline-none focus:border-blue-500"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
                Number of Days
              </label>
              <input
                type="number"
                min="1"
                max="30"
                required
                value={numberOfDays}
                onChange={(e) => setNumberOfDays(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-white outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
                Reason for Leave
              </label>
              <textarea
                rows={3}
                required
                placeholder="Brief explanation for the manager..."
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-white outline-none focus:border-blue-500 resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl transition shadow-md flex items-center justify-center gap-2 text-xs"
            >
              <CheckCircle2 size={16} />
              <span>Submit Application to Manager</span>
            </button>
          </form>
        </Modal>
      )}
    </div>
  );
}
