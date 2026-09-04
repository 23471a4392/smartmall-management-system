import React from 'react';
import { NavLink, Outlet, Link, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Store,
  Package,
  PlusCircle,
  Boxes,
  ShoppingBag,
  Star,
  Tag,
  BarChart3,
  FileDown,
  Settings,
  LogOut,
  MapPin,
  Sparkles
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useStoreData } from '../../context/StoreDataContext';
import { useOrder } from '../../context/OrderContext';

export default function VendorLayout() {
  const { currentUser, logout } = useAuth();
  const { stores, products } = useStoreData();
  const { orders } = useOrder();
  const navigate = useNavigate();

  const vendorStore = stores.find(s => s.id === currentUser?.storeId || s.vendorId === currentUser?.id) || stores[0];

  const vendorProducts = products.filter(
    p => p.storeId === vendorStore?.id || p.store === vendorStore?.name
  );

  const vendorOrders = orders.filter(o =>
    o.items.some(i => i.storeId === vendorStore?.id || i.store === vendorStore?.name)
  );

  const pendingOrders = vendorOrders.filter(o => ['Placed', 'Confirmed', 'Processing'].includes(o.status));

  const navItems = [
    { name: 'Dashboard', path: '/vendor', icon: <LayoutDashboard size={17} />, end: true },
    { name: 'Store Profile', path: '/vendor/store-profile', icon: <Store size={17} /> },
    {
      name: 'Product Catalog',
      path: '/vendor/products',
      icon: <Package size={17} />,
      badge: vendorProducts.length
    },
    { name: 'Add New Product', path: '/vendor/products/add', icon: <PlusCircle size={17} /> },
    { name: 'Inventory & Stock', path: '/vendor/inventory', icon: <Boxes size={17} /> },
    {
      name: 'Orders & Fulfillment',
      path: '/vendor/orders',
      icon: <ShoppingBag size={17} />,
      badge: pendingOrders.length > 0 ? pendingOrders.length : null,
      badgeColor: 'bg-emerald-600'
    },
    { name: 'Customer Reviews', path: '/vendor/reviews', icon: <Star size={17} /> },
    { name: 'Promotions & Offers', path: '/vendor/offers', icon: <Tag size={17} /> },
    { name: 'Sales Analytics', path: '/vendor/analytics', icon: <BarChart3 size={17} /> },
    { name: 'Reports & Export', path: '/vendor/reports', icon: <FileDown size={17} /> },
    { name: 'Vendor Settings', path: '/vendor/settings', icon: <Settings size={17} /> }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Sidebar (3.5 Cols) */}
        <aside className="lg:col-span-3 space-y-5 sticky top-24">
          {/* Store Info Card */}
          <div className="bg-white dark:bg-slate-800/90 rounded-3xl border border-slate-200 dark:border-slate-700/80 p-5 shadow-sm space-y-3">
            <div className="flex items-center gap-3">
              <img
                src={vendorStore?.logo || 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=200&q=80'}
                alt={vendorStore?.name || 'Store'}
                className="w-12 h-12 rounded-2xl object-cover ring-2 ring-primary-500/30 shrink-0"
              />
              <div className="min-w-0">
                <h3 className="font-extrabold text-sm text-slate-900 dark:text-white truncate">
                  {vendorStore?.name || 'Apex Electronics'}
                </h3>
                <div className="flex items-center gap-1 text-[11px] text-slate-400 truncate">
                  <MapPin size={11} className="text-primary-500" />
                  <span>Slot {vendorStore?.slotNumber || 'G-101'} • {vendorStore?.floor || 'Ground'}</span>
                </div>
              </div>
            </div>

            <div className="pt-2 border-t border-slate-100 dark:border-slate-700/60 flex items-center justify-between text-[11px]">
              <span className="text-slate-500">Merchant: <b>{currentUser?.name || 'Marcus Vance'}</b></span>
              <span className="text-emerald-600 font-bold">● Active Vendor</span>
            </div>
          </div>

          {/* Nav List */}
          <div className="bg-white dark:bg-slate-800/90 rounded-3xl border border-slate-200 dark:border-slate-700/80 p-3 shadow-sm space-y-1">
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
                      item.badgeColor || 'bg-slate-700 dark:bg-slate-600'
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
                <span>Vendor Logout</span>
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
