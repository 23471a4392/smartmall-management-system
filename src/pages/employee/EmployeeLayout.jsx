import React from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Clock,
  Calendar,
  Coffee,
  Store,
  DollarSign,
  CreditCard,
  Receipt,
  CheckSquare,
  Package,
  HelpCircle,
  Bell,
  User,
  LogOut,
  Sparkles,
  ShieldCheck
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useMallOperations } from '../../context/MallOperationsContext';
import { useNotification } from '../../context/NotificationContext';

export default function EmployeeLayout() {
  const { currentUser, logout } = useAuth();
  const { tasks, attendance } = useMallOperations();
  const { unreadCount } = useNotification();
  const navigate = useNavigate();

  const pendingTasksCount = tasks.filter(t => t.status !== 'Completed').length;
  const todayAttendance = attendance.find(a => a.employeeId === (currentUser?.id || 'usr-employee-john'));

  const navItems = [
    { name: 'Dashboard', path: '/employee', icon: <LayoutDashboard size={17} />, end: true },
    { name: 'Attendance', path: '/employee/attendance', icon: <Clock size={17} />, badge: todayAttendance?.status || 'Scheduled' },
    { name: 'Working Hours', path: '/employee/working-hours', icon: <Coffee size={17} /> },
    { name: 'Leaves', path: '/employee/leaves', icon: <Calendar size={17} /> },
    { name: 'My Counter', path: '/employee/counter', icon: <Store size={17} /> },
    { name: 'Sales', path: '/employee/sales', icon: <DollarSign size={17} /> },
    { name: 'Customer Payments', path: '/employee/payments', icon: <CreditCard size={17} /> },
    { name: 'Transactions', path: '/employee/transactions', icon: <Receipt size={17} /> },
    { name: 'Tasks', path: '/employee/tasks', icon: <CheckSquare size={17} />, badge: pendingTasksCount > 0 ? pendingTasksCount : null, badgeColor: 'bg-amber-500' },
    { name: 'Inventory', path: '/employee/inventory', icon: <Package size={17} /> },
    { name: 'Customer Assistance', path: '/employee/assistance', icon: <HelpCircle size={17} /> },
    { name: 'Notifications', path: '/employee/notifications', icon: <Bell size={17} />, badge: unreadCount > 0 ? unreadCount : null, badgeColor: 'bg-rose-500' },
    { name: 'Profile', path: '/employee/profile', icon: <User size={17} /> }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Sidebar (3.5 Cols) */}
        <aside className="lg:col-span-3 space-y-5 sticky top-24">
          {/* Employee Identity Card */}
          <div className="bg-gradient-to-tr from-slate-900 via-blue-950 to-slate-900 text-white rounded-3xl border border-blue-800/40 p-5 shadow-lg space-y-3">
            <div className="flex items-center gap-3">
              <img
                src={currentUser?.avatar || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80'}
                alt={currentUser?.name || 'John Miller'}
                className="w-12 h-12 rounded-2xl object-cover ring-2 ring-blue-500/50 shrink-0"
              />
              <div className="min-w-0">
                <h3 className="font-extrabold text-sm text-white truncate">
                  {currentUser?.name || 'John Miller'}
                </h3>
                <span className="text-[10px] font-bold text-blue-300 bg-blue-950/80 px-2 py-0.5 rounded-full border border-blue-700/60 block truncate mt-0.5">
                  {currentUser?.position || 'Counter Specialist'}
                </span>
              </div>
            </div>

            <div className="pt-2 border-t border-blue-800/50 flex items-center justify-between text-[10px] text-slate-300">
              <span>{currentUser?.storeName || 'Urban Fashion'}</span>
              <span className="text-emerald-400 font-bold">● {currentUser?.counterNumber || 'Counter 04'}</span>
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
                      ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700/50'
                  }`
                }
              >
                <div className="flex items-center gap-3">
                  {item.icon}
                  <span>{item.name}</span>
                </div>
                {item.badge && (
                  <span
                    className={`text-[10px] font-black px-2 py-0.2 rounded-full text-white ${
                      item.badgeColor || 'bg-blue-500'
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

        {/* Right Content (8.5 Cols) */}
        <main className="lg:col-span-9 min-w-0">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
