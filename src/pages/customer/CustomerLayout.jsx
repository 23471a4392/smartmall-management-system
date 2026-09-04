import React from 'react';
import { NavLink, Outlet, Link, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Store,
  Grid,
  Package,
  Tag,
  Heart,
  ShoppingBag,
  FileText,
  CreditCard,
  Car,
  Utensils,
  Film,
  Calendar,
  ShieldCheck,
  User,
  Bell,
  LogOut,
  Sparkles
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { useNotification } from '../../context/NotificationContext';

export default function CustomerLayout() {
  const { currentUser, logout } = useAuth();
  const { totalItemsCount } = useCart();
  const { wishlistCount } = useWishlist();
  const { unreadCount } = useNotification();
  const navigate = useNavigate();

  const navItems = [
    { name: 'Dashboard', path: '/customer', icon: <LayoutDashboard size={17} />, end: true },
    { name: 'Stores', path: '/stores', icon: <Store size={17} /> },
    { name: 'Categories', path: '/categories', icon: <Grid size={17} /> },
    { name: 'Products', path: '/products', icon: <Package size={17} /> },
    { name: 'Offers & Deals', path: '/offers', icon: <Tag size={17} /> },
    {
      name: 'Wishlist',
      path: '/customer/wishlist',
      icon: <Heart size={17} />,
      badge: wishlistCount > 0 ? wishlistCount : null
    },
    {
      name: 'Cart',
      path: '/customer/cart',
      icon: <ShoppingBag size={17} />,
      badge: totalItemsCount > 0 ? totalItemsCount : null
    },
    { name: 'Orders', path: '/customer/orders', icon: <FileText size={17} /> },
    { name: 'Payments', path: '/customer/payments', icon: <CreditCard size={17} /> },
    { name: 'Parking', path: '/customer/parking', icon: <Car size={17} /> },
    { name: 'Food Court', path: '/customer/food-court', icon: <Utensils size={17} /> },
    { name: 'Entertainment', path: '/customer/entertainment', icon: <Film size={17} /> },
    { name: 'Events', path: '/customer/events', icon: <Calendar size={17} /> },
    { name: 'Mall Services', path: '/customer/services', icon: <ShieldCheck size={17} /> },
    { name: 'Profile', path: '/customer/profile', icon: <User size={17} /> },
    {
      name: 'Notifications',
      path: '/customer/notifications',
      icon: <Bell size={17} />,
      badge: unreadCount > 0 ? unreadCount : null,
      badgeColor: 'bg-rose-500'
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Sidebar (3.5 Cols) */}
        <aside className="lg:col-span-3 space-y-5 sticky top-24">
          {/* User Profile Summary Card */}
          <div className="bg-white dark:bg-slate-800/90 rounded-3xl border border-slate-200 dark:border-slate-700/80 p-5 shadow-sm space-y-4">
            <div className="flex items-center gap-3.5">
              <img
                src={currentUser?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80'}
                alt={currentUser?.name || 'Customer'}
                className="w-12 h-12 rounded-2xl object-cover ring-2 ring-primary-500/30"
              />
              <div className="min-w-0">
                <h3 className="font-extrabold text-sm text-slate-900 dark:text-white truncate">
                  {currentUser?.name || 'Alice Jenkins'}
                </h3>
                <p className="text-[11px] text-slate-400 truncate">{currentUser?.email || 'customer.alice@gmail.com'}</p>
                <div className="mt-1 flex items-center gap-1 text-[10px] text-primary-600 dark:text-primary-400 font-bold">
                  <Sparkles size={11} />
                  <span>VIP Customer ({currentUser?.loyaltyPoints || 1850} Pts)</span>
                </div>
              </div>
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
                      ? 'bg-primary-600 text-white shadow-md shadow-primary-600/20'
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
                      item.badgeColor || 'bg-primary-500'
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

        {/* Right Content Area (8.5 Cols) */}
        <main className="lg:col-span-9 min-w-0">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
