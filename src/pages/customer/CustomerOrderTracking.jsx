import React from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  Truck,
  CheckCircle2,
  Clock,
  MapPin,
  Phone,
  MessageSquare,
  ShieldCheck,
  Package,
  Store,
  Navigation,
  ArrowRight,
  Play
} from 'lucide-react';
import { useOrder } from '../../context/OrderContext';
import { useNotification } from '../../context/NotificationContext';
import EmptyState from '../../components/common/EmptyState';
import Breadcrumb from '../../components/common/Breadcrumb';

export default function CustomerOrderTracking() {
  const { orderId } = useParams();
  const { getOrderById, updateOrderStatus } = useOrder();
  const { showToast } = useNotification();

  const order = getOrderById(orderId);

  if (!order) {
    return (
      <div className="bg-white dark:bg-slate-800/90 rounded-3xl p-8 text-center space-y-4">
        <EmptyState
          icon="orders"
          title="Order Not Found"
          description="Could not locate tracking information for this order."
          actionText="Back to Orders"
          actionLink="/customer/orders"
        />
      </div>
    );
  }

  const stages = [
    'Placed',
    'Confirmed',
    'Processing',
    'Packed',
    'Shipped',
    'Out for Delivery',
    'Delivered'
  ];

  const currentStageIndex = stages.findIndex(
    s => s.toLowerCase() === (order.status || '').toLowerCase()
  );

  const handleAdvanceStatus = () => {
    if (currentStageIndex < stages.length - 1) {
      const nextStatus = stages[currentStageIndex + 1];
      updateOrderStatus(order.id, nextStatus);
      showToast(`Order status advanced to "${nextStatus}"!`, 'info', 'Pipeline Simulator');
    }
  };

  return (
    <div className="bg-white dark:bg-slate-800/90 rounded-3xl border border-slate-200 dark:border-slate-700/80 p-6 sm:p-8 space-y-8 shadow-sm">
      {/* Top Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100 dark:border-slate-700">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-xl bg-primary-100 dark:bg-primary-950 text-primary-600 dark:text-primary-400">
              <Truck size={18} />
            </span>
            <h1 className="text-xl font-black text-slate-900 dark:text-white">
              Live Delivery & Courier Tracking
            </h1>
          </div>
          <p className="text-xs text-slate-400">
            Order #{order.orderNumber || order.id} • Carrier: <b>SmartMall Rapid Fleet</b>
          </p>
        </div>

        {/* Status simulator advance button for testing */}
        {currentStageIndex < stages.length - 1 && order.status !== 'Cancelled' && (
          <button
            onClick={handleAdvanceStatus}
            className="px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 text-xs font-bold text-slate-800 dark:text-slate-200 transition flex items-center gap-1.5 self-start sm:self-center"
            title="Simulate courier pipeline transition"
          >
            <Play size={13} className="text-primary-600" />
            <span>Simulate Next Stage ({stages[currentStageIndex + 1]})</span>
          </button>
        )}
      </div>

      {/* 7-Stage Pipeline Visualizer */}
      <div className="space-y-4">
        <h3 className="font-bold text-xs uppercase tracking-wider text-slate-400">
          Fulfillment Timeline & Status Progress
        </h3>

        <div className="relative">
          {/* Timeline Bar */}
          <div className="hidden md:block absolute top-1/2 left-4 right-4 h-1 bg-slate-200 dark:bg-slate-700 -translate-y-1/2 z-0" />
          <div
            className="hidden md:block absolute top-1/2 left-4 h-1 bg-primary-600 -translate-y-1/2 z-0 transition-all duration-500"
            style={{
              width: `${(Math.max(0, currentStageIndex) / (stages.length - 1)) * 92}%`
            }}
          />

          <div className="grid grid-cols-2 md:grid-cols-7 gap-3 relative z-10">
            {stages.map((stage, idx) => {
              const isPast = idx < currentStageIndex;
              const isCurrent = idx === currentStageIndex;
              const isFuture = idx > currentStageIndex;

              return (
                <div
                  key={stage}
                  className={`p-3 rounded-2xl border text-center space-y-1.5 transition ${
                    isCurrent
                      ? 'bg-primary-600 text-white border-primary-600 shadow-lg shadow-primary-600/25 ring-2 ring-primary-500/30'
                      : isPast
                      ? 'bg-primary-50 dark:bg-primary-950/40 border-primary-300 dark:border-primary-800 text-primary-800 dark:text-primary-300'
                      : 'bg-white dark:bg-slate-900/60 border-slate-200 dark:border-slate-800 text-slate-400'
                  }`}
                >
                  <div
                    className={`w-6 h-6 rounded-full mx-auto flex items-center justify-center text-[10px] font-black ${
                      isCurrent
                        ? 'bg-white text-primary-600 animate-pulse'
                        : isPast
                        ? 'bg-primary-600 text-white'
                        : 'bg-slate-200 dark:bg-slate-700 text-slate-500'
                    }`}
                  >
                    {isPast ? <CheckCircle2 size={14} /> : idx + 1}
                  </div>
                  <p className="text-[11px] font-bold leading-tight truncate">{stage}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Simulated Live GPS Map View */}
      <div className="space-y-3">
        <h3 className="font-bold text-xs uppercase tracking-wider text-slate-400">
          Courier Live GPS Telemetry
        </h3>

        <div className="relative h-64 sm:h-80 rounded-3xl overflow-hidden bg-slate-950 border border-slate-800 flex items-center justify-center shadow-inner">
          {/* Map Background grid */}
          <div
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
              backgroundSize: '24px 24px'
            }}
          />

          {/* Road Path SVG simulation */}
          <svg className="absolute inset-0 w-full h-full stroke-primary-500/40" fill="none" strokeWidth="3">
            <path d="M 60 220 Q 200 80, 450 160 T 800 120" strokeDasharray="6 6" />
          </svg>

          {/* Mall Origin Pin */}
          <div className="absolute left-16 bottom-14 flex items-center gap-2 bg-slate-900/90 border border-slate-700 text-white px-3 py-1.5 rounded-2xl shadow-xl text-xs">
            <Store size={14} className="text-primary-400" />
            <span>SmartMall Central Hub</span>
          </div>

          {/* Destination Pin */}
          <div className="absolute right-16 top-16 flex items-center gap-2 bg-slate-900/90 border border-slate-700 text-white px-3 py-1.5 rounded-2xl shadow-xl text-xs">
            <MapPin size={14} className="text-emerald-400" />
            <span>Delivery: {order.shippingAddress?.city || 'Metro City'}</span>
          </div>

          {/* Active Courier Pin */}
          <div className="relative z-10 flex flex-col items-center animate-bounce-slow">
            <div className="w-12 h-12 rounded-2xl bg-primary-600 text-white flex items-center justify-center shadow-2xl shadow-primary-500/50 ring-4 ring-primary-400/30">
              <Truck size={22} />
            </div>
            <span className="bg-slate-900 text-white font-bold text-[10px] px-2.5 py-0.5 rounded-full mt-1.5 border border-slate-700">
              Courier In-Transit
            </span>
          </div>
        </div>
      </div>

      {/* Driver Contact & Delivery Details */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-700 text-xs space-y-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img
              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80"
              alt="Driver"
              className="w-12 h-12 rounded-2xl object-cover ring-2 ring-primary-500"
            />
            <div>
              <p className="font-bold text-slate-900 dark:text-white">Marcus Vance</p>
              <p className="text-[11px] text-slate-400">Assigned Mall Courier • Rating: ★ 4.9</p>
              <span className="text-[10px] text-emerald-600 font-bold">Toyota Prius Hybrid • Bay #82</span>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              onClick={() => showToast('Calling courier concierge: +1 (555) 019-2834', 'info')}
              className="p-2 rounded-xl bg-primary-600 text-white hover:bg-primary-700 transition"
              title="Call Driver"
            >
              <Phone size={15} />
            </button>
            <button
              onClick={() => showToast('Chat session initialized with Marcus.', 'info')}
              className="p-2 rounded-xl bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-white hover:bg-slate-300 transition"
              title="Message Driver"
            >
              <MessageSquare size={15} />
            </button>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-700 text-xs space-y-1.5 flex flex-col justify-center">
          <div className="flex justify-between font-bold text-slate-900 dark:text-white">
            <span>Estimated Arrival Time:</span>
            <span className="text-emerald-600">Today by 4:30 PM</span>
          </div>
          <p className="text-slate-500">Destination: {order.shippingAddress?.street}, {order.shippingAddress?.city}</p>
          <p className="text-[11px] text-slate-400">Tracking Pin: <b>#SM-GPS-74829</b></p>
        </div>
      </div>
    </div>
  );
}
