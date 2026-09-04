import React from 'react';
import { NavLink, Outlet, Link, useNavigate } from 'react-router-dom';
import {
  ShieldAlert,
  LayoutDashboard,
  Users,
  Store,
  Package,
  Grid,
  ShoppingBag,
  CreditCard,
  Tag,
  Calendar,
  Layers,
  Car,
  Bell,
  FileDown,
  BarChart3,
  ScrollText,
  ShieldCheck,
  Settings,
  LogOut,
  Sparkles,
  RotateCcw
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useStoreData } from '../../context/StoreDataContext';
import { useOrder } from '../../context/OrderContext';
import { useNotification } from '../../context/NotificationContext';

export default function AdminLayout() {
  const { currentUser, logout } = useAuth();
  const { resetToDefaults } = useStoreData();
  const { orders } = useOrder();
  const { showToast } = useNotification();
  const navigate = useNavigate();

  const navItems = [
    { name: 'Dashboard', path: '/admin', icon: <LayoutDashboard size={17} />, end: true },
    { name: 'Customers', path: '/admin/customers', icon: <Users size={17} /> },
    { name: 'Vendors & Merchants', path: '/admin/vendors', icon: <Store size={17} /> },
    { name: 'Mall Stores', path: '/admin/stores', icon: <Store size={17} /> },
    { name: 'Products Catalog', path: '/admin/products', icon: <Package size={17} /> },
    { name: 'Categories', path: '/admin/categories', icon: <Grid size={17} /> },
    { name: 'Orders & Deliveries', path: '/admin/orders', icon: <ShoppingBag size={17} />, badge: orders.length },
    { name: 'Payments & Revenue', path: '/admin/payments', icon: <CreditCard size={17} /> },
    { name: 'Coupons & Vouchers', path: '/admin/coupons', icon: <Tag size={17} /> },
    { name: 'Promotions & Offers', path: '/admin/offers', icon: <Tag size={17} /> },
    { name: 'Mall Events Calendar', path: '/admin/events', icon: <Calendar size={17} /> },
    { name: 'Floor Directory Map', path: '/admin/floors', icon: <Layers size={17} /> },
    { name: 'Parking Management', path: '/admin/parking', icon: <Car size={17} /> },
    { name: 'Broadcast Alerts', path: '/admin/notifications', icon: <Bell size={17} /> },
    { name: 'Reports & CSV Export', path: '/admin/reports', icon: <FileDown size={17} /> },
    { name: 'Analytics & KPIs', path: '/admin/analytics', icon: <BarChart3 size={17} /> },
    { name: 'System Audit Logs', path: '/admin/audit-logs', icon: <ScrollText size={17} /> },
    { name: 'Roles & Security', path: '/admin/roles', icon: <ShieldCheck size={17} /> },
    { name: 'Mall System Settings', path: '/admin/settings', icon: <Settings size={17} /> }
  ];

  const handleFactoryReset = () => {
    resetToDefaults();
    showToast('Factory database reset applied! Reloading all mock stores & products.', 'info', 'Database Reset');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Admin Sidebar (3.5 Cols) */}
        <aside className="lg:col-span-3 space-y-5 sticky top-24">
          {/* Admin Identity Card */}
          <div className="bg-gradient-to-tr from-purple-950 via-slate-900 to-slate-950 text-white rounded-3xl border border-purple-800/40 p-5 shadow-lg space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-purple-600 text-white flex items-center justify-center font-black text-base shadow-md shadow-purple-500/30">
                ADM
              </div>
              <div className="min-w-0">
                <h3 className="font-extrabold text-sm text-white truncate">
                  {currentUser?.name || 'Eleanor Vance'}
                </h3>
                <span className="text-[10px] font-bold text-purple-400 bg-purple-950/80 px-2 py-0.5 rounded-full border border-purple-800">
                  Mall Executive Admin
                </span>
              </div>
            </div>

            <div className="pt-2 border-t border-purple-800/50 flex items-center justify-between text-[10px] text-slate-300">
              <span>Access: Full Superadmin</span>
              <span className="text-emerald-400 font-bold">● System Operational</span>
            </div>
          </div>

          {/* Nav List */}
          <div className="bg-white dark:bg-slate-800/90 rounded-3xl border border-slate-200 dark:border-slate-700/80 p-3 shadow-sm space-y-1 max-h-[70vh] overflow-y-auto">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.end}
                className={({ isActive }) =>
                  `flex items-center justify-between px-3 py-2 rounded-2xl text-xs font-bold transition ${
                    isActive
                      ? 'bg-purple-600 text-white shadow-md shadow-purple-600/20'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700/50'
                  }`
                }
              >
                <div className="flex items-center gap-2.5">
                  {item.icon}
                  <span className="truncate">{item.name}</span>
                </div>
                {item.badge && (
                  <span className="text-[10px] font-black px-1.5 py-0.2 rounded-full bg-slate-700 text-white">
                    {item.badge}
                  </span>
                )}
              </NavLink>
            ))}

            <div className="pt-2 border-t border-slate-100 dark:border-slate-700/60 space-y-1">
              <button
                type="button"
                onClick={handleFactoryReset}
                className="w-full flex items-center gap-2.5 px-3 py-2 rounded-2xl text-xs font-bold text-amber-600 dark:text-amber-400 hover:bg-amber-50 dark:hover:bg-amber-950/40 transition"
              >
                <RotateCcw size={16} />
                <span>Reset Database</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  logout();
                  navigate('/login');
                }}
                className="w-full flex items-center gap-2.5 px-3 py-2 rounded-2xl text-xs font-bold text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition"
              >
                <LogOut size={16} />
                <span>Sign Out</span>
              </button>
            </div>
          </div>
        </aside>

        {/* Right Main Content (8.5 Cols) */}
        <main className="lg:col-span-9 min-w-0">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
