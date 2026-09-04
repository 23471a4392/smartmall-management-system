import React from 'react';
import Breadcrumb from '../../components/common/Breadcrumb';
import { ShieldCheck, Lock, Eye, FileText } from 'lucide-react';

export default function PrivacyPolicy() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-8">
      <Breadcrumb items={[{ label: 'Privacy Policy' }]} />

      <div className="space-y-3 pb-6 border-b border-slate-200 dark:border-slate-800">
        <h1 className="text-3xl font-black text-slate-900 dark:text-white">
          Privacy Policy & Data Protection
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Last Updated: September 2024 • SmartMall Metropolitan Plaza
        </p>
      </div>

      <div className="bg-white dark:bg-slate-800/80 rounded-3xl border border-slate-200 dark:border-slate-700/80 p-6 sm:p-8 space-y-6 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed shadow-sm">
        <section className="space-y-2">
          <h3 className="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
            <Lock size={16} className="text-primary-600" />
            <span>1. Information Collection & Local Storage</span>
          </h3>
          <p>
            SmartMall operates with a privacy-first architecture. User credentials, cart preferences, wishlist items, and session tokens are strictly stored locally within your browser's LocalStorage and SessionStorage. We do not sell or monetize personal browsing history.
          </p>
        </section>

        <section className="space-y-2">
          <h3 className="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
            <Eye size={16} className="text-primary-600" />
            <span>2. Parking & Telemetry Data</span>
          </h3>
          <p>
            Vehicle license plate numbers collected during live parking bay reservations are exclusively utilized for automated barrier gate clearance and wayfinding at our underground parking levels.
          </p>
        </section>

        <section className="space-y-2">
          <h3 className="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
            <ShieldCheck size={16} className="text-primary-600" />
            <span>3. Payment Simulation & Security</span>
          </h3>
          <p>
            All checkout payment methods on SmartMall are simulated for demonstration purposes. Real credit card credentials or bank account details are never stored or transmitted to external third-party payment gateways.
          </p>
        </section>
      </div>
    </div>
  );
}
