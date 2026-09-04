import React from 'react';
import Breadcrumb from '../../components/common/Breadcrumb';
import FoodCourtMenu from '../../components/mall/FoodCourtMenu';
import { Utensils, Sparkles, MapPin, Clock, ShieldCheck } from 'lucide-react';

export default function FoodCourt() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-10">
      <Breadcrumb items={[{ label: 'Food Court & Gourmet Dining' }]} />

      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-xl bg-amber-100 dark:bg-amber-950/80 text-amber-600 dark:text-amber-400">
              <Utensils size={20} />
            </span>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
              Grand Food Court & Dining Pavilion
            </h1>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Third Floor culinary destination featuring 8 authentic global restaurants, wood-fired trattorias, ramen bars, and table bookings.
          </p>
        </div>

        <span className="bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 font-bold text-xs px-3.5 py-1.5 rounded-full border border-amber-200 dark:border-amber-800">
          Open Daily: 11:00 AM – 11:30 PM
        </span>
      </div>

      {/* Food Court Component */}
      <FoodCourtMenu />
    </div>
  );
}
