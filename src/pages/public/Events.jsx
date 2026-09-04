import React, { useState } from 'react';
import { Calendar, Clock, MapPin, Users, Sparkles, Check, CheckCircle2, QrCode } from 'lucide-react';
import Breadcrumb from '../../components/common/Breadcrumb';
import Modal from '../../components/common/Modal';
import { useStoreData } from '../../context/StoreDataContext';
import { useNotification } from '../../context/NotificationContext';
import { useAuth } from '../../context/AuthContext';
import { useMallOperations } from '../../context/MallOperationsContext';

export default function Events() {
  const { events, registerForEvent: registerInStore } = useStoreData();
  const { showToast } = useNotification();
  const { currentUser } = useAuth();
  const { registerForEvent, cancelEventRegistration } = useMallOperations();

  const [selectedEvent, setSelectedEvent] = useState(null);
  const [attendeeName, setAttendeeName] = useState(currentUser?.name || 'Samantha Reed');
  const [attendeeEmail, setAttendeeEmail] = useState(currentUser?.email || 'customer@smartmall.com');
  const [attendeeCount, setAttendeeCount] = useState(1);
  const [confirmedPass, setConfirmedPass] = useState(null);

  const handleRSVPSubmit = (e) => {
    e.preventDefault();
    if (!selectedEvent) return;

    if (registerInStore) {
      registerInStore(selectedEvent.id, {
        name: attendeeName,
        email: attendeeEmail,
        count: attendeeCount
      });
    }

    // Trigger central real-time notification to event_staff
    registerForEvent(selectedEvent.id, attendeeName);

    const pass = {
      passId: `EVT-${Math.floor(100000 + Math.random() * 900000)}`,
      eventId: selectedEvent.id,
      eventTitle: selectedEvent.title,
      date: selectedEvent.date,
      time: selectedEvent.time,
      location: selectedEvent.location,
      attendeeName: attendeeName,
      attendeeCount: attendeeCount
    };

    setConfirmedPass(pass);
    setSelectedEvent(null);
    showToast(`RSVP Confirmed for "${selectedEvent.title}"! Event staff alerted.`, 'success', 'Event Registration');
  };

  const handleCancelRSVP = () => {
    if (confirmedPass) {
      cancelEventRegistration(confirmedPass.eventId, confirmedPass.attendeeName);
      setConfirmedPass(null);
      showToast('Event RSVP cancelled. Event staff notified.', 'info', 'RSVP Cancelled');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-12">
      <Breadcrumb items={[{ label: 'Mall Events & Activities' }]} />

      {/* Header */}
      <div className="relative rounded-3xl overflow-hidden bg-slate-950 text-white p-8 sm:p-12 border border-slate-800 shadow-2xl space-y-4">
        <div className="inline-flex items-center gap-2 bg-primary-600 text-white text-[11px] font-black px-3 py-1 rounded-full uppercase tracking-wider">
          <Calendar size={14} />
          <span>Autumn & Winter 2024 Mall Calendar</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight max-w-2xl">
          Live Fashion Galas, Tech Expos & Family Activities
        </h1>
        <p className="text-slate-300 text-xs sm:text-sm max-w-xl leading-relaxed">
          Reserve complimentary admission passes for upcoming runway showcases, junior robotics challenges, and gourmet tasting masterclasses.
        </p>
      </div>

      {/* Confirmed Pass Banner */}
      {confirmedPass && (
        <div className="bg-gradient-to-r from-emerald-950/90 via-slate-900 to-emerald-950/90 border border-emerald-700/60 rounded-3xl p-6 text-white shadow-2xl animate-slide-up flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-left">
            <div className="flex items-center gap-2">
              <CheckCircle2 size={20} className="text-emerald-400" />
              <h3 className="font-extrabold text-base">VIP Event Entry Pass Confirmed</h3>
            </div>
            <p className="text-xs text-slate-300">
              Event: <b>{confirmedPass.eventTitle}</b> on <b>{confirmedPass.date} ({confirmedPass.time})</b>.
            </p>
            <p className="text-xs text-emerald-300">
              Location: <b>{confirmedPass.location}</b> • Attendee: <b>{confirmedPass.attendeeName} ({confirmedPass.attendeeCount} Guests)</b>
            </p>
            <button
              type="button"
              onClick={handleCancelRSVP}
              className="text-xs font-bold text-rose-300 hover:text-white underline pt-1 block"
            >
              Cancel RSVP & Release Pass
            </button>
          </div>

          <div className="flex items-center gap-4 bg-slate-950/80 border border-slate-800 p-3 rounded-2xl shrink-0">
            <QrCode size={48} className="text-emerald-400" />
            <div className="text-xs space-y-0.5">
              <p className="text-slate-400 text-[10px] uppercase font-bold">Entry QR Code</p>
              <p className="font-black text-sm tracking-wider text-emerald-300">{confirmedPass.passId}</p>
              <p className="text-[10px] text-slate-400">Scan at Concierge Gate</p>
            </div>
          </div>
        </div>
      )}

      {/* Events Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {events.map((evt) => (
          <div
            key={evt.id}
            className="group bg-white dark:bg-slate-800/80 rounded-3xl border border-slate-200 dark:border-slate-700/80 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
          >
            <div className="relative h-56 overflow-hidden bg-slate-900">
              <img
                src={evt.image}
                alt={evt.title}
                className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />

              <span className="absolute top-4 left-4 bg-primary-600 text-white text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-wider shadow">
                {evt.category}
              </span>

              <span className="absolute top-4 right-4 bg-slate-900/80 backdrop-blur-md text-slate-200 text-xs font-bold px-3 py-1 rounded-full">
                {evt.price}
              </span>

              <div className="absolute bottom-4 left-4 right-4 text-white">
                <h3 className="font-black text-lg sm:text-xl leading-tight">{evt.title}</h3>
              </div>
            </div>

            <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                {evt.description}
              </p>

              <div className="space-y-2 pt-3 border-t border-slate-100 dark:border-slate-700/60 text-xs text-slate-500 dark:text-slate-400">
                <div className="flex items-center gap-2">
                  <Calendar size={14} className="text-primary-500" />
                  <span className="font-semibold text-slate-800 dark:text-slate-200">{evt.date} • {evt.time}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin size={14} className="text-primary-500" />
                  <span>{evt.location} ({evt.floor})</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users size={14} className="text-emerald-500" />
                  <span><b>{evt.registeredAttendees}</b> Attendees Registered ({evt.seatsAvailable} seats remaining)</span>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 dark:border-slate-700/60 flex items-center justify-between">
                <span className="text-xs text-slate-400">Organizer: <b>{evt.organizer}</b></span>
                <button
                  type="button"
                  onClick={() => setSelectedEvent(evt)}
                  className="bg-primary-600 hover:bg-primary-700 text-white font-bold px-5 py-2.5 rounded-xl text-xs transition shadow-md flex items-center gap-1.5"
                >
                  <Sparkles size={14} />
                  <span>RSVP Entry Pass</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* RSVP Modal */}
      {selectedEvent && (
        <Modal
          isOpen={!!selectedEvent}
          onClose={() => setSelectedEvent(null)}
          title={`RSVP Pass: ${selectedEvent.title}`}
          subtitle={`${selectedEvent.date} • ${selectedEvent.location}`}
          maxWidth="max-w-md"
        >
          <form onSubmit={handleRSVPSubmit} className="space-y-4">
            <div>
              <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
                Primary Attendee Full Name
              </label>
              <input
                type="text"
                required
                value={attendeeName}
                onChange={(e) => setAttendeeName(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2 text-xs text-slate-900 dark:text-white outline-none focus:border-primary-500"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
                Email Address for Pass Delivery
              </label>
              <input
                type="email"
                required
                value={attendeeEmail}
                onChange={(e) => setAttendeeEmail(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2 text-xs text-slate-900 dark:text-white outline-none focus:border-primary-500"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
                Number of Guests
              </label>
              <select
                value={attendeeCount}
                onChange={(e) => setAttendeeCount(Number(e.target.value))}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2 text-xs text-slate-900 dark:text-white outline-none focus:border-primary-500 cursor-pointer"
              >
                <option value={1}>1 Guest (Just Me)</option>
                <option value={2}>2 Guests</option>
                <option value={3}>3 Guests</option>
                <option value={4}>4 Guests</option>
              </select>
            </div>

            <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded-xl text-xs text-slate-500 leading-relaxed">
              ● Entry pass includes complimentary access to the event venue and designated seating. Please arrive 15 minutes prior.
            </div>

            <button
              type="submit"
              className="w-full bg-primary-600 hover:bg-primary-700 text-white font-bold py-3 rounded-xl transition shadow-lg flex items-center justify-center gap-2"
            >
              <Check size={16} />
              <span>Confirm Free RSVP Reservation</span>
            </button>
          </form>
        </Modal>
      )}
    </div>
  );
}
