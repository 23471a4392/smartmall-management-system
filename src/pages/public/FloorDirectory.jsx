import React from 'react';
import Breadcrumb from '../../components/common/Breadcrumb';
import InteractiveFloorMap from '../../components/mall/InteractiveFloorMap';
import { Layers, MapPin, Sparkles, Navigation } from 'lucide-react';

export default function FloorDirectory() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
      <Breadcrumb items={[{ label: 'Interactive Floor Directory' }]} />

      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-xl bg-primary-100 dark:bg-primary-950/80 text-primary-600 dark:text-primary-400">
              <Layers size={20} />
            </span>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
              Mall Floor Plans & Wayfinding
            </h1>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Navigate all 4 retail levels with our interactive digital blueprint. Click any store bay to inspect details.
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs">
          <span className="bg-primary-50 dark:bg-primary-950/60 text-primary-700 dark:text-primary-300 font-bold px-3 py-1.5 rounded-full border border-primary-200 dark:border-primary-800 flex items-center gap-1.5">
            <Navigation size={14} />
            <span>Interactive Wayfinding Active</span>
          </span>
        </div>
      </div>

      <InteractiveFloorMap />
    </div>
  );
}
