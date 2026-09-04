import React, { useState } from 'react';
import { Layers, Store, MapPin, Eye, CheckCircle2 } from 'lucide-react';
import { useStoreData } from '../../context/StoreDataContext';
import InteractiveFloorMap from '../../components/mall/InteractiveFloorMap';

export default function AdminMallFloors() {
  const { floors, stores } = useStoreData();

  return (
    <div className="space-y-8">
      <div className="bg-white dark:bg-slate-800/90 rounded-3xl border border-slate-200 dark:border-slate-700/80 p-6 sm:p-8 space-y-2 shadow-sm">
        <h1 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2">
          <Layers size={22} className="text-purple-600" />
          <span>Interactive Floor Blueprints & Slot Allocations</span>
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Supervise physical retail slot coordinates, store leasing allocations, and emergency exits.
        </p>
      </div>

      <InteractiveFloorMap />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {floors.map((floor) => {
          const count = stores.filter(
            s => s.floorNumber === floor.floorNumber || s.floor.toLowerCase().includes(floor.floorId.split('-')[1])
          ).length;

          return (
            <div
              key={floor.floorId}
              className="p-5 rounded-3xl bg-white dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700/80 space-y-2 shadow-sm"
            >
              <span className="text-[10px] font-black uppercase text-purple-600 dark:text-purple-400 bg-purple-50 dark:bg-purple-950 px-2.5 py-0.5 rounded-full">
                Level {floor.floorNumber}
              </span>
              <h3 className="font-extrabold text-base text-slate-900 dark:text-white">{floor.name}</h3>
              <p className="text-xs text-slate-500 leading-relaxed">{floor.subtitle}</p>
              <div className="pt-2 border-t border-slate-100 dark:border-slate-700 flex justify-between items-center text-xs font-bold text-slate-700 dark:text-slate-300">
                <span>Leased Stores:</span>
                <span className="text-purple-600 dark:text-purple-400">{count} Active</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
