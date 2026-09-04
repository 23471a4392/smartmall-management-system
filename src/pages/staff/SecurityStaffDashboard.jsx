import React, { useState } from 'react';
import { ShieldAlert, CheckCircle2, AlertTriangle, Plus, Search, MapPin, Eye, Archive } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useMallOperations } from '../../context/MallOperationsContext';
import { useNotification } from '../../context/NotificationContext';
import MetricCard from '../../components/charts/MetricCard';
import Modal from '../../components/common/Modal';

export default function SecurityStaffDashboard() {
  const { currentUser } = useAuth();
  const { securityIncidents, reportSecurityIncident, resolveSecurityIncident, lostAndFoundItems, recordLostItem } = useMallOperations();
  const { showToast } = useNotification();

  const [showIncidentModal, setShowIncidentModal] = useState(false);
  const [showLostItemModal, setShowLostItemModal] = useState(false);

  // Incident Form State
  const [incLocation, setIncLocation] = useState('Ground Floor Atrium Center');
  const [incType, setIncType] = useState('Crowd Management');
  const [incPriority, setIncPriority] = useState('High');
  const [incDesc, setIncDesc] = useState('');

  // Lost Item Form State
  const [lostItemTitle, setLostItemTitle] = useState('');
  const [lostLocation, setLostLocation] = useState('Level 3 Food Court');

  const activeIncidents = securityIncidents.filter(s => s.status !== 'Resolved').length;

  const handleReportIncident = (e) => {
    e.preventDefault();
    if (!incDesc.trim()) return;

    reportSecurityIncident({
      location: incLocation,
      incidentType: incType,
      priority: incPriority,
      description: incDesc.trim()
    });

    showToast(`Security alert logged for ${incLocation}!`, 'success', 'Incident Dispatched');
    setShowIncidentModal(false);
    setIncDesc('');
  };

  const handleResolveIncident = (incidentId) => {
    resolveSecurityIncident(incidentId);
    showToast(`Security incident #${incidentId} resolved.`, 'info');
  };

  const handleRecordLostItem = (e) => {
    e.preventDefault();
    if (!lostItemTitle.trim()) return;

    recordLostItem({
      item: lostItemTitle.trim(),
      location: lostLocation
    });

    showToast(`Item "${lostItemTitle}" registered into Security Lost & Found vault!`, 'success', 'Item Logged');
    setShowLostItemModal(false);
    setLostItemTitle('');
  };

  return (
    <div className="space-y-8">
      {/* Header Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-red-950 via-slate-900 to-rose-950 text-white p-6 sm:p-8 border border-red-800/40 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-1">
          <span className="bg-red-600 text-white text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider">
            Security Command & Surveillance
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-white">
            Mall Security Dispatch Center
          </h1>
          <p className="text-xs text-slate-300">
            Station: <b>Central CCTV Surveillance Vault</b> • Officer in Command: <b>{currentUser?.name || 'Officer Raymond Holt'}</b>
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowIncidentModal(true)}
            className="bg-red-600 hover:bg-red-700 text-white font-bold px-4 py-2.5 rounded-xl text-xs transition shadow-md flex items-center gap-2"
          >
            <AlertTriangle size={15} />
            <span>Report Security Incident</span>
          </button>
          <button
            onClick={() => setShowLostItemModal(true)}
            className="bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 font-bold px-4 py-2.5 rounded-xl text-xs transition flex items-center gap-2"
          >
            <Archive size={15} />
            <span>Record Lost & Found</span>
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Active Incident Alerts"
          value={`${activeIncidents} Active`}
          change="Patrol Units Deployed"
          icon={<ShieldAlert size={20} />}
          color="rose"
        />
        <MetricCard
          title="Lost & Found Items Logged"
          value={`${lostAndFoundItems.length} Registered`}
          change="Vault Safekeeping"
          icon={<Archive size={20} />}
          color="primary"
        />
        <MetricCard
          title="CCTV Cam Feeds Active"
          value="148 / 148 Feeds"
          change="100% Optical Coverage"
          icon={<Eye size={20} />}
          color="emerald"
        />
        <MetricCard
          title="Turnstile Footfall Telemetry"
          value="18,420 Visitors"
          change="Safe Capacity Index (42%)"
          icon={<CheckCircle2 size={20} />}
          color="purple"
        />
      </div>

      {/* Security Incidents Table */}
      <div className="bg-white dark:bg-slate-800/90 rounded-3xl border border-slate-200 dark:border-slate-700/80 p-6 sm:p-8 space-y-4 shadow-sm">
        <h3 className="font-extrabold text-base text-slate-900 dark:text-white flex items-center gap-2">
          <ShieldAlert size={18} className="text-red-600" />
          <span>Security Logs & Incident Dispatch Register</span>
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-100 dark:border-slate-700 text-slate-400 uppercase text-[10px] tracking-wider">
                <th className="py-3 font-bold">Incident ID</th>
                <th className="py-3 font-bold">Incident Type</th>
                <th className="py-3 font-bold">Location</th>
                <th className="py-3 font-bold">Time</th>
                <th className="py-3 font-bold">Description</th>
                <th className="py-3 font-bold">Priority</th>
                <th className="py-3 font-bold">Status</th>
                <th className="py-3 font-bold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-700/60">
              {securityIncidents.map((inc) => (
                <tr key={inc.id} className="hover:bg-slate-50 dark:hover:bg-slate-700/40 transition">
                  <td className="py-4 font-mono font-bold text-red-600 dark:text-red-400">{inc.id}</td>
                  <td className="py-4 font-bold text-slate-900 dark:text-white">{inc.incidentType}</td>
                  <td className="py-4 text-slate-600 dark:text-slate-300 font-medium flex items-center gap-1">
                    <MapPin size={12} className="text-slate-400" />
                    <span>{inc.location}</span>
                  </td>
                  <td className="py-4 text-slate-500">{inc.time}</td>
                  <td className="py-4 text-slate-600 dark:text-slate-300 max-w-xs">{inc.description}</td>
                  <td className="py-4">
                    <span
                      className={`text-[10px] font-black uppercase px-2 py-0.5 rounded-full ${
                        inc.priority === 'High'
                          ? 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'
                          : 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                      }`}
                    >
                      {inc.priority}
                    </span>
                  </td>
                  <td className="py-4">
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase ${
                        inc.status === 'Resolved'
                          ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                          : 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'
                      }`}
                    >
                      {inc.status}
                    </span>
                  </td>
                  <td className="py-4 text-right">
                    {inc.status !== 'Resolved' ? (
                      <button
                        onClick={() => handleResolveIncident(inc.id)}
                        className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs transition flex items-center gap-1 shadow-sm ml-auto"
                      >
                        <CheckCircle2 size={13} />
                        <span>Resolve Incident</span>
                      </button>
                    ) : (
                      <span className="text-emerald-600 font-bold text-xs">Cleared ✓</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Lost & Found Register */}
      <div className="bg-white dark:bg-slate-800/90 rounded-3xl border border-slate-200 dark:border-slate-700/80 p-6 sm:p-8 space-y-4 shadow-sm">
        <h3 className="font-extrabold text-base text-slate-900 dark:text-white flex items-center gap-2">
          <Archive size={18} className="text-slate-600 dark:text-slate-300" />
          <span>Security Lost & Found Custody Vault</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {lostAndFoundItems.map((item) => (
            <div key={item.id} className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1 text-xs">
              <span className="font-mono text-slate-400 text-[10px]">{item.id}</span>
              <h4 className="font-bold text-slate-900 dark:text-white text-sm">{item.item}</h4>
              <p className="text-slate-500">Found: {item.location} • {item.date}</p>
              <div className="pt-2">
                <span className="text-[10px] font-bold uppercase bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-200 px-2 py-0.5 rounded-full">
                  {item.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Report Incident Modal */}
      {showIncidentModal && (
        <Modal
          isOpen={showIncidentModal}
          onClose={() => setShowIncidentModal(false)}
          title="Dispatch Security Incident"
          maxWidth="max-w-md"
        >
          <form onSubmit={handleReportIncident} className="space-y-4">
            <div>
              <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
                Incident Classification
              </label>
              <select
                value={incType}
                onChange={(e) => setIncType(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-white outline-none focus:border-red-500"
              >
                <option value="Crowd Management">Crowd Congestion / Bottleneck</option>
                <option value="Unattended Bag">Unattended Package / Bag Alert</option>
                <option value="Barrier Gate Tailgating">Parking Barrier Gate Breach</option>
                <option value="Lost Child Assist">Lost Child / Family Reconnection</option>
                <option value="Medical Emergency">Patron Medical First-Aid</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
                Mall Location
              </label>
              <input
                type="text"
                required
                value={incLocation}
                onChange={(e) => setIncLocation(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2 text-xs text-slate-900 dark:text-white outline-none focus:border-red-500"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
                Incident Dispatch Notes
              </label>
              <textarea
                rows={3}
                required
                placeholder="e.g. Officer dispatched to scene, perimeter secured..."
                value={incDesc}
                onChange={(e) => setIncDesc(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2 text-xs text-slate-900 dark:text-white outline-none focus:border-red-500 resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3 rounded-xl transition shadow-md text-xs mt-2"
            >
              Broadcast Incident to Patrol
            </button>
          </form>
        </Modal>
      )}

      {/* Record Lost Item Modal */}
      {showLostItemModal && (
        <Modal
          isOpen={showLostItemModal}
          onClose={() => setShowLostItemModal(false)}
          title="Register Item in Lost & Found"
          maxWidth="max-w-md"
        >
          <form onSubmit={handleRecordLostItem} className="space-y-4">
            <div>
              <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
                Item Description
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Apple iPhone 15 Pro (Blue Titanium)"
                value={lostItemTitle}
                onChange={(e) => setLostItemTitle(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2 text-xs text-slate-900 dark:text-white outline-none focus:border-red-500"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
                Location Found
              </label>
              <input
                type="text"
                required
                value={lostLocation}
                onChange={(e) => setLostLocation(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2 text-xs text-slate-900 dark:text-white outline-none focus:border-red-500"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-slate-900 dark:bg-slate-700 hover:bg-black text-white font-bold py-3 rounded-xl transition shadow-md text-xs mt-2"
            >
              Check into Secure Vault
            </button>
          </form>
        </Modal>
      )}
    </div>
  );
}
