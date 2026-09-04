import React, { useState } from 'react';
import { Settings, ShieldCheck, CheckCircle2, Clock, DollarSign, Bell } from 'lucide-react';
import { useNotification } from '../../context/NotificationContext';

export default function ManagerSettings() {
  const { showToast } = useNotification();

  const [openingTime, setOpeningTime] = useState('09:00 AM');
  const [closingTime, setClosingTime] = useState('11:00 PM');
  const [salesTax, setSalesTax] = useState('8.5%');
  const [overtimeRate, setOvertimeRate] = useState('1.5x');
  const [broadcastMessage, setBroadcastMessage] = useState('');

  const handleSave = (e) => {
    e.preventDefault();
    showToast('Operational parameters updated successfully!', 'success');
  };

  const handleSendBroadcast = (e) => {
    e.preventDefault();
    if (!broadcastMessage.trim()) return;
    showToast(`Staff broadcast sent: "${broadcastMessage}"`, 'info', 'Broadcast Dispatched');
    setBroadcastMessage('');
  };

  return (
    <div className="bg-white dark:bg-slate-800/90 rounded-3xl border border-slate-200 dark:border-slate-700/80 p-6 sm:p-8 space-y-8 shadow-sm">
      <div className="pb-6 border-b border-slate-100 dark:border-slate-700">
        <h1 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2">
          <Settings size={22} className="text-purple-600" />
          <span>Operational Rules & Mall Operating Configuration</span>
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
          Configure mall operational hours, tenant tax rules, overtime compensation rates, and staff alerts.
        </p>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
              Mall Opening Time
            </label>
            <input
              type="text"
              required
              value={openingTime}
              onChange={(e) => setOpeningTime(e.target.value)}
              className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 dark:text-white outline-none focus:border-purple-500"
            />
          </div>

          <div>
            <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
              Mall Closing Time
            </label>
            <input
              type="text"
              required
              value={closingTime}
              onChange={(e) => setClosingTime(e.target.value)}
              className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 dark:text-white outline-none focus:border-purple-500"
            />
          </div>

          <div>
            <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
              Standard Retail Sales Tax
            </label>
            <input
              type="text"
              required
              value={salesTax}
              onChange={(e) => setSalesTax(e.target.value)}
              className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 dark:text-white outline-none focus:border-purple-500"
            />
          </div>

          <div>
            <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
              Staff Overtime Multiplier
            </label>
            <input
              type="text"
              required
              value={overtimeRate}
              onChange={(e) => setOvertimeRate(e.target.value)}
              className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 dark:text-white outline-none focus:border-purple-500"
            />
          </div>
        </div>

        <button
          type="submit"
          className="bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-8 rounded-xl transition shadow-md flex items-center gap-2 text-xs"
        >
          <CheckCircle2 size={16} />
          <span>Save Operational Settings</span>
        </button>
      </form>

      {/* Broadcast Alert */}
      <div className="pt-6 border-t border-slate-100 dark:border-slate-700 space-y-4">
        <h3 className="font-extrabold text-sm text-slate-900 dark:text-white flex items-center gap-2">
          <Bell size={16} className="text-purple-600" />
          <span>Emergency Staff Broadcast Message</span>
        </h3>

        <form onSubmit={handleSendBroadcast} className="flex gap-3">
          <input
            type="text"
            required
            placeholder="Type high-priority message to all floor terminals..."
            value={broadcastMessage}
            onChange={(e) => setBroadcastMessage(e.target.value)}
            className="flex-1 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 dark:text-white outline-none focus:border-purple-500"
          />
          <button
            type="submit"
            className="bg-purple-600 hover:bg-purple-700 text-white font-bold px-6 py-2.5 rounded-xl text-xs transition shadow-md"
          >
            Dispatch
          </button>
        </form>
      </div>
    </div>
  );
}
