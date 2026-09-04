import React from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Building2,
  DollarSign,
  TrendingUp,
  Scale,
  Store,
  Users,
  PieChart,
  ShoppingBag,
  LineChart,
  FileDown,
  Sparkles,
  Settings,
  LogOut,
  ShieldCheck
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export default function CEOLayout() {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();

  const navItems = [
    { name: 'Executive Dashboard', path: '/ceo', icon: <LayoutDashboard size={17} />, end: true },
    { name: 'Business Overview', path: '/ceo/business', icon: <Building2 size={17} /> },
    { name: 'Financial Performance', path: '/ceo/financial', icon: <DollarSign size={17} /> },
    { name: 'Revenue Analytics', path: '/ceo/revenue', icon: <TrendingUp size={17} /> },
    { name: 'Profit & Loss', path: '/ceo/profit-loss', icon: <Scale size={17} /> },
    { name: 'Store Performance', path: '/ceo/store-performance', icon: <Store size={17} /> },
    { name: 'Employee Performance', path: '/ceo/employee-performance', icon: <Users size={17} /> },
    { name: 'Customer Analytics', path: '/ceo/customer-analytics', icon: <PieChart size={17} /> },
    { name: 'Sales Analytics', path: '/ceo/sales-analytics', icon: <ShoppingBag size={17} /> },
    { name: 'Growth Analytics', path: '/ceo/growth', icon: <LineChart size={17} /> },
    { name: 'Executive Reports', path: '/ceo/reports', icon: <FileDown size={17} /> },
    { name: 'Strategic Insights', path: '/ceo/strategic', icon: <Sparkles size={17} />, badge: 'AI Intel', badgeColor: 'bg-indigo-600' },
    { name: 'Corporate Governance', path: '/ceo/settings', icon: <Settings size={17} /> }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Sidebar (3.5 Cols) */}
        <aside className="lg:col-span-3 space-y-5 sticky top-24">
          {/* Executive Identity Card */}
          <div className="bg-gradient-to-tr from-slate-950 via-indigo-950 to-slate-950 text-white rounded-3xl border border-indigo-700/50 p-5 shadow-2xl space-y-3">
            <div className="flex items-center gap-3">
              <img
                src={currentUser?.avatar || 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=200&q=80'}
                alt={currentUser?.name || 'Robert Sterling'}
                className="w-12 h-12 rounded-2xl object-cover ring-2 ring-indigo-400/60 shrink-0"
              />
              <div className="min-w-0">
                <h3 className="font-extrabold text-sm text-white truncate">
                  {currentUser?.name || 'Robert Sterling'}
                </h3>
                <span className="text-[10px] font-black text-indigo-300 bg-indigo-950/90 px-2 py-0.5 rounded-full border border-indigo-600/70 block truncate mt-0.5 uppercase tracking-wider">
                  Chief Executive Officer (CEO)
                </span>
              </div>
            </div>

            <div className="pt-2 border-t border-indigo-800/60 flex items-center justify-between text-[10px] text-slate-300">
              <span>SmartMall Global Holdings</span>
              <span className="text-amber-400 font-black">★ Executive Chair</span>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="bg-white dark:bg-slate-800/90 rounded-3xl border border-slate-200 dark:border-slate-700/80 p-3 shadow-sm space-y-1 max-h-[70vh] overflow-y-auto">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.end}
                className={({ isActive }) =>
                  `flex items-center justify-between px-3.5 py-2.5 rounded-2xl text-xs font-bold transition ${
                    isActive
                      ? 'bg-gradient-to-r from-indigo-600 to-indigo-700 text-white shadow-md shadow-indigo-600/30'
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
                      item.badgeColor || 'bg-indigo-600'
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
