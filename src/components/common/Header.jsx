import React, { useState, useRef, useEffect, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Search,
  ShoppingBag,
  Heart,
  User,
  Bell,
  Sun,
  Moon,
  ChevronDown,
  Store,
  LogOut,
  Settings,
  ShieldCheck,
  Clock,
  Sparkles,
  LayoutDashboard
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { useNotification } from '../../context/NotificationContext';
import { useTheme } from '../../context/ThemeContext';
import { useStoreData } from '../../context/StoreDataContext';
import { useMallOperations } from '../../context/MallOperationsContext';
import EnterpriseNavigationModal from './EnterpriseNavigationModal';

export default function Header() {
  const { currentUser, isAuthenticated, logout, role } = useAuth();
  const { totalItemsCount, subtotal } = useCart();
  const { wishlistCount } = useWishlist();
  const { notifications, unreadCount, markAsRead, markAllAsRead } = useNotification();
  const {
    departmentNotifications,
    markDepartmentNotificationAsRead,
    markAllDepartmentNotificationsAsRead
  } = useMallOperations();
  const { darkMode, toggleDarkMode, currency, setCurrency, formatPrice } = useTheme();
  const { products, settings } = useStoreData();
  const navigate = useNavigate();

  const [searchQuery, setSearchQuery] = useState('');
  const [searchCategory, setSearchCategory] = useState('all');
  const [showSearchSuggestions, setShowSearchSuggestions] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showNotifMenu, setShowNotifMenu] = useState(false);
  const [showEnterpriseModal, setShowEnterpriseModal] = useState(false);

  // Role-aware active notifications list for the header bell
  const activeHeaderNotifs = useMemo(() => {
    if (!isAuthenticated) return notifications;

    if (role === 'customer') {
      const deptCust = departmentNotifications.filter(n => n.targetRole === 'customer');
      return [...deptCust, ...notifications];
    } else if (role === 'manager' || role === 'ceo') {
      return departmentNotifications.filter(
        n => n.targetRole === 'manager' || n.priority === 'High' || n.priority === 'Urgent'
      );
    } else {
      // Specialized department staff role
      return departmentNotifications.filter(n => n.targetRole === role || n.targetRole === 'all');
    }
  }, [isAuthenticated, role, departmentNotifications, notifications]);

  const activeHeaderUnreadCount = activeHeaderNotifs.filter(n => !n.isRead).length;

  const handleHeaderMarkAllRead = () => {
    markAllAsRead();
    if (role && role !== 'customer') {
      markAllDepartmentNotificationsAsRead(role);
    } else {
      markAllDepartmentNotificationsAsRead('customer');
    }
  };

  const handleHeaderNotifClick = (n) => {
    if (n.id && (n.id.startsWith('NOTIF-') || n.id.startsWith('MGR-'))) {
      markDepartmentNotificationAsRead(n.id);
    } else {
      markAsRead(n.id);
    }
    if (n.link) {
      navigate(n.link);
      setShowNotifMenu(false);
    }
  };

  const searchRef = useRef(null);
  const userMenuRef = useRef(null);
  const notifMenuRef = useRef(null);

  // Close menus on outside click
  useEffect(() => {
    function handleClickOutside(event) {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setShowSearchSuggestions(false);
      }
      if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
        setShowUserMenu(false);
      }
      if (notifMenuRef.current && !notifMenuRef.current.contains(event.target)) {
        setShowNotifMenu(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setShowSearchSuggestions(false);
      navigate(`/products?search=${encodeURIComponent(searchQuery.trim())}&category=${searchCategory}`);
    }
  };

  // Filter products for instant auto-complete suggestions
  const searchSuggestions = products
    .filter(p => {
      const matchesText = p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          p.brand.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCat = searchCategory === 'all' || p.category === searchCategory || p.categoryId === searchCategory;
      return matchesText && matchesCat;
    })
    .slice(0, 5);

  return (
    <header className="sticky top-0 z-40 bg-[#1C1C1C]/95 backdrop-blur-md border-b border-[#333333] transition-colors">
      {/* Top Announcement Bar - Deep Charcoal & Gold Accent */}
      <div className="bg-[#121212] text-[#B8B8B8] text-xs py-1 px-4 border-b border-[#282828]">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-1.5">
          {/* Announcement */}
          <div className="flex items-center gap-2 text-[#B8B8B8] truncate">
            <span className="bg-[#242424] text-[#D4AF37] font-bold px-2 py-0.5 rounded text-[10px] uppercase tracking-wider border border-[#C9A227]/30">
              Mall Announcement
            </span>
            <span className="truncate text-[11px] text-[#EDE7DA]">{settings.announcementBanner.text}</span>
          </div>

          {/* Utilities */}
          <div className="flex items-center gap-3 shrink-0">
            <div className="flex items-center gap-1.5 text-[#B8B8B8]">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
              <span className="text-[11px] font-medium text-[#B8B8B8]">Plaza Operational</span>
            </div>

            {/* Currency Selector */}
            <select
              value={currency}
              onChange={(e) => setCurrency(e.target.value)}
              className="bg-[#242424] text-[#EDE7DA] border border-[#383838] rounded px-1.5 py-0.5 text-[11px] outline-none cursor-pointer hover:bg-[#2B2B2B]"
            >
              <option value="USD">USD ($)</option>
              <option value="EUR">EUR (€)</option>
              <option value="GBP">GBP (£)</option>
              <option value="INR">INR (₹)</option>
            </select>

            {/* Dark Mode Toggle */}
            <button
              onClick={toggleDarkMode}
              className="p-1 rounded text-[#B8B8B8] hover:text-[#D4AF37] hover:bg-[#242424] transition"
              title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              {darkMode ? <Sun size={13} className="text-[#D4AF37]" /> : <Moon size={13} className="text-[#B8B8B8]" />}
            </button>
          </div>
        </div>
      </div>

      {/* Main Header Bar - Compact & Clean Single Row */}
      <div className="max-w-7xl mx-auto px-4 py-2 flex items-center justify-between gap-3 h-14">
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-2.5 shrink-0 group">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#171717] to-[#2B2B2B] border border-[#C9A227]/40 flex items-center justify-center text-[#D4AF37] shadow-sm group-hover:scale-105 transition transform">
            <Store size={20} className="text-[#D4AF37]" />
          </div>
          <div>
            <div className="flex items-center gap-1.5 leading-none">
              <span className="font-black text-lg tracking-tight text-[#F5F5F5]">
                SmartMall
              </span>
              <span className="text-[9px] uppercase font-bold tracking-wider px-1.5 py-0.5 bg-[#242424] text-[#D4AF37] rounded border border-[#C9A227]/30">
                Plaza
              </span>
            </div>
            <p className="text-[10px] text-[#B8B8B8] font-medium hidden sm:block mt-0.5">
              Multi-Store E-Commerce
            </p>
          </div>
        </Link>

        {/* Search Bar with Category Dropdown */}
        <div ref={searchRef} className="relative flex-1 max-w-xl hidden md:block">
          <form onSubmit={handleSearchSubmit} className="flex items-center">
            <div className="relative flex-1 flex items-center bg-[#242424] rounded-l-xl border border-r-0 border-[#383838] focus-within:border-[#C9A227]/50 transition h-9">
              <select
                value={searchCategory}
                onChange={(e) => setSearchCategory(e.target.value)}
                className="h-full bg-transparent border-r border-[#383838] text-xs text-[#B8B8B8] pl-2.5 pr-4 outline-none cursor-pointer shrink-0 font-medium"
              >
                <option value="all">All Categories</option>
                <option value="Fashion & Apparel">Fashion</option>
                <option value="Electronics & Gadgets">Electronics</option>
                <option value="Gourmet & Grocery">Grocery</option>
                <option value="Footwear & Shoes">Footwear</option>
                <option value="Beauty & Personal Care">Beauty</option>
                <option value="Home & Furniture">Furniture</option>
                <option value="Fine Jewellery">Jewellery</option>
                <option value="Sports & Fitness">Sports</option>
              </select>

              <input
                type="text"
                placeholder="Search stores, brands, products..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setShowSearchSuggestions(true);
                }}
                onFocus={() => setShowSearchSuggestions(true)}
                className="w-full bg-transparent px-3 text-xs text-[#F5F5F5] placeholder-[#777777] outline-none"
              />
            </div>

            <button
              type="submit"
              className="bg-gradient-to-r from-[#C9A227] to-[#D4AF37] hover:from-[#B38E1E] hover:to-[#C9A227] text-[#121212] px-4 h-9 rounded-r-xl font-bold text-xs flex items-center gap-1.5 transition shrink-0 shadow-gold"
            >
              <Search size={14} />
              <span>Search</span>
            </button>
          </form>

          {/* Autocomplete Suggestions Dropdown */}
          {showSearchSuggestions && searchQuery.trim().length > 1 && (
            <div className="absolute top-full left-0 right-0 mt-1.5 bg-[#242424] border border-[#383838] rounded-xl shadow-2xl z-50 overflow-hidden divide-y divide-[#333333]">
              <div className="p-2 text-[10px] font-semibold text-[#D4AF37] uppercase tracking-wider bg-[#1C1C1C]">
                Matching Products in Mall
              </div>
              {searchSuggestions.length > 0 ? (
                searchSuggestions.map((item) => (
                  <Link
                    key={item.id}
                    to={`/products/${item.id}`}
                    onClick={() => setShowSearchSuggestions(false)}
                    className="flex items-center gap-2.5 p-2 hover:bg-[#2B2B2B] transition group"
                  >
                    <img
                      src={item.images[0]}
                      alt={item.name}
                      className="w-8 h-8 rounded-lg object-cover bg-[#1C1C1C] shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-semibold text-[#F5F5F5] truncate group-hover:text-[#D4AF37]">
                        {item.name}
                      </p>
                      <div className="flex items-center gap-2 text-[11px] text-[#B8B8B8]">
                        <span>{item.store}</span>
                        <span>•</span>
                        <span className="text-[#D4AF37] font-bold">
                          {formatPrice(item.finalPrice)}
                        </span>
                      </div>
                    </div>
                  </Link>
                ))
              ) : (
                <div className="p-3 text-center text-xs text-[#B8B8B8]">
                  No direct matches found for "{searchQuery}".
                </div>
              )}
            </div>
          )}
        </div>

        {/* Action Buttons: Portals Directory, Notifications, Wishlist, Cart, Profile */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          {/* Quick Enterprise Hub Launcher */}
          <button
            onClick={() => setShowEnterpriseModal(true)}
            className="p-2 rounded-lg bg-[#242424] hover:bg-[#2B2B2B] text-[#D4AF37] border border-[#C9A227]/30 hover:border-[#D4AF37]/60 transition flex items-center gap-1.5 text-xs font-bold"
            title="Enterprise Mall Directory"
          >
            <LayoutDashboard size={15} />
            <span className="hidden md:inline text-[11px] tracking-wider uppercase">Portals</span>
          </button>

          {/* Notifications Dropdown */}
          <div ref={notifMenuRef} className="relative">
            <button
              onClick={() => setShowNotifMenu(!showNotifMenu)}
              className="p-2 rounded-lg bg-[#242424] hover:bg-[#2B2B2B] text-[#B8B8B8] hover:text-[#D4AF37] border border-[#333333] transition relative flex items-center justify-center"
              title="Notifications"
            >
              <Bell size={17} />
              {activeHeaderUnreadCount > 0 && (
                <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-[#C9A227] text-[#121212] text-[9px] font-black rounded-full flex items-center justify-center shadow-sm">
                  {activeHeaderUnreadCount}
                </span>
              )}
            </button>

            {showNotifMenu && (
              <div className="absolute right-0 mt-2 w-80 bg-[#242424] rounded-2xl shadow-2xl border border-[#383838] py-2 z-50 animate-slide-up">
                <div className="flex items-center justify-between px-3.5 py-2 border-b border-[#333333]">
                  <div className="flex items-center gap-1.5">
                    <h4 className="font-bold text-xs text-[#F5F5F5]">Notifications</h4>
                    {activeHeaderUnreadCount > 0 && (
                      <span className="bg-[#1C1C1C] text-[#D4AF37] border border-[#C9A227]/30 text-[10px] px-1.5 py-0.2 rounded-full font-semibold">
                        {activeHeaderUnreadCount} new
                      </span>
                    )}
                  </div>
                  {activeHeaderUnreadCount > 0 && (
                    <button
                      onClick={handleHeaderMarkAllRead}
                      className="text-[11px] text-[#D4AF37] hover:underline font-medium"
                    >
                      Mark all as read
                    </button>
                  )}
                </div>

                <div className="max-h-64 overflow-y-auto divide-y divide-[#2E2E2E]">
                  {activeHeaderNotifs.length > 0 ? (
                    activeHeaderNotifs.map((n) => (
                      <div
                        key={n.id}
                        onClick={() => handleHeaderNotifClick(n)}
                        className={`p-2.5 hover:bg-[#2B2B2B] transition cursor-pointer flex items-start gap-2.5 ${
                          !n.isRead ? 'bg-[#1C1C1C]/60' : ''
                        }`}
                      >
                        <div className="w-7 h-7 rounded-full bg-[#1C1C1C] border border-[#C9A227]/30 flex items-center justify-center shrink-0 text-[#D4AF37]">
                          <Sparkles size={13} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-1">
                            <p className="text-xs font-semibold text-[#F5F5F5] truncate">
                              {n.title}
                            </p>
                            {n.priority && (
                              <span className="text-[8px] font-black uppercase text-[#D4AF37] bg-[#1C1C1C] px-1 py-0.2 rounded shrink-0">
                                {n.priority}
                              </span>
                            )}
                          </div>
                          <p className="text-[11px] text-[#B8B8B8] line-clamp-2 mt-0.5">
                            {n.message}
                          </p>
                          <div className="flex items-center justify-between text-[9px] text-[#777777] mt-1">
                            <span>{n.module || 'Mall'}</span>
                            <span>{n.time}</span>
                          </div>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="p-4 text-center text-xs text-[#B8B8B8]">
                      No notifications yet.
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Wishlist Link */}
          <Link
            to="/customer/wishlist"
            className="p-2 rounded-lg bg-[#242424] hover:bg-[#2B2B2B] text-[#B8B8B8] hover:text-[#D4AF37] border border-[#333333] transition relative flex items-center justify-center"
            title="Saved Wishlist"
          >
            <Heart size={17} />
            {wishlistCount > 0 && (
              <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-rose-500 text-white text-[9px] font-black rounded-full flex items-center justify-center shadow-sm">
                {wishlistCount}
              </span>
            )}
          </Link>

          {/* Luxury Cart Button */}
          <Link
            to="/customer/cart"
            className="flex items-center gap-2 bg-[#242424] hover:bg-[#2B2B2B] text-[#F5F5F5] px-2.5 py-1.5 rounded-xl transition border border-[#383838] hover:border-[#C9A227]/40 shrink-0"
            title="Shopping Cart"
          >
            <ShoppingBag size={17} className="text-[#D4AF37] shrink-0" />
            <div className="hidden sm:flex flex-col text-left leading-tight">
              <span className="text-[9px] uppercase font-bold text-[#888888]">Cart</span>
              <span className="text-[11px] font-extrabold text-[#D4AF37]">
                {formatPrice(subtotal)}
              </span>
            </div>
            {totalItemsCount > 0 && (
              <span className="w-4 h-4 bg-[#C9A227] text-[#121212] text-[10px] font-black rounded-full flex items-center justify-center shadow-sm">
                {totalItemsCount}
              </span>
            )}
          </Link>

          {/* User Account / Profile Menu */}
          <div ref={userMenuRef} className="relative shrink-0">
            {isAuthenticated ? (
              <button
                onClick={() => setShowUserMenu(!showUserMenu)}
                className="flex items-center gap-2 p-1 rounded-xl bg-[#242424] hover:bg-[#2B2B2B] border border-[#383838] hover:border-[#C9A227]/40 transition"
              >
                <img
                  src={currentUser.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80'}
                  alt={currentUser.name}
                  className="w-7 h-7 rounded-lg object-cover ring-1 ring-[#C9A227]/40 shrink-0"
                />
                <div className="hidden lg:flex flex-col text-left leading-tight">
                  <span className="text-xs font-bold text-[#F5F5F5] truncate max-w-[90px]">
                    {currentUser.name.split(' ')[0]}
                  </span>
                  <span className="text-[9px] text-[#D4AF37] capitalize font-medium">
                    {currentUser.role?.replace('_', ' ')}
                  </span>
                </div>
                <ChevronDown size={12} className="text-[#888888] hidden sm:block" />
              </button>
            ) : (
              <div className="flex items-center gap-1.5">
                <Link
                  to="/login"
                  className="px-2.5 py-1 text-xs font-semibold text-[#B8B8B8] hover:text-[#F5F5F5] transition"
                >
                  Log In
                </Link>
                <Link
                  to="/register"
                  className="px-3 py-1.5 text-xs font-bold bg-gradient-to-r from-[#C9A227] to-[#D4AF37] text-[#121212] rounded-lg shadow-gold transition"
                >
                  Register
                </Link>
              </div>
            )}

            {/* User Dropdown */}
            {showUserMenu && isAuthenticated && (
              <div className="absolute right-0 mt-2 w-60 bg-[#242424] rounded-2xl shadow-2xl border border-[#383838] py-2 z-50 animate-slide-up">
                <div className="px-4 py-2.5 border-b border-[#333333]">
                  <p className="text-xs font-bold text-[#F5F5F5] truncate">
                    {currentUser.name}
                  </p>
                  <p className="text-[11px] text-[#888888] truncate">{currentUser.email}</p>
                  <div className="mt-1.5 inline-flex items-center gap-1 px-2 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider bg-[#1C1C1C] text-[#D4AF37] border border-[#C9A227]/30">
                    <ShieldCheck size={11} />
                    <span>Role: {currentUser.role?.replace('_', ' ')}</span>
                  </div>
                </div>

                <div className="py-1 text-xs">
                  {role === 'customer' && (
                    <>
                      <Link
                        to="/customer"
                        onClick={() => setShowUserMenu(false)}
                        className="flex items-center gap-2 px-3.5 py-2 text-[#EDE7DA] hover:bg-[#2B2B2B] hover:text-[#D4AF37]"
                      >
                        <LayoutDashboard size={14} className="text-[#D4AF37]" />
                        <span>Customer Dashboard</span>
                      </Link>
                      <Link
                        to="/customer/orders"
                        onClick={() => setShowUserMenu(false)}
                        className="flex items-center gap-2 px-3.5 py-2 text-[#EDE7DA] hover:bg-[#2B2B2B] hover:text-[#D4AF37]"
                      >
                        <ShoppingBag size={14} className="text-[#D4AF37]" />
                        <span>My Orders</span>
                      </Link>
                      <Link
                        to="/customer/profile"
                        onClick={() => setShowUserMenu(false)}
                        className="flex items-center gap-2 px-3.5 py-2 text-[#EDE7DA] hover:bg-[#2B2B2B] hover:text-[#D4AF37]"
                      >
                        <User size={14} className="text-[#D4AF37]" />
                        <span>Profile & Settings</span>
                      </Link>
                    </>
                  )}

                  {/* Department Staff Roles */}
                  {(role.includes('staff') || role === 'store_sales' || role === 'cashier' || role === 'employee') && (
                    <>
                      <Link
                        to={
                          role === 'cashier' ? '/staff/cashier' :
                          role === 'parking_staff' ? '/staff/parking' :
                          role === 'foodcourt_staff' ? '/staff/foodcourt' :
                          role === 'cinema_staff' ? '/staff/cinema' :
                          role === 'event_staff' ? '/staff/event' :
                          role === 'inventory_staff' ? '/staff/inventory' :
                          role === 'housekeeping_staff' ? '/staff/housekeeping' :
                          role === 'maintenance_staff' ? '/staff/maintenance' :
                          role === 'security_staff' ? '/staff/security' :
                          role === 'support_staff' ? '/staff/support' :
                          '/staff/store'
                        }
                        onClick={() => setShowUserMenu(false)}
                        className="flex items-center gap-2 px-3.5 py-2 text-[#EDE7DA] hover:bg-[#2B2B2B] hover:text-[#D4AF37]"
                      >
                        <LayoutDashboard size={14} className="text-[#D4AF37]" />
                        <span>Department Staff Terminal</span>
                      </Link>
                      <Link
                        to="/"
                        onClick={() => setShowUserMenu(false)}
                        className="flex items-center gap-2 px-3.5 py-2 text-[#EDE7DA] hover:bg-[#2B2B2B] hover:text-[#D4AF37]"
                      >
                        <Store size={14} className="text-[#D4AF37]" />
                        <span>Browse Mall Portal</span>
                      </Link>
                    </>
                  )}

                  {(role === 'manager' || role === 'admin') && (
                    <>
                      <Link
                        to="/manager"
                        onClick={() => setShowUserMenu(false)}
                        className="flex items-center gap-2 px-3.5 py-2 text-[#EDE7DA] hover:bg-[#2B2B2B] hover:text-[#D4AF37]"
                      >
                        <LayoutDashboard size={14} className="text-[#D4AF37]" />
                        <span>Manager Operations</span>
                      </Link>
                      <Link
                        to="/manager/revenue"
                        onClick={() => setShowUserMenu(false)}
                        className="flex items-center gap-2 px-3.5 py-2 text-[#EDE7DA] hover:bg-[#2B2B2B] hover:text-[#D4AF37]"
                      >
                        <ShieldCheck size={14} className="text-[#D4AF37]" />
                        <span>Revenue & Finances</span>
                      </Link>
                    </>
                  )}

                  {role === 'ceo' && (
                    <>
                      <Link
                        to="/ceo"
                        onClick={() => setShowUserMenu(false)}
                        className="flex items-center gap-2 px-3.5 py-2 text-[#EDE7DA] hover:bg-[#2B2B2B] hover:text-[#D4AF37]"
                      >
                        <LayoutDashboard size={14} className="text-[#D4AF37]" />
                        <span>CEO Business Portal</span>
                      </Link>
                      <Link
                        to="/ceo/financial"
                        onClick={() => setShowUserMenu(false)}
                        className="flex items-center gap-2 px-3.5 py-2 text-[#EDE7DA] hover:bg-[#2B2B2B] hover:text-[#D4AF37]"
                      >
                        <ShieldCheck size={14} className="text-[#D4AF37]" />
                        <span>Financial Performance</span>
                      </Link>
                    </>
                  )}
                </div>

                <div className="pt-1 border-t border-[#333333]">
                  <button
                    onClick={() => {
                      logout();
                      setShowUserMenu(false);
                      navigate('/login');
                    }}
                    className="w-full flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-rose-400 hover:bg-rose-950/20 transition"
                  >
                    <LogOut size={14} />
                    <span>Sign Out</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <EnterpriseNavigationModal
        isOpen={showEnterpriseModal}
        onClose={() => setShowEnterpriseModal(false)}
      />
    </header>
  );
}
