import React, { useState } from 'react';
import { Utensils, Clock, CheckCircle2, Play, AlertCircle, X, Search, Check } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useMallOperations } from '../../context/MallOperationsContext';
import { useStoreData } from '../../context/StoreDataContext';
import { useTheme } from '../../context/ThemeContext';
import { useNotification } from '../../context/NotificationContext';
import MetricCard from '../../components/charts/MetricCard';

export default function FoodCourtStaffDashboard() {
  const { currentUser } = useAuth();
  const { foodOrders, updateFoodOrderStatus } = useMallOperations();
  const { foodCourt } = useStoreData();
  const { formatPrice } = useTheme();
  const { showToast } = useNotification();

  const [activeTab, setActiveTab] = useState('all');

  const pendingCount = foodOrders.filter(o => o.status === 'Pending').length;
  const preparingCount = foodOrders.filter(o => o.status === 'Preparing').length;
  const readyCount = foodOrders.filter(o => o.status === 'Ready').length;
  const completedCount = foodOrders.filter(o => o.status === 'Completed').length;

  const filteredOrders = foodOrders.filter(o => {
    if (activeTab === 'all') return true;
    return o.status.toLowerCase() === activeTab.toLowerCase();
  });

  const handleStatusChange = (orderId, newStatus) => {
    updateFoodOrderStatus(orderId, newStatus);
    showToast(`Order #${orderId} marked as ${newStatus}!`, 'info');
  };

  return (
    <div className="space-y-8">
      {/* Header Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-amber-950 via-slate-900 to-orange-950 text-white p-6 sm:p-8 border border-amber-800/40 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-1">
          <span className="bg-amber-600 text-white text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider">
            Kitchen Display System (KDS)
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-white">
            Grand Food Court Kitchen Dispatcher
          </h1>
          <p className="text-xs text-slate-300">
            Station: <b>Level 3 Food Atrium Central KDS</b> • Lead Chef: <b>{currentUser?.name || 'Marco Rossi'}</b>
          </p>
        </div>

        <div className="bg-amber-600/30 border border-amber-500/40 px-4 py-2 rounded-2xl text-right">
          <span className="text-[10px] uppercase text-amber-200 font-bold block">Active Kitchen Queue</span>
          <span className="text-sm font-black text-white">{pendingCount + preparingCount} Active Tickets</span>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="New Pending Orders"
          value={`${pendingCount} Orders`}
          change="Awaiting Kitchen Acceptance"
          icon={<Clock size={20} />}
          color="amber"
        />
        <MetricCard
          title="In Kitchen Preparation"
          value={`${preparingCount} Cooking`}
          change="Wok, Grill & Woodfire"
          icon={<Utensils size={20} />}
          color="primary"
        />
        <MetricCard
          title="Ready on Pass (Pickup)"
          value={`${readyCount} Plated`}
          change="Customer Table Ready"
          icon={<CheckCircle2 size={20} />}
          color="emerald"
        />
        <MetricCard
          title="Total Completed Today"
          value={`${completedCount} Orders`}
          change="Fulfilled Dine-in & Takeaway"
          icon={<Check size={20} />}
          color="purple"
        />
      </div>

      {/* Order Status Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {['all', 'pending', 'preparing', 'ready', 'completed'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 rounded-xl text-xs font-bold uppercase transition ${
              activeTab === tab
                ? 'bg-amber-600 text-white shadow-md shadow-amber-600/20'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Live Kitchen Order Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredOrders.map((ord) => (
          <div
            key={ord.id}
            className="p-5 rounded-3xl bg-white dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700 space-y-4 shadow-sm flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-mono font-black text-amber-600 dark:text-amber-400 text-base">
                  #{ord.orderId || ord.id}
                </span>
                <span
                  className={`text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-full ${
                    ord.status === 'Completed'
                      ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                      : ord.status === 'Ready'
                      ? 'bg-purple-100 text-purple-800 dark:bg-purple-950 dark:text-purple-300'
                      : ord.status === 'Preparing'
                      ? 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300'
                      : 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                  }`}
                >
                  {ord.status}
                </span>
              </div>

              <div>
                <h4 className="font-extrabold text-sm text-slate-900 dark:text-white">{ord.restaurant}</h4>
                <span className="text-[11px] text-slate-400 font-medium">{ord.tableNumber} • {ord.orderType}</span>
              </div>

              {/* Items list */}
              <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1.5 text-xs">
                {ord.items.map((it, idx) => (
                  <div key={idx} className="flex justify-between font-medium">
                    <span className="text-slate-900 dark:text-white font-bold">{it.qty || 1}x {it.name}</span>
                    <span className="text-slate-500">{formatPrice(it.price * (it.qty || 1))}</span>
                  </div>
                ))}
              </div>

              <div className="flex justify-between text-xs font-black pt-1">
                <span className="text-slate-400">Total Order Amount:</span>
                <span className="text-slate-900 dark:text-white">{formatPrice(ord.total)}</span>
              </div>
            </div>

            {/* Actions */}
            <div className="pt-3 border-t border-slate-100 dark:border-slate-700/80 flex items-center justify-between gap-2">
              {ord.status === 'Pending' && (
                <button
                  onClick={() => handleStatusChange(ord.id, 'Preparing')}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 rounded-xl text-xs transition flex items-center justify-center gap-1.5 shadow-sm"
                >
                  <Play size={13} />
                  <span>Accept & Cook</span>
                </button>
              )}
              {ord.status === 'Preparing' && (
                <button
                  onClick={() => handleStatusChange(ord.id, 'Ready')}
                  className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-2 rounded-xl text-xs transition flex items-center justify-center gap-1.5 shadow-sm"
                >
                  <CheckCircle2 size={14} />
                  <span>Mark Ready for Pickup</span>
                </button>
              )}
              {ord.status === 'Ready' && (
                <button
                  onClick={() => handleStatusChange(ord.id, 'Completed')}
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2 rounded-xl text-xs transition flex items-center justify-center gap-1.5 shadow-sm"
                >
                  <Check size={14} />
                  <span>Complete & Handover</span>
                </button>
              )}
              {ord.status === 'Completed' && (
                <span className="w-full text-center text-xs font-bold text-emerald-600 py-1">Order Delivered ✓</span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
