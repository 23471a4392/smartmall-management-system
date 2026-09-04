import React from 'react';
import Breadcrumb from '../../components/common/Breadcrumb';
import ParkingMap from '../../components/mall/ParkingMap';
import { Car, Zap, ShieldCheck, Clock, Navigation, CheckCircle2 } from 'lucide-react';

export default function Parking() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-10">
      <Breadcrumb items={[{ label: 'Live Parking Telemetry' }]} />

      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-xl bg-emerald-100 dark:bg-emerald-950/80 text-emerald-600 dark:text-emerald-400">
              <Car size={20} />
            </span>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
              SmartMall Parking & EV Charging Hub
            </h1>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Real-time ultrasonic bay vacancy sensors across 4 covered underground levels. Reserve bays prior to arrival.
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs">
          <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 font-bold border border-emerald-200 dark:border-emerald-800">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
            <span>Real-time Telemetry Live</span>
          </span>
        </div>
      </div>

      {/* Interactive Parking Component */}
      <ParkingMap />

      {/* Parking Guidelines & Info */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 border-t border-slate-200 dark:border-slate-800">
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/80 space-y-2 shadow-sm">
          <div className="w-10 h-10 rounded-xl bg-primary-100 dark:bg-primary-950 text-primary-600 dark:text-primary-400 flex items-center justify-center font-bold">
            <ShieldCheck size={20} />
          </div>
          <h3 className="font-bold text-sm text-slate-900 dark:text-white">Automated Plate Recognition</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
            Barrier gates open automatically when you approach with a valid SmartMall digital reservation pass.
          </p>
        </div>

        <div className="p-6 rounded-3xl bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/80 space-y-2 shadow-sm">
          <div className="w-10 h-10 rounded-xl bg-purple-100 dark:bg-purple-950 text-purple-600 dark:text-purple-400 flex items-center justify-center font-bold">
            <Zap size={20} />
          </div>
          <h3 className="font-bold text-sm text-slate-900 dark:text-white">350kW DC Ultra-Fast EV Corridors</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
            Zone D is equipped with 40 ultra-fast charging bays supporting CCS & NACS connectors. 30 minutes free for mall patrons.
          </p>
        </div>

        <div className="p-6 rounded-3xl bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/80 space-y-2 shadow-sm">
          <div className="w-10 h-10 rounded-xl bg-amber-100 dark:bg-amber-950 text-amber-600 dark:text-amber-400 flex items-center justify-center font-bold">
            <Clock size={20} />
          </div>
          <h3 className="font-bold text-sm text-slate-900 dark:text-white">Executive Valet Concierge</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
            Drop off your vehicle at Grand Gate A and retrieve it at any time with digital valet ticketing.
          </p>
        </div>
      </div>
    </div>
  );
}
