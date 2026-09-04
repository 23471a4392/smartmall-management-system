import React, { useState } from 'react';
import { Bell, Send, CheckCircle2, Megaphone, AlertCircle } from 'lucide-react';
import { useNotification } from '../../context/NotificationContext';
import { formatTimeAgo } from '../../utils/formatters';

export default function AdminNotifications() {
  const { notifications, addNotification, showToast } = useNotification();

  const [title, setTitle] = useState('');
  const [message, setMessage] = useState('');
  const [type, setType] = useState('offer'); // 'offer' | 'order' | 'info' | 'warning'

  const handleBroadcast = (e) => {
    e.preventDefault();
    if (!title.trim() || !message.trim()) return;

    addNotification({
      title: title.trim(),
      message: message.trim(),
      type
    });

    showToast('Broadcast notification pushed to all active shoppers & merchants!', 'success', 'Broadcast Dispatched');
    setTitle('');
    setMessage('');
  };

  return (
    <div className="bg-white dark:bg-slate-800/90 rounded-3xl border border-slate-200 dark:border-slate-700/80 p-6 sm:p-8 space-y-8 shadow-sm">
      <div className="pb-6 border-b border-slate-100 dark:border-slate-700">
        <h1 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2">
          <Megaphone size={22} className="text-purple-600" />
          <span>Broadcast Mall Announcements & Push Alerts</span>
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
          Dispatch platform-wide banner alerts, flash sale notices, and emergency mall updates.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Form Left (6 Cols) */}
        <div className="lg:col-span-6">
          <form onSubmit={handleBroadcast} className="space-y-4 p-6 rounded-3xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-700">
            <h3 className="font-extrabold text-sm text-slate-900 dark:text-white">
              Create Push Announcement
            </h3>

            <div>
              <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
                Announcement Title
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Flash 50% Sale Live across Level 1!"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 dark:text-white outline-none focus:border-purple-500"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
                Notification Category / Icon
              </label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value)}
                className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 dark:text-white outline-none focus:border-purple-500 cursor-pointer"
              >
                <option value="offer">Promotional Flash Offer</option>
                <option value="info">General Mall Information</option>
                <option value="warning">Important Alert / Facility Maintenance</option>
                <option value="order">Order Fulfillment Notice</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
                Message Content
              </label>
              <textarea
                rows={4}
                required
                placeholder="Details of the announcement displayed to shoppers..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 dark:text-white outline-none focus:border-purple-500 resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-3.5 rounded-xl transition shadow-lg flex items-center justify-center gap-2 text-xs"
            >
              <Send size={15} />
              <span>Broadcast Announcement Now</span>
            </button>
          </form>
        </div>

        {/* Live Stream Right (6 Cols) */}
        <div className="lg:col-span-6 space-y-4">
          <h3 className="font-extrabold text-sm text-slate-900 dark:text-white">
            Recent Broadcast Stream ({notifications.length})
          </h3>

          <div className="space-y-3 max-h-[480px] overflow-y-auto">
            {notifications.map((n) => (
              <div
                key={n.id}
                className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-700 space-y-1"
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-xs text-slate-900 dark:text-white">{n.title}</span>
                  <span className="text-[10px] text-slate-400">{formatTimeAgo(n.createdAt)}</span>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300">{n.message}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
