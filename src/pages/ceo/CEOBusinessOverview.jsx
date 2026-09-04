import React from 'react';
import { Building2, Store, Users, MapPin, Award, CheckCircle2, TrendingUp } from 'lucide-react';
import MetricCard from '../../components/charts/MetricCard';
import { useStoreData } from '../../context/StoreDataContext';

export default function CEOBusinessOverview() {
  const { stores } = useStoreData();

  return (
    <div className="space-y-8">
      <div className="bg-white dark:bg-slate-800/90 rounded-3xl border border-slate-200 dark:border-slate-700/80 p-6 sm:p-8 space-y-2 shadow-sm">
        <h1 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2">
          <Building2 size={22} className="text-indigo-600" />
          <span>SmartMall Corporate & Asset Portfolio Overview</span>
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Executive portfolio summary covering 1.2 million sq.ft of prime commercial retail space.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Gross Leasable Area (GLA)"
          value="1,250,000 Sq.Ft"
          change="Across 4 Atrium Levels"
          icon={<Building2 size={20} />}
          color="primary"
        />
        <MetricCard
          title="Occupancy Tenancy Rate"
          value="98.4%"
          change="+1.8% vs last fiscal year"
          icon={<Store size={20} />}
          color="emerald"
        />
        <MetricCard
          title="Anchor Flagship Stores"
          value="6 International Anchors"
          change="Zara, Apple, CineMax, H&M"
          icon={<Award size={20} />}
          color="purple"
        />
        <MetricCard
          title="Valuation Cap Rate"
          value="6.8% Prime"
          change="Institutional Core Asset"
          icon={<TrendingUp size={20} />}
          color="blue"
        />
      </div>

      {/* Asset Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700/80 space-y-3 shadow-sm">
          <h3 className="font-extrabold text-sm text-slate-900 dark:text-white">Floor Zonation & Tenancy</h3>
          <div className="space-y-2 text-xs">
            <div className="flex justify-between py-1.5 border-b border-slate-100 dark:border-slate-800">
              <span className="text-slate-400">Ground Floor (L0):</span>
              <span className="font-bold text-slate-900 dark:text-white">Luxury & High Fashion (100% Leased)</span>
            </div>
            <div className="flex justify-between py-1.5 border-b border-slate-100 dark:border-slate-800">
              <span className="text-slate-400">First Floor (L1):</span>
              <span className="font-bold text-slate-900 dark:text-white">Electronics & Athleisure (98% Leased)</span>
            </div>
            <div className="flex justify-between py-1.5 border-b border-slate-100 dark:border-slate-800">
              <span className="text-slate-400">Second Floor (L2):</span>
              <span className="font-bold text-slate-900 dark:text-white">Home, Books & Kids (96% Leased)</span>
            </div>
            <div className="flex justify-between py-1.5">
              <span className="text-slate-400">Third Floor (L3):</span>
              <span className="font-bold text-slate-900 dark:text-white">Food Court & IMAX Multiplex (100%)</span>
            </div>
          </div>
        </div>

        <div className="p-6 rounded-3xl bg-white dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700/80 space-y-3 shadow-sm">
          <h3 className="font-extrabold text-sm text-slate-900 dark:text-white">Energy & Sustainability ESG</h3>
          <div className="space-y-2 text-xs">
            <div className="flex justify-between py-1.5 border-b border-slate-100 dark:border-slate-800">
              <span className="text-slate-400">LEED Platinum Rating:</span>
              <span className="font-bold text-emerald-600">Certified 2024</span>
            </div>
            <div className="flex justify-between py-1.5 border-b border-slate-100 dark:border-slate-800">
              <span className="text-slate-400">Solar Rooftop Generation:</span>
              <span className="font-bold text-slate-900 dark:text-white">1.8 Megawatts Clean Power</span>
            </div>
            <div className="flex justify-between py-1.5 border-b border-slate-100 dark:border-slate-800">
              <span className="text-slate-400">EV Rapid Chargers:</span>
              <span className="font-bold text-slate-900 dark:text-white">32 Charging Bays (Level -3)</span>
            </div>
            <div className="flex justify-between py-1.5">
              <span className="text-slate-400">Water Recycling:</span>
              <span className="font-bold text-emerald-600">85% Recycled Water for HVAC</span>
            </div>
          </div>
        </div>

        <div className="p-6 rounded-3xl bg-white dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700/80 space-y-3 shadow-sm">
          <h3 className="font-extrabold text-sm text-slate-900 dark:text-white">Parking & Infrastructure</h3>
          <div className="space-y-2 text-xs">
            <div className="flex justify-between py-1.5 border-b border-slate-100 dark:border-slate-800">
              <span className="text-slate-400">Total Garage Bays:</span>
              <span className="font-bold text-slate-900 dark:text-white">2,000 Covered Parking Bays</span>
            </div>
            <div className="flex justify-between py-1.5 border-b border-slate-100 dark:border-slate-800">
              <span className="text-slate-400">Automated FastTag Gate:</span>
              <span className="font-bold text-slate-900 dark:text-white">8 Barrier Portals</span>
            </div>
            <div className="flex justify-between py-1.5 border-b border-slate-100 dark:border-slate-800">
              <span className="text-slate-400">Security & CCTV:</span>
              <span className="font-bold text-slate-900 dark:text-white">450 4K AI Cameras</span>
            </div>
            <div className="flex justify-between py-1.5">
              <span className="text-slate-400">Average Daily Turnover:</span>
              <span className="font-bold text-indigo-600">4.2 Cars / Bay / Day</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
