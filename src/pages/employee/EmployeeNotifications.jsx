import React from 'react';
import { Bell, Check, Trash2, Clock, CheckCircle2 } from 'lucide-react';
import { useNotification } from '../../context/NotificationContext';
import { formatTimeAgo } from '../../utils/formatters';

export default function EmployeeNotifications() {
  const { notifications, markAsRead, markAllAsRead, clearNotifications } = useNotification();

  return (
    <div className="bg-white dark:bg-slate-800/90 rounded-3xl border border-slate-200 dark:border-slate-700/80 p-6 sm:p-8 space-y-6 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100 dark:border-slate-700">
        <div>
          <h1 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2">
            <Bell size={22} className="text-blue-600" />
            <span>Shift Alerts & Staff Broadcasts</span>
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Operational announcements from store managers, security, and facility supervisors.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={markAllAsRead}
            className="px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-200 transition"
          >
            Mark All Read
          </button>
          <button
            onClick={clearNotifications}
            className="px-3.5 py-2 rounded-xl text-xs font-bold text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition"
          >
            Clear All
          </button>
        </div>
      </div>

      <div className="space-y-3">
        {notifications.map((n) => (
          <div
            key={n.id}
            onClick={() => markAsRead(n.id)}
            className={`p-4 rounded-2xl border transition cursor-pointer flex items-start gap-3.5 ${
              n.isRead
                ? 'bg-slate-50 dark:bg-slate-900/60 border-slate-200 dark:border-slate-800'
                : 'bg-blue-50/60 dark:bg-blue-950/30 border-blue-200 dark:border-blue-800/60'
            }`}
          >
            <div className="w-9 h-9 rounded-xl bg-blue-100 dark:bg-blue-950 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0">
              <Bell size={18} />
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2">
                <h4 className="font-bold text-sm text-slate-900 dark:text-white">{n.title}</h4>
                <span className="text-[10px] text-slate-400 whitespace-nowrap">{formatTimeAgo(n.createdAt)}</span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">{n.message}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
