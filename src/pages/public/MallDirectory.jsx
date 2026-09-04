import React from 'react';
import { Link } from 'react-router-dom';
import Breadcrumb from '../../components/common/Breadcrumb';
import InteractiveFloorMap from '../../components/mall/InteractiveFloorMap';
import { MapPin, Store, Clock, Phone, Layers, ShieldCheck, ArrowRight } from 'lucide-react';
import { useStoreData } from '../../context/StoreDataContext';

export default function MallDirectory() {
  const { floors, stores } = useStoreData();

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-12">
      <Breadcrumb items={[{ label: 'Mall Directory & Floor Plan' }]} />

      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-xl bg-primary-100 dark:bg-primary-950/80 text-primary-600 dark:text-primary-400">
              <MapPin size={20} />
            </span>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
              SmartMall Full Directory
            </h1>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Complete store listings, floor plans, and amenities organized level-by-level.
          </p>
        </div>
      </div>

      {/* Interactive Map Visualizer */}
      <InteractiveFloorMap />

      {/* Floor-by-Floor Complete Breakdown */}
      <div className="space-y-8 pt-6 border-t border-slate-200 dark:border-slate-800">
        <h2 className="text-2xl font-black text-slate-900 dark:text-white">
          Level by Level Mall Directory
        </h2>

        <div className="space-y-8">
          {floors.map((floor) => {
            const floorStores = stores.filter(
              s => s.floorNumber === floor.floorNumber || s.floor.toLowerCase().includes(floor.floorId.split('-')[1])
            );

            return (
              <div
                key={floor.floorId}
                className="bg-white dark:bg-slate-800/80 rounded-3xl border border-slate-200 dark:border-slate-700/80 p-6 sm:p-8 space-y-6 shadow-sm"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-100 dark:border-slate-700">
                  <div>
                    <h3 className="text-xl font-black text-slate-900 dark:text-white">
                      {floor.name}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      {floor.subtitle}
                    </p>
                  </div>
                  <span className="bg-primary-50 dark:bg-primary-950 text-primary-700 dark:text-primary-300 text-xs font-bold px-3 py-1 rounded-full border border-primary-200 dark:border-primary-800 self-start">
                    {floorStores.length} Stores on this Floor
                  </span>
                </div>

                {/* Stores Grid on This Floor */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {floorStores.map((st) => (
                    <Link
                      key={st.id}
                      to={`/stores/${st.id}`}
                      className="group p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/60 hover:bg-primary-50 dark:hover:bg-primary-950/40 border border-slate-200 dark:border-slate-700 transition flex items-center justify-between gap-3"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <img
                          src={st.logo}
                          alt={st.name}
                          className="w-10 h-10 rounded-xl object-cover border border-slate-200 dark:border-slate-700 shrink-0"
                        />
                        <div className="min-w-0">
                          <h4 className="font-bold text-xs text-slate-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 truncate">
                            {st.name}
                          </h4>
                          <span className="text-[10px] text-slate-400">{st.category}</span>
                        </div>
                      </div>

                      <div className="text-right shrink-0">
                        <span className="font-bold text-[11px] px-2 py-0.5 rounded-lg bg-white dark:bg-slate-800 text-primary-600 dark:text-primary-400 border border-slate-200 dark:border-slate-700 block mb-1">
                          {st.slotNumber}
                        </span>
                        <span className="text-[10px] text-emerald-600 font-semibold">● Open</span>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
