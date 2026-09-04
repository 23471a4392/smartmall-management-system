import React from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  DollarSign,
  TrendingUp,
  ShoppingBag,
  Users,
  Clock,
  Calendar,
  Store,
  Package,
  Receipt,
  Tag,
  FileDown,
  BarChart3,
  Settings,
  LogOut,
  ShieldCheck
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useMallOperations } from '../../context/MallOperationsContext';

export default function ManagerLayout() {
  const { currentUser, logout } = useAuth();
  const { leaves, attendance } = useMallOperations();
  const navigate = useNavigate();

  const pendingLeaves = leaves.filter(l => l.status === 'Pending').length;

  const navItems = [
    { name: 'Dashboard', path: '/manager', icon: <LayoutDashboard size={17} />, end: true },
    { name: 'Financial Management', path: '/manager/financial', icon: <DollarSign size={17} /> },
    { name: 'Revenue', path: '/manager/revenue', icon: <TrendingUp size={17} /> },
    { name: 'Sales', path: '/manager/sales', icon: <ShoppingBag size={17} /> },
    { name: 'Employees', path: '/manager/employees', icon: <Users size={17} /> },
    { name: 'Attendance', path: '/manager/attendance', icon: <Clock size={17} /> },
    { name: 'Shifts & Roster', path: '/manager/shifts', icon: <Calendar size={17} />, badge: pendingLeaves > 0 ? `${pendingLeaves} Leaves` : null, badgeColor: 'bg-amber-500' },
    { name: 'Stores', path: '/manager/stores', icon: <Store size={17} /> },
    { name: 'Inventory', path: '/manager/inventory', icon: <Package size={17} /> },
    { name: 'Customers', path: '/manager/customers', icon: <Users size={17} /> },
    { name: 'Transactions', path: '/manager/transactions', icon: <Receipt size={17} /> },
    { name: 'Offers & Promos', path: '/manager/offers', icon: <Tag size={17} /> },
    { name: 'Reports', path: '/manager/reports', icon: <FileDown size={17} /> },
    { name: 'Analytics', path: '/manager/analytics', icon: <BarChart3 size={17} /> },
    { name: 'Settings', path: '/manager/settings', icon: <Settings size={17} /> }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Sidebar (3.5 Cols) */}
        <aside className="lg:col-span-3 space-y-5 sticky top-24">
          {/* Manager Identity Card */}
          <div className="bg-gradient-to-tr from-purple-950 via-slate-900 to-slate-950 text-white rounded-3xl border border-purple-800/40 p-5 shadow-lg space-y-3">
            <div className="flex items-center gap-3">
              <img
                src={currentUser?.avatar || 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80'}
                alt={currentUser?.name || 'Sarah Jenkins'}
                className="w-12 h-12 rounded-2xl object-cover ring-2 ring-purple-500/50 shrink-0"
              />
              <div className="min-w-0">
                <h3 className="font-extrabold text-sm text-white truncate">
                  {currentUser?.name || 'Sarah Jenkins'}
                </h3>
                <span className="text-[10px] font-bold text-purple-300 bg-purple-950/80 px-2 py-0.5 rounded-full border border-purple-700/60 block truncate mt-0.5">
                  Operations General Manager
                </span>
              </div>
            </div>

            <div className="pt-2 border-t border-purple-800/50 flex items-center justify-between text-[10px] text-slate-300">
              <span>Authority: Operations & Finance</span>
              <span className="text-emerald-400 font-bold">● Active Duty</span>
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
                  `flex items-center justify-between px-3.5 py-2.5 rounded-2xl text-xs font-bold transition ${
                    isActive
                      ? 'bg-purple-600 text-white shadow-md shadow-purple-600/20'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700/50'
                  }`
                }
              >
                <div className="flex items-center gap-3">
                  {item.icon}
                  <span className="truncate">{item.name}</span>
                </div>
                {item.badge && (
                  <span
                    className={`text-[10px] font-black px-2 py-0.2 rounded-full text-white ${
                      item.badgeColor || 'bg-purple-500'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </NavLink>
            ))}

            <div className="pt-2 border-t border-slate-100 dark:border-slate-700/60">
              <button
                type="button"
                onClick={() => {
                  logout();
                  navigate('/login');
                }}
                className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-2xl text-xs font-bold text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition"
              >
                <LogOut size={17} />
                <span>Logout</span>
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
