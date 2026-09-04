import React, { useState } from 'react';
import { Sparkles, CheckCircle2, Play, AlertCircle, Plus, Clock, Search, MapPin } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useMallOperations } from '../../context/MallOperationsContext';
import { useNotification } from '../../context/NotificationContext';
import MetricCard from '../../components/charts/MetricCard';
import Modal from '../../components/common/Modal';

export default function HousekeepingStaffDashboard() {
  const { currentUser } = useAuth();
  const { housekeepingTasks, startHousekeepingTask, completeHousekeepingTask, reportHousekeepingIssue } = useMallOperations();
  const { showToast } = useNotification();

  const [showIssueModal, setShowIssueModal] = useState(false);
  const [reportArea, setReportArea] = useState('Ground Floor Grand Atrium');
  const [reportTask, setReportTask] = useState('');
  const [reportPriority, setReportPriority] = useState('Medium');

  const completedCount = housekeepingTasks.filter(t => t.status === 'Completed').length;
  const inProgressCount = housekeepingTasks.filter(t => t.status === 'In Progress').length;
  const pendingCount = housekeepingTasks.filter(t => t.status === 'Pending').length;

  const handleStart = (taskId) => {
    startHousekeepingTask(taskId);
    showToast(`Task #${taskId} started! Timer running.`, 'info');
  };

  const handleComplete = (taskId) => {
    completeHousekeepingTask(taskId);
    showToast(`Task #${taskId} marked Completed and sanitization verified!`, 'success');
  };

  const handleReportSubmit = (e) => {
    e.preventDefault();
    if (!reportTask.trim()) return;

    reportHousekeepingIssue(reportArea, reportTask.trim(), reportPriority);
    showToast(`New sanitization task created for ${reportArea}!`, 'success', 'Task Logged');
    setShowIssueModal(false);
    setReportTask('');
  };

  return (
    <div className="space-y-8">
      {/* Header Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-emerald-950 via-slate-900 to-teal-950 text-white p-6 sm:p-8 border border-emerald-800/40 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-1">
          <span className="bg-emerald-600 text-white text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider">
            Sanitation & Hygiene Operations
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-white">
            Housekeeping Floor Command
          </h1>
          <p className="text-xs text-slate-300">
            Station: <b>Atrium & Common Areas Terminal</b> • Zone Lead: <b>{currentUser?.name || 'Maria Santos'}</b>
          </p>
        </div>

        <button
          onClick={() => setShowIssueModal(true)}
          className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-4 py-2.5 rounded-xl text-xs transition shadow-md flex items-center gap-2"
        >
          <Plus size={15} />
          <span>Log Hygiene Task</span>
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Sanitization Completed"
          value={`${completedCount} Tasks`}
          change="Cleaned & Inspected Today"
          icon={<CheckCircle2 size={20} />}
          color="emerald"
        />
        <MetricCard
          title="Currently In Progress"
          value={`${inProgressCount} Active`}
          change="Cleaning Crews Deployed"
          icon={<Clock size={20} />}
          color="primary"
        />
        <MetricCard
          title="Pending Schedule"
          value={`${pendingCount} Queued`}
          change="Scheduled Routine Sweeps"
          icon={<Clock size={20} />}
          color="amber"
        />
        <MetricCard
          title="Hygiene Compliance Score"
          value="99.2%"
          change="Mall-Wide Environmental Audit"
          icon={<Sparkles size={20} />}
          color="purple"
        />
      </div>

      {/* Housekeeping Tasks Table */}
      <div className="bg-white dark:bg-slate-800/90 rounded-3xl border border-slate-200 dark:border-slate-700/80 p-6 sm:p-8 space-y-4 shadow-sm">
        <h3 className="font-extrabold text-base text-slate-900 dark:text-white flex items-center gap-2">
          <Sparkles size={18} className="text-emerald-600" />
          <span>Assigned Area Cleaning Checklist</span>
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-100 dark:border-slate-700 text-slate-400 uppercase text-[10px] tracking-wider">
                <th className="py-3 font-bold">Task ID</th>
                <th className="py-3 font-bold">Mall Zone / Area</th>
                <th className="py-3 font-bold">Cleaning Task Description</th>
                <th className="py-3 font-bold">Priority</th>
                <th className="py-3 font-bold">Start Time</th>
                <th className="py-3 font-bold">Status</th>
                <th className="py-3 font-bold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-700/60">
              {housekeepingTasks.map((t) => (
                <tr key={t.id} className="hover:bg-slate-50 dark:hover:bg-slate-700/40 transition">
                  <td className="py-4 font-mono font-bold text-emerald-600 dark:text-emerald-400">{t.id}</td>
                  <td className="py-4 font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                    <MapPin size={13} className="text-slate-400" />
                    <span>{t.area}</span>
                  </td>
                  <td className="py-4 text-slate-600 dark:text-slate-300 font-medium">{t.task}</td>
                  <td className="py-4">
                    <span
                      className={`text-[10px] font-black uppercase px-2 py-0.5 rounded-full ${
                        t.priority === 'High'
                          ? 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'
                          : 'bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-300'
                      }`}
                    >
                      {t.priority}
                    </span>
                  </td>
                  <td className="py-4 text-slate-500">{t.startTime || 'Not Started'}</td>
                  <td className="py-4">
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase ${
                        t.status === 'Completed'
                          ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                          : t.status === 'In Progress'
                          ? 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300'
                          : 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                      }`}
                    >
                      {t.status}
                    </span>
                  </td>
                  <td className="py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      {t.status === 'Pending' && (
                        <button
                          onClick={() => handleStart(t.id)}
                          className="px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs transition flex items-center gap-1"
                        >
                          <Play size={12} />
                          <span>Start Sweep</span>
                        </button>
                      )}
                      {t.status === 'In Progress' && (
                        <button
                          onClick={() => handleComplete(t.id)}
                          className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs transition flex items-center gap-1 shadow-sm"
                        >
                          <CheckCircle2 size={13} />
                          <span>Mark Sanitized</span>
                        </button>
                      )}
                      {t.status === 'Completed' && (
                        <span className="text-emerald-600 font-bold text-xs">Inspected ✓</span>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Log Hygiene Task Modal */}
      {showIssueModal && (
        <Modal
          isOpen={showIssueModal}
          onClose={() => setShowIssueModal(false)}
          title="Assign Sanitation Task"
          maxWidth="max-w-md"
        >
          <form onSubmit={handleReportSubmit} className="space-y-4">
            <div>
              <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
                Mall Area / Zone
              </label>
              <select
                value={reportArea}
                onChange={(e) => setReportArea(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-white outline-none focus:border-emerald-500"
              >
                <option value="Ground Floor Grand Atrium">Ground Floor Grand Atrium</option>
                <option value="Level 3 Food Court Dining Hall">Level 3 Food Court Dining Hall</option>
                <option value="Level 2 Restroom Suite West">Level 2 Restroom Suite West</option>
                <option value="Level 1 Boutique Corridor">Level 1 Boutique Corridor</option>
                <option value="Level -1 Parking Lobbies">Level -1 Parking Lobbies</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
                Hygiene / Cleaning Details
              </label>
              <textarea
                rows={3}
                required
                placeholder="e.g. Spilled beverage near Entrance 2 requiring mop and caution cone..."
                value={reportTask}
                onChange={(e) => setReportTask(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2 text-xs text-slate-900 dark:text-white outline-none focus:border-emerald-500 resize-none"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
                Urgency Priority
              </label>
              <select
                value={reportPriority}
                onChange={(e) => setReportPriority(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-white outline-none focus:border-emerald-500"
              >
                <option value="Low">Low (Scheduled Routine)</option>
                <option value="Medium">Medium (Prompt Sanitization)</option>
                <option value="High">High (Immediate Hazard / Spill)</option>
              </select>
            </div>

            <button
              type="submit"
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 rounded-xl transition shadow-md text-xs mt-2"
            >
              Deploy Housekeeping Task
            </button>
          </form>
        </Modal>
      )}
    </div>
  );
}
