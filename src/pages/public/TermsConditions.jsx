import React from 'react';
import Breadcrumb from '../../components/common/Breadcrumb';
import { FileText, CheckCircle2, ShieldCheck } from 'lucide-react';

export default function TermsConditions() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-8">
      <Breadcrumb items={[{ label: 'Terms & Conditions' }]} />

      <div className="space-y-3 pb-6 border-b border-slate-200 dark:border-slate-800">
        <h1 className="text-3xl font-black text-slate-900 dark:text-white">
          Terms & Conditions of Service
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Last Updated: September 2024 • SmartMall Plaza Operating Regulations
        </p>
      </div>

      <div className="bg-white dark:bg-slate-800/80 rounded-3xl border border-slate-200 dark:border-slate-700/80 p-6 sm:p-8 space-y-6 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed shadow-sm">
        <section className="space-y-2">
          <h3 className="font-bold text-base text-slate-900 dark:text-white">
            1. Acceptance of Terms
          </h3>
          <p>
            By accessing or shopping through the SmartMall digital platform and visiting our physical retail property, you agree to comply with all operational regulations, parking policies, and terms outlined herein.
          </p>
        </section>

        <section className="space-y-2">
          <h3 className="font-bold text-base text-slate-900 dark:text-white">
            2. Multi-Store Boutique Orders & In-Mall Pickups
          </h3>
          <p>
            Orders placed across multiple boutique stores are prepared by individual verified merchants. In-mall pickups must be collected within 7 days of receiving the SmartLockers readiness PIN.
          </p>
        </section>

        <section className="space-y-2">
          <h3 className="font-bold text-base text-slate-900 dark:text-white">
            3. 30-Day Guarantee & Returns
          </h3>
          <p>
            Eligible products in original packaging with intact brand tags may be returned at any customer concierge desk across Levels Ground through 3 within 30 days of purchase for a full refund.
          </p>
        </section>
      </div>
    </div>
  );
}
