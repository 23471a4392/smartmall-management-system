import React from 'react';
import { Car, Zap, RotateCcw, ShieldCheck, CheckCircle2 } from 'lucide-react';
import ParkingMap from '../../components/mall/ParkingMap';
import { useStoreData } from '../../context/StoreDataContext';
import { useNotification } from '../../context/NotificationContext';

export default function AdminParking() {
  const { parkingZones } = useStoreData();
  const { showToast } = useNotification();

  const totalSlots = parkingZones.reduce((acc, z) => acc + z.totalSlots, 0);
  const occupied = parkingZones.reduce((acc, z) => acc + z.occupiedSlots, 0);

  return (
    <div className="space-y-8">
      <div className="bg-white dark:bg-slate-800/90 rounded-3xl border border-slate-200 dark:border-slate-700/80 p-6 sm:p-8 space-y-2 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2">
              <Car size={22} className="text-purple-600" />
              <span>Smart Parking Telemetry & EV Charging Control</span>
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Live ultrasonic sensor monitoring across all 4 underground garage levels.
            </p>
          </div>

          <span className="bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 font-bold text-xs px-3.5 py-1.5 rounded-full border border-emerald-200 dark:border-emerald-800 self-start sm:self-center">
            {totalSlots - occupied} of {totalSlots} Bays Free ({occupied} Occupied)
          </span>
        </div>
      </div>

      <ParkingMap />
    </div>
  );
}
