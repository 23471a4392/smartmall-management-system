import React, { useState } from 'react';
import { Wrench, CheckCircle2, Play, AlertTriangle, Plus, Clock, Search, MapPin } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useMallOperations } from '../../context/MallOperationsContext';
import { useNotification } from '../../context/NotificationContext';
import MetricCard from '../../components/charts/MetricCard';
import Modal from '../../components/common/Modal';

export default function MaintenanceStaffDashboard() {
  const { currentUser } = useAuth();
  const { maintenanceIssues, acceptMaintenanceIssue, resolveMaintenanceIssue, reportMaintenanceIssue } = useMallOperations();
  const { showToast } = useNotification();

  const [showNewIssueModal, setShowNewIssueModal] = useState(false);
  const [newLocation, setNewLocation] = useState('First Floor North Portal');
  const [newIssueType, setNewIssueType] = useState('Escalator');
  const [newDesc, setNewDesc] = useState('');
  const [newPriority, setNewPriority] = useState('High');

  const [showResolveModal, setShowResolveModal] = useState(false);
  const [resolvingIssueId, setResolvingIssueId] = useState(null);
  const [resolutionNotes, setResolutionNotes] = useState('');

  const activeRepairsCount = maintenanceIssues.filter(m => m.status === 'In Progress').length;
  const pendingCount = maintenanceIssues.filter(m => m.status === 'Pending').length;
  const resolvedCount = maintenanceIssues.filter(m => m.status === 'Resolved').length;

  const handleAccept = (issueId) => {
    acceptMaintenanceIssue(issueId);
    showToast(`Work order #${issueId} accepted! In progress.`, 'info');
  };

  const handleResolveOpen = (issueId) => {
    setResolvingIssueId(issueId);
    setShowResolveModal(true);
  };

  const handleResolveSubmit = (e) => {
    e.preventDefault();
    resolveMaintenanceIssue(resolvingIssueId, resolutionNotes.trim());
    showToast(`Work order #${resolvingIssueId} marked Resolved!`, 'success');
    setShowResolveModal(false);
    setResolutionNotes('');
  };

  const handleReportSubmit = (e) => {
    e.preventDefault();
    if (!newDesc.trim()) return;

    reportMaintenanceIssue(newLocation, newIssueType, newDesc.trim(), newPriority);
    showToast(`Work order created for ${newIssueType} at ${newLocation}!`, 'success', 'Issue Logged');
    setShowNewIssueModal(false);
    setNewDesc('');
  };

  return (
    <div className="space-y-8">
      {/* Header Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-orange-950 via-slate-900 to-amber-950 text-white p-6 sm:p-8 border border-orange-800/40 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-1">
          <span className="bg-orange-600 text-white text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider">
            Facility Engineering & Mechanical Terminal
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-white">
            Maintenance Operations Center
          </h1>
          <p className="text-xs text-slate-300">
            Station: <b>Central Facility Control Room</b> • Chief Engineer: <b>{currentUser?.name || 'Viktor Schmidt'}</b>
          </p>
        </div>

        <button
          onClick={() => setShowNewIssueModal(true)}
          className="bg-orange-600 hover:bg-orange-700 text-white font-bold px-4 py-2.5 rounded-xl text-xs transition shadow-md flex items-center gap-2"
        >
          <Plus size={15} />
          <span>Report Facility Issue</span>
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Active Field Repairs"
          value={`${activeRepairsCount} In Progress`}
          change="Engineers Dispatched"
          icon={<Wrench size={20} />}
          color="primary"
        />
        <MetricCard
          title="Pending Work Orders"
          value={`${pendingCount} Unassigned`}
          change="Awaiting Triage"
          icon={<AlertTriangle size={20} />}
          color="rose"
        />
        <MetricCard
          title="Resolved Equipment Tickets"
          value={`${resolvedCount} Repaired`}
          change="Tested & Verified Operational"
          icon={<CheckCircle2 size={20} />}
          color="emerald"
        />
        <MetricCard
          title="Escalator & Lift Uptime"
          value="99.8%"
          change="Mall-wide Electromechanicals"
          icon={<Clock size={20} />}
          color="purple"
        />
      </div>

      {/* Maintenance Issues Table */}
      <div className="bg-white dark:bg-slate-800/90 rounded-3xl border border-slate-200 dark:border-slate-700/80 p-6 sm:p-8 space-y-4 shadow-sm">
        <h3 className="font-extrabold text-base text-slate-900 dark:text-white flex items-center gap-2">
          <Wrench size={18} className="text-orange-600" />
          <span>Mall Facility Work Orders & Equipment Status</span>
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-100 dark:border-slate-700 text-slate-400 uppercase text-[10px] tracking-wider">
                <th className="py-3 font-bold">Issue ID</th>
                <th className="py-3 font-bold">Equipment / System</th>
                <th className="py-3 font-bold">Location</th>
                <th className="py-3 font-bold">Description</th>
                <th className="py-3 font-bold">Priority</th>
                <th className="py-3 font-bold">Status</th>
                <th className="py-3 font-bold">Resolution Notes</th>
                <th className="py-3 font-bold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-700/60">
              {maintenanceIssues.map((m) => (
                <tr key={m.id} className="hover:bg-slate-50 dark:hover:bg-slate-700/40 transition">
                  <td className="py-4 font-mono font-bold text-orange-600 dark:text-orange-400">{m.id}</td>
                  <td className="py-4 font-bold text-slate-900 dark:text-white">{m.issueType}</td>
                  <td className="py-4 text-slate-600 dark:text-slate-300 font-medium flex items-center gap-1">
                    <MapPin size={12} className="text-slate-400" />
                    <span>{m.location}</span>
                  </td>
                  <td className="py-4 text-slate-600 dark:text-slate-300 max-w-xs">{m.description}</td>
                  <td className="py-4">
                    <span
                      className={`text-[10px] font-black uppercase px-2 py-0.5 rounded-full ${
                        m.priority === 'High'
                          ? 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'
                          : 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                      }`}
                    >
                      {m.priority}
                    </span>
                  </td>
                  <td className="py-4">
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase ${
                        m.status === 'Resolved'
                          ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                          : m.status === 'In Progress'
                          ? 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300'
                          : 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'
                      }`}
                    >
                      {m.status}
                    </span>
                  </td>
                  <td className="py-4 text-slate-500 italic max-w-xs truncate">{m.resolution || 'Pending diagnostic'}</td>
                  <td className="py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      {m.status === 'Pending' && (
                        <button
                          onClick={() => handleAccept(m.id)}
                          className="px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs transition flex items-center gap-1 shadow-sm"
                        >
                          <Play size={12} />
                          <span>Accept & Dispatch</span>
                        </button>
                      )}
                      {m.status === 'In Progress' && (
                        <button
                          onClick={() => handleResolveOpen(m.id)}
                          className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs transition flex items-center gap-1 shadow-sm"
                        >
                          <CheckCircle2 size={13} />
                          <span>Log Resolution</span>
                        </button>
                      )}
                      {m.status === 'Resolved' && (
                        <span className="text-emerald-600 font-bold text-xs">Repaired ✓</span>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Report New Issue Modal */}
      {showNewIssueModal && (
        <Modal
          isOpen={showNewIssueModal}
          onClose={() => setShowNewIssueModal(false)}
          title="Create Engineering Work Order"
          maxWidth="max-w-md"
        >
          <form onSubmit={handleReportSubmit} className="space-y-4">
            <div>
              <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
                Equipment / System
              </label>
              <select
                value={newIssueType}
                onChange={(e) => setNewIssueType(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-white outline-none focus:border-orange-500"
              >
                <option value="Escalator">Escalator / Moving Walkway</option>
                <option value="Elevator">Passenger / Freight Elevator</option>
                <option value="HVAC">Central Chiller & HVAC Air Duct</option>
                <option value="Lighting">Atrium Architectural Lighting</option>
                <option value="Plumbing">Restroom Plumbing / Water Pump</option>
                <option value="EV Charger">EV Rapid Charging Station</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
                Mall Location
              </label>
              <input
                type="text"
                required
                value={newLocation}
                onChange={(e) => setNewLocation(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2 text-xs text-slate-900 dark:text-white outline-none focus:border-orange-500"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
                Defect / Diagnostic Description
              </label>
              <textarea
                rows={3}
                required
                placeholder="e.g. Unusual vibration noted during peak load; emergency stop test required..."
                value={newDesc}
                onChange={(e) => setNewDesc(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2 text-xs text-slate-900 dark:text-white outline-none focus:border-orange-500 resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-orange-600 hover:bg-orange-700 text-white font-bold py-3 rounded-xl transition shadow-md text-xs mt-2"
            >
              Issue Maintenance Ticket
            </button>
          </form>
        </Modal>
      )}

      {/* Resolve Modal */}
      {showResolveModal && (
        <Modal
          isOpen={showResolveModal}
          onClose={() => setShowResolveModal(false)}
          title="Sign Off Equipment Repair"
          maxWidth="max-w-md"
        >
          <form onSubmit={handleResolveSubmit} className="space-y-4">
            <div>
              <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
                Resolution & Parts Replaced
              </label>
              <textarea
                rows={3}
                required
                placeholder="e.g. Replaced optical sensor diode, recalibrated drive motor, tested 30 mins under load..."
                value={resolutionNotes}
                onChange={(e) => setResolutionNotes(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2 text-xs text-slate-900 dark:text-white outline-none focus:border-emerald-500 resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 rounded-xl transition shadow-md text-xs mt-2"
            >
              Sign Off & Return Equipment to Service
            </button>
          </form>
        </Modal>
      )}
    </div>
  );
}
