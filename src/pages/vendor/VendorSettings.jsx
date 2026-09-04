import React, { useState } from 'react';
import { Settings, CreditCard, Bell, ShieldCheck, CheckCircle2, Store } from 'lucide-react';
import { useNotification } from '../../context/NotificationContext';
import { useAuth } from '../../context/AuthContext';

export default function VendorSettings() {
  const { currentUser } = useAuth();
  const { showToast } = useNotification();

  const [bankName, setBankName] = useState('Chase Metropolitan Commercial Bank');
  const [accountNumber, setAccountNumber] = useState('•••• •••• •••• 9842');
  const [routingNumber, setRoutingNumber] = useState('122105155');
  const [orderAlerts, setOrderAlerts] = useState(true);
  const [stockAlerts, setStockAlerts] = useState(true);
  const [storeOpen, setStoreOpen] = useState(true);

  const handleSubmit = (e) => {
    e.preventDefault();
    showToast('Vendor settings and payout configuration saved!', 'success', 'Settings Saved');
  };

  return (
    <div className="bg-white dark:bg-slate-800/90 rounded-3xl border border-slate-200 dark:border-slate-700/80 p-6 sm:p-8 space-y-8 shadow-sm">
      <div className="pb-6 border-b border-slate-100 dark:border-slate-700">
        <h1 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2">
          <Settings size={22} className="text-primary-600" />
          <span>Vendor & Merchant Settings</span>
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
          Configure automated mall payout schedules, notifications, and boutique status.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Boutique Live Status */}
        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-700 flex items-center justify-between">
          <div className="space-y-0.5">
            <span className="font-bold text-xs text-slate-900 dark:text-white">Boutique Operational Status</span>
            <p className="text-[11px] text-slate-500">Allow mall shoppers to browse and purchase items from this boutique.</p>
          </div>
          <button
            type="button"
            onClick={() => setStoreOpen(!storeOpen)}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition ${
              storeOpen ? 'bg-emerald-600 text-white' : 'bg-rose-600 text-white'
            }`}
          >
            {storeOpen ? 'Store Open & Accepting Orders' : 'Temporarily Closed'}
          </button>
        </div>

        {/* Payout Banking Info */}
        <div className="space-y-4">
          <h3 className="font-extrabold text-sm text-slate-900 dark:text-white flex items-center gap-2">
            <CreditCard size={16} className="text-primary-600" />
            <span>Automated Payout Settlement Account</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
                Settlement Bank Name
              </label>
              <input
                type="text"
                required
                value={bankName}
                onChange={(e) => setBankName(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 dark:text-white outline-none focus:border-primary-500"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
                Account Number
              </label>
              <input
                type="text"
                required
                value={accountNumber}
                onChange={(e) => setAccountNumber(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 dark:text-white outline-none focus:border-primary-500"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
                Routing Transit Number
              </label>
              <input
                type="text"
                required
                value={routingNumber}
                onChange={(e) => setRoutingNumber(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 dark:text-white outline-none focus:border-primary-500"
              />
            </div>
          </div>
        </div>

        {/* Notifications */}
        <div className="space-y-3 pt-4 border-t border-slate-100 dark:border-slate-700">
          <h3 className="font-extrabold text-sm text-slate-900 dark:text-white flex items-center gap-2">
            <Bell size={16} className="text-primary-600" />
            <span>Alert Preferences</span>
          </h3>

          <div className="space-y-2 text-xs">
            <label className="flex items-center gap-3 cursor-pointer p-3 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-700">
              <input
                type="checkbox"
                checked={orderAlerts}
                onChange={(e) => setOrderAlerts(e.target.checked)}
                className="w-4 h-4 rounded text-primary-600 accent-primary-600"
              />
              <div>
                <span className="font-bold text-slate-900 dark:text-white block">Instant Order SMS & Notifications</span>
                <span className="text-[11px] text-slate-400">Receive immediate notifications whenever a customer purchases an item.</span>
              </div>
            </label>

            <label className="flex items-center gap-3 cursor-pointer p-3 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-700">
              <input
                type="checkbox"
                checked={stockAlerts}
                onChange={(e) => setStockAlerts(e.target.checked)}
                className="w-4 h-4 rounded text-primary-600 accent-primary-600"
              />
              <div>
                <span className="font-bold text-slate-900 dark:text-white block">Low Inventory Restock Warnings</span>
                <span className="text-[11px] text-slate-400">Alert merchant team when SKU stock drops below 5 units.</span>
              </div>
            </label>
          </div>
        </div>

        <button
          type="submit"
          className="bg-primary-600 hover:bg-primary-700 text-white font-bold py-3.5 px-8 rounded-xl transition shadow-lg flex items-center justify-center gap-2 text-xs"
        >
          <CheckCircle2 size={16} />
          <span>Save Vendor Configuration</span>
        </button>
      </form>
    </div>
  );
}
