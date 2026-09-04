import React, { useState } from 'react';
import { Settings, Building, Percent, Truck, ShieldCheck, CheckCircle2, RotateCcw } from 'lucide-react';
import { useStoreData } from '../../context/StoreDataContext';
import { useNotification } from '../../context/NotificationContext';

export default function AdminWebsiteSettings() {
  const { settings, updateSettings, resetToDefaults } = useStoreData();
  const { showToast } = useNotification();

  const [mallName, setMallName] = useState(settings?.mallName || 'SmartMall Metropolitan Plaza');
  const [address, setAddress] = useState(settings?.address || '1000 Luxury Boulevard, Metro City, CA 90210');
  const [phone, setPhone] = useState(settings?.contactPhone || '+1 (800) 555-MALL');
  const [email, setEmail] = useState(settings?.contactEmail || 'concierge@smartmall.com');
  const [hours, setHours] = useState(settings?.openingHours || 'Mon-Sat: 10:00 AM - 10:00 PM | Sun: 11:00 AM - 8:00 PM');
  const [taxRate, setTaxRate] = useState(settings?.taxRate || 8);
  const [standardDeliveryFee, setStandardDeliveryFee] = useState(settings?.standardDeliveryFee || 4.99);
  const [expressDeliveryFee, setExpressDeliveryFee] = useState(settings?.expressDeliveryFee || 9.99);
  const [freeShippingThreshold, setFreeShippingThreshold] = useState(settings?.freeShippingThreshold || 75);

  const handleSubmit = (e) => {
    e.preventDefault();
    updateSettings({
      mallName: mallName.trim(),
      address: address.trim(),
      contactPhone: phone.trim(),
      contactEmail: email.trim(),
      openingHours: hours.trim(),
      taxRate: parseFloat(taxRate),
      standardDeliveryFee: parseFloat(standardDeliveryFee),
      expressDeliveryFee: parseFloat(expressDeliveryFee),
      freeShippingThreshold: parseFloat(freeShippingThreshold)
    });
    showToast('Plaza operating settings saved successfully!', 'success', 'Settings Updated');
  };

  const handleResetData = () => {
    resetToDefaults();
    showToast('Reset entire SmartMall database back to initial state!', 'info', 'Database Restored');
  };

  return (
    <div className="bg-white dark:bg-slate-800/90 rounded-3xl border border-slate-200 dark:border-slate-700/80 p-6 sm:p-8 space-y-8 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100 dark:border-slate-700">
        <div>
          <h1 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2">
            <Settings size={22} className="text-purple-600" />
            <span>Mall Property & E-Commerce Global Settings</span>
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Configure metadata, concierge contacts, sales tax percentages, and fulfillment rates.
          </p>
        </div>

        <button
          type="button"
          onClick={handleResetData}
          className="bg-amber-100 hover:bg-amber-200 dark:bg-amber-950/60 dark:hover:bg-amber-900/60 text-amber-800 dark:text-amber-300 font-bold text-xs px-4 py-2.5 rounded-xl transition flex items-center gap-1.5 self-start sm:self-center border border-amber-300 dark:border-amber-800"
        >
          <RotateCcw size={14} />
          <span>Restore Default Database</span>
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Mall Information */}
        <div className="space-y-4">
          <h3 className="font-extrabold text-sm text-slate-900 dark:text-white flex items-center gap-2">
            <Building size={16} className="text-purple-600" />
            <span>Plaza Identity & Concierge Information</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
                Mall Name
              </label>
              <input
                type="text"
                required
                value={mallName}
                onChange={(e) => setMallName(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 dark:text-white outline-none focus:border-purple-500"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
                Concierge Email
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 dark:text-white outline-none focus:border-purple-500"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
                Physical Street Address
              </label>
              <input
                type="text"
                required
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 dark:text-white outline-none focus:border-purple-500"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
                Customer Support Phone
              </label>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 dark:text-white outline-none focus:border-purple-500"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
                Operating Schedule
              </label>
              <input
                type="text"
                required
                value={hours}
                onChange={(e) => setHours(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 dark:text-white outline-none focus:border-purple-500"
              />
            </div>
          </div>
        </div>

        {/* Financial & Delivery Parameters */}
        <div className="space-y-4 pt-4 border-t border-slate-100 dark:border-slate-700">
          <h3 className="font-extrabold text-sm text-slate-900 dark:text-white flex items-center gap-2">
            <Percent size={16} className="text-purple-600" />
            <span>Taxes & Delivery Pricing Policy</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
            <div>
              <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
                Sales Tax Rate (%)
              </label>
              <input
                type="number"
                step="0.1"
                required
                value={taxRate}
                onChange={(e) => setTaxRate(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 dark:text-white outline-none focus:border-purple-500"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
                Standard Shipping ($)
              </label>
              <input
                type="number"
                step="0.01"
                required
                value={standardDeliveryFee}
                onChange={(e) => setStandardDeliveryFee(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 dark:text-white outline-none focus:border-purple-500"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
                Express Rapid Fee ($)
              </label>
              <input
                type="number"
                step="0.01"
                required
                value={expressDeliveryFee}
                onChange={(e) => setExpressDeliveryFee(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 dark:text-white outline-none focus:border-purple-500"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
                Free Shipping Threshold ($)
              </label>
              <input
                type="number"
                required
                value={freeShippingThreshold}
                onChange={(e) => setFreeShippingThreshold(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 dark:text-white outline-none focus:border-purple-500"
              />
            </div>
          </div>
        </div>

        <button
          type="submit"
          className="bg-purple-600 hover:bg-purple-700 text-white font-bold py-3.5 px-8 rounded-xl transition shadow-lg flex items-center justify-center gap-2 text-xs"
        >
          <CheckCircle2 size={16} />
          <span>Save Global Plaza Settings</span>
        </button>
      </form>
    </div>
  );
}
