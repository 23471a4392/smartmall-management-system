import React, { useState } from 'react';
import { Calendar, Plus, Users, MapPin, CheckCircle2, X, Search, Sparkles } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useMallOperations } from '../../context/MallOperationsContext';
import { useStoreData } from '../../context/StoreDataContext';
import { useNotification } from '../../context/NotificationContext';
import MetricCard from '../../components/charts/MetricCard';
import Modal from '../../components/common/Modal';

export default function EventStaffDashboard() {
  const { currentUser } = useAuth();
  const { registeredEvents } = useMallOperations();
  const { events } = useStoreData();
  const { showToast } = useNotification();

  const [showAddEventModal, setShowAddEventModal] = useState(false);
  const [newEventTitle, setNewEventTitle] = useState('');
  const [newEventDate, setNewEventDate] = useState('October 12, 2024');
  const [newEventVenue, setNewEventVenue] = useState('Central Grand Atrium');
  const [newEventCapacity, setNewEventCapacity] = useState('250');

  const [attendeesList, setAttendeesList] = useState([
    { id: 'REG-101', customer: 'Alice Jenkins', eventTitle: 'Autumn Haute Couture Runway Gala', date: 'Sept 15, 2024', status: 'Approved' },
    { id: 'REG-102', customer: 'David Reynolds', eventTitle: 'NextGen Tech Innovation Expo', date: 'Sept 22, 2024', status: 'Approved' },
    { id: 'REG-103', customer: 'Elena Rostova', eventTitle: 'Autumn Haute Couture Runway Gala', date: 'Sept 15, 2024', status: 'Pending Approval' }
  ]);

  const handleCreateEvent = (e) => {
    e.preventDefault();
    if (!newEventTitle.trim()) return;

    showToast(`New mall event "${newEventTitle}" registered at ${newEventVenue}!`, 'success', 'Event Created');
    setShowAddEventModal(false);
    setNewEventTitle('');
  };

  const handleApprove = (regId, customer) => {
    setAttendeesList(prev => prev.map(a => a.id === regId ? { ...a, status: 'Approved' } : a));
    showToast(`RSVP pass approved for ${customer}!`, 'success');
  };

  const handleReject = (regId, customer) => {
    setAttendeesList(prev => prev.map(a => a.id === regId ? { ...a, status: 'Rejected' } : a));
    showToast(`RSVP pass rejected for ${customer}.`, 'info');
  };

  return (
    <div className="space-y-8">
      {/* Header Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-purple-950 via-slate-900 to-indigo-950 text-white p-6 sm:p-8 border border-purple-800/40 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-1">
          <span className="bg-purple-600 text-white text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider">
            Events & Brand Activation Hub
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-white">
            Mall Galas & Stage Coordinator
          </h1>
          <p className="text-xs text-slate-300">
            Station: <b>Central Atrium Production Booth</b> • Lead: <b>{currentUser?.name || 'Chloe Bennett'}</b>
          </p>
        </div>

        <button
          onClick={() => setShowAddEventModal(true)}
          className="bg-purple-600 hover:bg-purple-700 text-white font-bold px-4 py-2.5 rounded-xl text-xs transition shadow-md flex items-center gap-2"
        >
          <Plus size={15} />
          <span>Create New Gala Event</span>
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Scheduled Mall Events"
          value={`${events.length} Major Shows`}
          change="Atrium & Outdoor Plaza"
          icon={<Calendar size={20} />}
          color="primary"
        />
        <MetricCard
          title="Confirmed RSVPs"
          value={`${attendeesList.filter(a => a.status === 'Approved').length + 85} Guests`}
          change="Attendee Passes Issued"
          icon={<Users size={20} />}
          color="emerald"
        />
        <MetricCard
          title="Grand Atrium Capacity"
          value="500 Seats"
          change="Stage & Runway Ready"
          icon={<MapPin size={20} />}
          color="purple"
        />
        <MetricCard
          title="Sponsorship Index"
          value="100% Filled"
          change="Zara, Apple, CineMax"
          icon={<Sparkles size={20} />}
          color="amber"
        />
      </div>

      {/* Attendee Registrations Table */}
      <div className="bg-white dark:bg-slate-800/90 rounded-3xl border border-slate-200 dark:border-slate-700/80 p-6 sm:p-8 space-y-4 shadow-sm">
        <h3 className="font-extrabold text-base text-slate-900 dark:text-white flex items-center gap-2">
          <Users size={18} className="text-purple-600" />
          <span>Event Attendee Registration Queue</span>
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-100 dark:border-slate-700 text-slate-400 uppercase text-[10px] tracking-wider">
                <th className="py-3 font-bold">Registration ID</th>
                <th className="py-3 font-bold">Attendee Customer</th>
                <th className="py-3 font-bold">Event Name</th>
                <th className="py-3 font-bold">Date</th>
                <th className="py-3 font-bold">Status</th>
                <th className="py-3 font-bold text-right">Pass Authorization</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-700/60">
              {attendeesList.map((att) => (
                <tr key={att.id} className="hover:bg-slate-50 dark:hover:bg-slate-700/40 transition">
                  <td className="py-4 font-mono font-bold text-purple-600 dark:text-purple-400">{att.id}</td>
                  <td className="py-4 font-bold text-slate-900 dark:text-white">{att.customer}</td>
                  <td className="py-4 text-slate-600 dark:text-slate-300 font-medium">{att.eventTitle}</td>
                  <td className="py-4 text-slate-500">{att.date}</td>
                  <td className="py-4">
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase ${
                        att.status === 'Approved'
                          ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                          : att.status === 'Rejected'
                          ? 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'
                          : 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                      }`}
                    >
                      {att.status}
                    </span>
                  </td>
                  <td className="py-4 text-right">
                    {att.status === 'Pending Approval' ? (
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => handleReject(att.id, att.customer)}
                          className="px-3 py-1 rounded-xl bg-rose-50 text-rose-600 font-bold text-xs hover:bg-rose-100 transition"
                        >
                          Decline
                        </button>
                        <button
                          onClick={() => handleApprove(att.id, att.customer)}
                          className="px-3 py-1 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs transition shadow-sm"
                        >
                          Issue VIP Pass
                        </button>
                      </div>
                    ) : (
                      <span className="text-slate-400 text-xs font-semibold">Authorized ✓</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Event Modal */}
      {showAddEventModal && (
        <Modal
          isOpen={showAddEventModal}
          onClose={() => setShowAddEventModal(false)}
          title="Schedule New Mall Gala Event"
          maxWidth="max-w-md"
        >
          <form onSubmit={handleCreateEvent} className="space-y-4">
            <div>
              <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
                Event Title
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Winter Holiday Gala & Symphony"
                value={newEventTitle}
                onChange={(e) => setNewEventTitle(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2 text-xs text-slate-900 dark:text-white outline-none focus:border-purple-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
                  Scheduled Date
                </label>
                <input
                  type="text"
                  required
                  value={newEventDate}
                  onChange={(e) => setNewEventDate(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-white outline-none focus:border-purple-500"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
                  Seating Capacity
                </label>
                <input
                  type="number"
                  required
                  value={newEventCapacity}
                  onChange={(e) => setNewEventCapacity(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-white outline-none focus:border-purple-500"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
                Mall Venue Location
              </label>
              <select
                value={newEventVenue}
                onChange={(e) => setNewEventVenue(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-white outline-none focus:border-purple-500"
              >
                <option value="Central Grand Atrium">Central Grand Atrium (Ground Floor)</option>
                <option value="Level 3 CineMax Arena">Level 3 CineMax Arena</option>
                <option value="Outdoor Fountain Promenade">Outdoor Fountain Promenade</option>
                <option value="VIP Sky Lounge">VIP Sky Lounge (Level 4)</option>
              </select>
            </div>

            <button
              type="submit"
              className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 rounded-xl transition shadow-md text-xs mt-2"
            >
              Publish Event & Open RSVPs
            </button>
          </form>
        </Modal>
      )}
    </div>
  );
}
