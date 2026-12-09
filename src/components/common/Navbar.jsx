import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import {
  Menu,
  X,
  ChevronDown,
  Sparkles,
  Store,
  MapPin,
  Car,
  Utensils,
  Film,
  Calendar,
  Tag,
  Grid,
  HelpCircle,
  Clock,
  Shirt,
  Smartphone,
  ShoppingBag,
  Footprints,
  Heart,
  Home,
  Dumbbell,
  BookOpen,
  Gem,
  Watch
} from 'lucide-react';
import { useStoreData } from '../../context/StoreDataContext';

export default function Navbar() {
  const { categories } = useStoreData();
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [showCategoryMegaMenu, setShowCategoryMegaMenu] = useState(false);

  const iconMap = {
    Shirt: <Shirt size={13} />,
    Smartphone: <Smartphone size={13} />,
    ShoppingBag: <ShoppingBag size={13} />,
    Footprints: <Footprints size={13} />,
    Sparkles: <Sparkles size={13} />,
    Home: <Home size={13} />,
    Dumbbell: <Dumbbell size={13} />,
    BookOpen: <BookOpen size={13} />,
    Gem: <Gem size={13} />,
    Watch: <Watch size={13} />
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Stores', path: '/stores' },
    { name: 'Categories', path: '/categories' },
    { name: 'Products', path: '/products' },
    { name: 'Offers & Deals', path: '/offers', badge: '50% Off' },
    { name: '3D Wayfinding', path: '/wayfinding', badge: 'New' },
    { name: 'AI Concierge', path: '/concierge-ai' },
    { name: 'Gift Cards', path: '/gift-cards' },
    { name: 'Cinema & IMAX', path: '/cinema' },
    { name: 'Floor Directory', path: '/floor-directory' },
    { name: 'Parking', path: '/parking', isLive: true },
    { name: 'Food Court', path: '/food-court' },
    { name: 'Events', path: '/events' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' }
  ];

  return (
    <nav aria-label="Main navigation" className="bg-[#121212] text-[#F5F5F5] text-xs font-medium border-b border-[#282828] relative z-30">
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between gap-3 h-10">
        {/* Left: Compact Browse Categories Button - Luxury Charcoal & Gold Accent */}
        <div className="relative shrink-0">
          <button
            type="button"
            aria-expanded={showCategoryMegaMenu}
            aria-haspopup="true"
            onMouseEnter={() => setShowCategoryMegaMenu(true)}
            onClick={() => setShowCategoryMegaMenu(!showCategoryMegaMenu)}
            className="flex items-center gap-1.5 bg-[#242424] hover:bg-[#2B2B2B] text-[#F5F5F5] hover:text-[#D4AF37] px-2.5 py-1.5 rounded-lg font-semibold transition tracking-wider uppercase text-[10px] border border-[#C9A227]/30 hover:border-[#D4AF37]/60"
          >
            <Grid size={13} className="text-[#D4AF37]" />
            <span>Browse Categories</span>
            <ChevronDown size={11} className={`transition transform text-[#888888] ${showCategoryMegaMenu ? 'rotate-180 text-[#D4AF37]' : ''}`} />
          </button>

          {/* Mega Menu Dropdown */}
          {showCategoryMegaMenu && (
            <div
              onMouseLeave={() => setShowCategoryMegaMenu(false)}
              className="absolute top-full left-0 w-[720px] bg-[#1C1C1C] text-[#F5F5F5] rounded-b-2xl shadow-2xl border border-[#383838] p-5 z-50 animate-slide-up grid grid-cols-3 gap-5"
            >
              {categories.slice(0, 9).map((cat) => (
                <div key={cat.id} className="space-y-1.5">
                  <Link
                    to={`/products?category=${encodeURIComponent(cat.name)}`}
                    onClick={() => setShowCategoryMegaMenu(false)}
                    className="flex items-center gap-2 font-bold text-xs text-[#F5F5F5] hover:text-[#D4AF37] group transition"
                  >
                    <div className="w-6 h-6 rounded bg-[#242424] text-[#D4AF37] border border-[#333333] flex items-center justify-center shrink-0 group-hover:border-[#C9A227]/50">
                      {iconMap[cat.icon] || <ShoppingBag size={12} />}
                    </div>
                    <span className="group-hover:underline">{cat.name}</span>
                  </Link>
                  <ul className="space-y-0.5 pl-8 text-[11px] text-[#888888]">
                    {(cat.subcategories || []).slice(0, 3).map((sub, idx) => (
                      <li key={idx}>
                        <Link
                          to={`/products?category=${encodeURIComponent(cat.name)}&sub=${encodeURIComponent(sub)}`}
                          onClick={() => setShowCategoryMegaMenu(false)}
                          className="hover:text-[#D4AF37] hover:underline transition block truncate"
                        >
                          {sub}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
              <div className="col-span-3 pt-2.5 border-t border-[#2B2B2B] flex items-center justify-between text-xs">
                <span className="text-[11px] text-[#888888]">Explore all 16 departments across 4 floors</span>
                <Link
                  to="/categories"
                  onClick={() => setShowCategoryMegaMenu(false)}
                  className="text-xs font-bold text-[#D4AF37] hover:underline flex items-center gap-1"
                >
                  <span>View All Categories</span>
                  <span>→</span>
                </Link>
              </div>
            </div>
          )}
        </div>

        {/* Center: Desktop Navigation Links - Charcoal with Gold Indicator */}
        <div className="hidden xl:flex items-center gap-0.5 overflow-x-auto py-1">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `px-2.5 py-1 text-[11px] font-medium transition flex items-center gap-1 whitespace-nowrap rounded-md ${
                  isActive
                    ? 'text-[#D4AF37] font-bold bg-[#242424] border-b-2 border-[#C9A227] shadow-inner'
                    : 'text-[#B8B8B8] hover:text-[#F5F5F5] hover:bg-[#242424]/60'
                }`
              }
            >
              <span>{link.name}</span>
              {link.badge && (
                <span className="bg-gradient-to-r from-[#C9A227] to-[#D4AF37] text-[#121212] text-[9px] font-black px-1.5 py-0.2 rounded-full uppercase leading-none">
                  {link.badge}
                </span>
              )}
              {link.isLive && (
                <span className="flex h-1.5 w-1.5 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#D4AF37] opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[#C9A227]"></span>
                </span>
              )}
            </NavLink>
          ))}
        </div>

        {/* Right: Live Mall Hours & Mall Guide */}
        <div className="hidden lg:flex items-center gap-2.5 text-[#B8B8B8] text-[11px] shrink-0 pl-1">
          <div className="flex items-center gap-1.5 whitespace-nowrap text-[#B8B8B8]">
            <Clock size={12} className="text-[#D4AF37] shrink-0" />
            <span>Open Today: 10:00 AM – 10:00 PM</span>
          </div>
          <span className="text-[#383838] select-none">|</span>
          <Link
            to="/mall-directory"
            className="text-[#D4AF37] hover:text-[#F5F5F5] font-semibold hover:underline flex items-center gap-1 whitespace-nowrap shrink-0"
          >
            <MapPin size={12} className="text-[#D4AF37] shrink-0" />
            <span>Mall Guide</span>
          </Link>
        </div>

        {/* Mobile Hamburger Button */}
        <div className="xl:hidden flex items-center py-1">
          <button
            type="button"
            aria-label={showMobileMenu ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={showMobileMenu}
            onClick={() => setShowMobileMenu(!showMobileMenu)}
            className="p-1 rounded-md text-[#B8B8B8] hover:text-[#F5F5F5] hover:bg-[#242424]"
          >
            {showMobileMenu ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {showMobileMenu && (
        <div className="xl:hidden bg-[#1C1C1C] border-t border-[#282828] px-4 py-3 space-y-1 animate-slide-up">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setShowMobileMenu(false)}
              className="flex items-center justify-between px-3 py-2 rounded-lg text-[#B8B8B8] hover:bg-[#242424] hover:text-[#D4AF37] font-medium text-xs"
            >
              <span>{link.name}</span>
              {link.badge && (
                <span className="bg-[#C9A227] text-[#121212] text-[9px] font-bold px-1.5 py-0.5 rounded-full">
                  {link.badge}
                </span>
              )}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
