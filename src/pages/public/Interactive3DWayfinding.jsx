import React, { useState } from 'react';
import {
  Navigation,
  MapPin,
  Clock,
  Footprints,
  Accessibility,
  ArrowRight,
  RotateCcw,
  Sparkles,
  Search,
  CheckCircle2,
  Share2,
  Download,
  Smartphone,
  Layers,
  ChevronRight,
  Building
} from 'lucide-react';
import MetricCard from '../../components/charts/MetricCard';
import Modal from '../../components/common/Modal';
import { useNotification } from '../../context/NotificationContext';
import digitalWayfindingService, { WAYFINDING_LOCATIONS } from '../../services/digitalWayfindingService';

export default function Interactive3DWayfinding() {
  const { showToast } = useNotification();

  const [locations] = useState(WAYFINDING_LOCATIONS);
  const [startLocId, setStartLocId] = useState('loc-entrance-north');
  const [endLocId, setEndLocId] = useState('loc-techhub');
  const [adaWheelchairOnly, setAdaWheelchairOnly] = useState(false);
  const [routeResult, setRouteResult] = useState(() =>
    digitalWayfindingService.calculateRoute('loc-entrance-north', 'loc-techhub', false)
  );

  const [showShareModal, setShowShareModal] = useState(false);
  const [phoneForSms, setPhoneForSms] = useState('');

  const handleCalculateRoute = () => {
    const res = digitalWayfindingService.calculateRoute(startLocId, endLocId, adaWheelchairOnly);
    setRouteResult(res);
    showToast(
      `Route calculated to ${res.endLocation.name}! Estimated: ${res.estimatedMinutes} min (${res.totalDistanceMeters}m).`,
      'success',
      'Navigation Active'
    );
  };

  const handleSwapLocations = () => {
    const currentStart = startLocId;
    const currentEnd = endLocId;
    setStartLocId(currentEnd);
    setEndLocId(currentStart);
    const res = digitalWayfindingService.calculateRoute(currentEnd, currentStart, adaWheelchairOnly);
    setRouteResult(res);
    showToast('Swapped origin and destination!', 'info', 'Route Inverted');
  };

  const handleToggleADA = () => {
    const nextAda = !adaWheelchairOnly;
    setAdaWheelchairOnly(nextAda);
    const res = digitalWayfindingService.calculateRoute(startLocId, endLocId, nextAda);
    setRouteResult(res);
    if (nextAda) {
      showToast('ADA Accessible Mode: Route re-planned using wide doorway elevators and zero stairs.', 'info', 'ADA Mode Active');
    } else {
      showToast('Standard Mode: Route re-planned using high-speed central escalators.', 'info', 'Standard Path Active');
    }
  };

  const handleSendToPhone = (e) => {
    e.preventDefault();
    setShowShareModal(false);
    showToast(`Turn-by-turn route link dispatched via SMS to ${phoneForSms || '+1 (555) 304-9988'}!`, 'success', 'Directions Sent');
  };

  return (
    <div className="space-y-7 bg-[#171717] text-[#F5F5F5]">
      {/* Top Banner */}
      <div className="rounded-2xl bg-[#242424] border border-[#383838] p-5 sm:p-6 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-xl bg-[#1C1C1C] border border-[#C9A227]/40 text-[#D4AF37]">
              <Navigation size={20} />
            </span>
            <span className="text-[10px] font-black uppercase tracking-wider text-[#D4AF37] bg-[#1C1C1C] px-2.5 py-0.5 rounded-full border border-[#C9A227]/30">
              Indoor Spatial GPS & Multi-Floor Routing
            </span>
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-[#F5F5F5]">
            Interactive Indoor 3D Wayfinding & Pathfinding
          </h1>
          <p className="text-xs text-[#888888] max-w-xl">
            Turn-by-turn indoor step navigation between 60+ boutiques, restaurants, amenities, and escalators with dedicated ADA wheelchair routing.
          </p>
        </div>

        <div className="flex items-center gap-2.5 flex-wrap">
          <button
            onClick={handleToggleADA}
            className={`px-4 py-2.5 rounded-xl font-bold text-xs transition flex items-center gap-1.5 ${
              adaWheelchairOnly
                ? 'bg-cyan-600 hover:bg-cyan-500 text-white shadow-md'
                : 'bg-[#1C1C1C] hover:bg-[#2B2B2B] text-[#B8B8B8] border border-[#383838]'
            }`}
          >
            <Accessibility size={14} />
            <span>{adaWheelchairOnly ? 'ADA Elevator Route (Active)' : 'Enable ADA Wheelchair Mode'}</span>
          </button>

          <button
            onClick={() => setShowShareModal(true)}
            className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#C9A227] to-[#D4AF37] hover:from-[#B38E1E] hover:to-[#C9A227] text-[#121212] font-black text-xs transition shadow-gold flex items-center gap-1.5"
          >
            <Smartphone size={14} />
            <span>Send Route to Phone</span>
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Walking Distance"
          value={`${routeResult.totalDistanceMeters} Meters`}
          change={`~${routeResult.stepCount} Steps`}
          icon={<Footprints size={18} />}
          color="emerald"
        />
        <MetricCard
          title="Estimated Walking Time"
          value={`${routeResult.estimatedMinutes} Minutes`}
          change="At 1.4 m/s Leisure Pace"
          icon={<Clock size={18} />}
          color="gold"
        />
        <MetricCard
          title="Origin & Level"
          value={routeResult.startLocation.floor}
          change={routeResult.startLocation.name}
          icon={<MapPin size={18} />}
          color="primary"
        />
        <MetricCard
          title="Destination & Level"
          value={routeResult.endLocation.floor}
          change={routeResult.endLocation.name}
          icon={<Building size={18} />}
          color="emerald"
        />
      </div>

      {/* Route Planner & Step-by-Step Instructions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Navigation Selector Controls */}
        <div className="lg:col-span-1 bg-[#242424] rounded-2xl border border-[#383838] p-5 space-y-4 shadow-sm flex flex-col justify-between">
          <div className="space-y-3">
            <h3 className="font-extrabold text-sm text-[#F5F5F5] flex items-center gap-2">
              <Navigation size={16} className="text-[#D4AF37]" />
              <span>Configure Wayfinding Route</span>
            </h3>

            <div>
              <label className="block text-[10px] font-bold text-[#888888] uppercase tracking-wider mb-1">
                Starting Location (Where You Are)
              </label>
              <select
                value={startLocId}
                onChange={(e) => setStartLocId(e.target.value)}
                className="w-full bg-[#1C1C1C] border border-[#383838] text-[#F5F5F5] p-2.5 rounded-xl text-xs outline-none"
              >
                {locations.map((loc) => (
                  <option key={loc.id} value={loc.id}>
                    [{loc.floor}] {loc.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex justify-center">
              <button
                onClick={handleSwapLocations}
                className="p-2 rounded-xl bg-[#1C1C1C] hover:bg-[#2B2B2B] text-[#D4AF37] border border-[#C9A227]/30 transition"
                title="Swap Starting Point and Destination"
              >
                <RotateCcw size={14} />
              </button>
            </div>

            <div>
              <label className="block text-[10px] font-bold text-[#888888] uppercase tracking-wider mb-1">
                Destination (Where You Want to Go)
              </label>
              <select
                value={endLocId}
                onChange={(e) => setEndLocId(e.target.value)}
                className="w-full bg-[#1C1C1C] border border-[#383838] text-[#F5F5F5] p-2.5 rounded-xl text-xs outline-none"
              >
                {locations.map((loc) => (
                  <option key={loc.id} value={loc.id}>
                    [{loc.floor}] {loc.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <button
            onClick={handleCalculateRoute}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-[#C9A227] to-[#D4AF37] hover:from-[#B38E1E] hover:to-[#C9A227] text-[#121212] font-black text-xs transition shadow-gold flex items-center justify-center gap-1.5"
          >
            <Navigation size={14} />
            <span>Compute Fastest Indoor Route</span>
          </button>
        </div>

        {/* Turn-by-Turn Instruction Cards */}
        <div className="lg:col-span-2 bg-[#242424] rounded-2xl border border-[#383838] p-5 space-y-4 shadow-sm">
          <div className="flex items-center justify-between pb-3 border-b border-[#333333]">
            <div>
              <h3 className="font-extrabold text-sm text-[#F5F5F5] flex items-center gap-2">
                <Footprints size={16} className="text-[#D4AF37]" />
                <span>Turn-by-Turn Walking Directions</span>
              </h3>
              <p className="text-[11px] text-[#888888]">
                {routeResult.turnByTurnSteps.length} Navigation Waypoints • {routeResult.adaAccessible ? 'Wheelchair Accessible Only' : 'Standard Escort Route'}
              </p>
            </div>

            <span className="text-xs font-black text-[#D4AF37] bg-[#1C1C1C] px-3 py-1 rounded-xl border border-[#C9A227]/30">
              {routeResult.totalDistanceMeters}m Total
            </span>
          </div>

          <div className="space-y-3">
            {routeResult.turnByTurnSteps.map((step) => (
              <div
                key={step.stepNumber}
                className="p-3.5 rounded-xl bg-[#1C1C1C] border border-[#333333] hover:border-[#C9A227]/40 flex items-start gap-3 transition text-xs"
              >
                <div className="w-6 h-6 rounded-full bg-[#242424] text-[#D4AF37] border border-[#C9A227]/40 flex items-center justify-center font-black text-[11px] shrink-0">
                  {step.stepNumber}
                </div>

                <div className="space-y-0.5 flex-1">
                  <p className="font-bold text-[#F5F5F5] leading-relaxed">{step.instruction}</p>
                  <span className="text-[10px] text-[#888888] block">Landmark: {step.landmark} (~{step.distanceMeters}m segment)</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Share Route Modal */}
      {showShareModal && (
        <Modal
          isOpen={showShareModal}
          onClose={() => setShowShareModal(false)}
          title="Send Turn-by-Turn Route to Mobile Device"
          size="sm"
        >
          <form onSubmit={handleSendToPhone} className="space-y-4 text-xs">
            <div>
              <label className="block text-[11px] font-bold text-[#F5F5F5] uppercase tracking-wider mb-1">
                Mobile Phone Number (SMS Link)
              </label>
              <input
                type="tel"
                required
                placeholder="+1 (555) 000-0000"
                value={phoneForSms}
                onChange={(e) => setPhoneForSms(e.target.value)}
                className="w-full bg-[#1C1C1C] border border-[#383838] text-[#F5F5F5] p-2.5 rounded-xl text-xs outline-none focus:border-[#C9A227]"
              />
            </div>

            <div className="p-3 rounded-xl bg-[#1C1C1C] border border-[#383838] text-[11px] text-[#888888]">
              You will receive an interactive mobile web view with live compass orientation and multi-floor GPS waypoints.
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowShareModal(false)}
                className="px-4 py-2 rounded-xl bg-[#1C1C1C] border border-[#383838] text-[#B8B8B8] font-bold text-xs"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#C9A227] to-[#D4AF37] text-[#121212] font-black text-xs transition shadow-gold"
              >
                Send SMS Link
              </button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
}
