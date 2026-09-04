import React from 'react';
import { Bell, Check, Trash2, Tag, ShoppingBag, Info, AlertTriangle } from 'lucide-react';
import { useNotification } from '../../context/NotificationContext';
import { formatTimeAgo } from '../../utils/formatters';
import EmptyState from '../../components/common/EmptyState';

export default function CustomerNotifications() {
  const { notifications, markAsRead, markAllAsRead, clearNotifications, deleteNotification } = useNotification();

  const getNotificationIcon = (type) => {
    switch (type) {
      case 'order':
        return <ShoppingBag size={18} className="text-primary-600" />;
      case 'offer':
      case 'coupon':
        return <Tag size={18} className="text-emerald-600" />;
      case 'warning':
        return <AlertTriangle size={18} className="text-amber-600" />;
      default:
        return <Info size={18} className="text-blue-600" />;
    }
  };

  return (
    <div className="bg-white dark:bg-slate-800/90 rounded-3xl border border-slate-200 dark:border-slate-700/80 p-6 sm:p-8 space-y-6 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100 dark:border-slate-700">
        <div>
          <h1 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2">
            <Bell size={22} className="text-primary-600" />
            <span>Notifications & Alerts</span>
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Real-time updates regarding your orders, flash promotions, and mall events.
          </p>
        </div>

        {notifications.length > 0 && (
          <div className="flex items-center gap-3 text-xs">
            <button
              onClick={markAllAsRead}
              className="text-primary-600 dark:text-primary-400 font-bold hover:underline flex items-center gap-1"
            >
              <Check size={14} />
              <span>Mark All Read</span>
            </button>
            <button
              onClick={clearNotifications}
              className="text-rose-600 hover:underline font-bold flex items-center gap-1"
            >
              <Trash2 size={14} />
              <span>Clear All</span>
            </button>
          </div>
        )}
      </div>

      {notifications.length > 0 ? (
        <div className="space-y-3">
          {notifications.map((n) => (
            <div
              key={n.id}
              onClick={() => markAsRead(n.id)}
              className={`p-4 rounded-2xl border transition flex items-start justify-between gap-4 cursor-pointer ${
                !n.read
                  ? 'bg-primary-50/40 dark:bg-primary-950/20 border-primary-300 dark:border-primary-800'
                  : 'bg-slate-50 dark:bg-slate-900/50 border-slate-200 dark:border-slate-700/80 opacity-80'
              }`}
            >
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-2xl bg-white dark:bg-slate-800 flex items-center justify-center shrink-0 shadow-sm">
                  {getNotificationIcon(n.type)}
                </div>
                <div className="space-y-0.5">
                  <h4 className="font-bold text-xs text-slate-900 dark:text-white">{n.title}</h4>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{n.message}</p>
                  <span className="text-[10px] text-slate-400 block pt-1">{formatTimeAgo(n.createdAt)}</span>
                </div>
              </div>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  deleteNotification(n.id);
                }}
                className="p-1 rounded-lg text-slate-400 hover:text-rose-600 transition"
              >
                <Trash2 size={14} />
              </button>
            </div>
          ))}
        </div>
      ) : (
        <EmptyState
          icon="bell"
          title="No Notifications"
          description="You're all caught up! You'll receive live notifications for new orders and special offers."
        />
      )}
    </div>
  );
}
