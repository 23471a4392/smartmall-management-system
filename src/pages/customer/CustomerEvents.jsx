import React from 'react';
import { Calendar, MapPin, Users, CheckCircle2, QrCode, Tag, X } from 'lucide-react';
import { useStoreData } from '../../context/StoreDataContext';
import { useMallOperations } from '../../context/MallOperationsContext';
import { useNotification } from '../../context/NotificationContext';

export default function CustomerEvents() {
  const { events } = useStoreData();
  const { registeredEvents, registerForEvent, cancelEventRegistration } = useMallOperations();
  const { showToast } = useNotification();

  const handleRegister = (evt) => {
    registerForEvent(evt.id);
    showToast(`RSVP Confirmed for "${evt.title}"!`, 'success', 'Pass Generated');
  };

  const handleCancel = (evt) => {
    cancelEventRegistration(evt.id);
    showToast(`RSVP for "${evt.title}" cancelled.`, 'info');
  };

  return (
    <div className="bg-white dark:bg-slate-800/90 rounded-3xl border border-slate-200 dark:border-slate-700/80 p-6 sm:p-8 space-y-8 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100 dark:border-slate-700">
        <div>
          <h1 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2">
            <Calendar size={22} className="text-primary-600" />
            <span>Mall Galas, Exhibitions & Event Passes</span>
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            RSVP for upcoming runway galas, STEM challenges, and VIP tasting events.
          </p>
        </div>

        <span className="bg-primary-50 dark:bg-primary-950/60 text-primary-700 dark:text-primary-300 font-bold text-xs px-3.5 py-1.5 rounded-full border border-primary-200 dark:border-primary-800 self-start sm:self-center">
          {registeredEvents.length} Active RSVPs
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {events.map((evt) => {
          const isRegistered = registeredEvents.includes(evt.id);

          return (
            <div
              key={evt.id}
              className="rounded-3xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 overflow-hidden flex flex-col justify-between shadow-xs"
            >
              <div className="relative aspect-[16/9] overflow-hidden bg-slate-950">
                <img src={evt.image} alt={evt.title} className="w-full h-full object-cover" />
                <div className="absolute top-3 left-3 bg-black/60 backdrop-blur-md px-2.5 py-0.5 rounded-full text-[10px] font-bold text-white uppercase tracking-wider">
                  {evt.category}
                </div>
              </div>

              <div className="p-5 space-y-3 flex-1 flex flex-col justify-between">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2 text-xs text-slate-400">
                    <Calendar size={13} className="text-primary-500" />
                    <span>{evt.date} • {evt.time}</span>
                  </div>
                  <h4 className="font-bold text-base text-slate-900 dark:text-white">{evt.title}</h4>
                  <p className="text-xs text-slate-500 leading-relaxed">{evt.description}</p>
                  <div className="text-[11px] text-slate-400 pt-1 flex items-center gap-1.5">
                    <MapPin size={12} className="text-primary-500" />
                    <span>{evt.location} ({evt.floor})</span>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-200/60 dark:border-slate-800 flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-400">Organizer: {evt.organizer}</span>
                  {isRegistered ? (
                    <div className="flex items-center gap-2">
                      <span className="inline-flex items-center gap-1 text-[11px] font-extrabold uppercase px-3 py-1 rounded-xl bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                        <CheckCircle2 size={12} />
                        <span>Registered</span>
                      </span>
                      <button
                        onClick={() => handleCancel(evt)}
                        className="p-1 rounded-lg text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition"
                        title="Cancel RSVP"
                      >
                        <X size={15} />
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() => handleRegister(evt)}
                      className="bg-primary-600 hover:bg-primary-700 text-white font-bold px-4 py-2 rounded-xl text-xs transition shadow-md flex items-center gap-1.5"
                    >
                      <QrCode size={13} />
                      <span>Register for Pass</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
