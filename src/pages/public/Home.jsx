import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Sparkles,
  ShoppingBag,
  Store,
  MapPin,
  ArrowRight,
  Clock,
  Tag,
  Car,
  Utensils,
  Film,
  Calendar,
  ShieldCheck,
  Star,
  ChevronRight,
  TrendingUp,
  Percent,
  CheckCircle2,
  Heart
} from 'lucide-react';
import { useStoreData } from '../../context/StoreDataContext';
import { useTheme } from '../../context/ThemeContext';
import { useWishlist } from '../../context/WishlistContext';
import { useNotification } from '../../context/NotificationContext';
import ProductCard from '../../components/product/ProductCard';
import StoreCard from '../../components/store/StoreCard';
import QuickViewModal from '../../components/product/QuickViewModal';
import StarRating from '../../components/common/StarRating';

export default function Home() {
  const { products, stores, categories, offers, events } = useStoreData();
  const { formatPrice } = useTheme();
  const { showToast } = useNotification();
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  // Simulated countdown for flash sale (e.g. 14h 28m 42s)
  const [timeLeft, setTimeLeft] = useState({ hours: 14, minutes: 28, seconds: 42 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        if (prev.hours > 0) return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return { hours: 24, minutes: 0, seconds: 0 };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const flashDealProducts = products.filter(p => p.isFlashDeal || p.discountPercentage >= 20).slice(0, 4);
  const trendingProducts = products.filter(p => p.isTrending || p.rating >= 4.8).slice(0, 8);
  const newArrivalProducts = products.filter(p => p.isNewArrival).slice(0, 4);
  const featuredStores = stores.filter(s => s.featured).slice(0, 6);

  return (
    <div className="space-y-12 pb-14 bg-[#171717] text-[#F5F5F5]">
      {/* 1. HERO SECTION - Luxury Charcoal & Warm Gold Palette */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#121212] via-[#1C1C1C] to-[#121212] text-[#F5F5F5] py-12 sm:py-16 px-4 border-b border-[#282828]">
        {/* Ambient Warm Glows */}
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-[#C9A227]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-[#D4AF37]/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10">
          {/* Hero Left Content */}
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#242424] border border-[#C9A227]/40 text-[#D4AF37] text-xs font-bold tracking-wide">
              <Sparkles size={13} className="text-[#D4AF37]" />
              <span>SmartMall Metropolitan Plaza — Autumn Grand Season</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-[1.15]">
              The Ultimate Multi-Store <br />
              <span className="bg-gradient-to-r from-[#C9A227] via-[#EDE7DA] to-[#D4AF37] bg-clip-text text-transparent">
                Shopping & Living
              </span>{' '}
              Experience.
            </h1>

            <p className="text-[#B8B8B8] text-xs sm:text-sm max-w-xl leading-relaxed">
              Explore 15+ flagship boutique stores, over 100 verified luxury products, live parking telemetry, 4 interactive floor levels, gourmet dining, and IMAX cinema under one unified platform.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                to="/products"
                className="bg-gradient-to-r from-[#C9A227] to-[#D4AF37] hover:from-[#B38E1E] hover:to-[#C9A227] text-[#121212] font-black px-6 py-2.5 rounded-xl text-xs transition shadow-gold flex items-center gap-2 group"
              >
                <ShoppingBag size={16} />
                <span>Shop Mall Catalog</span>
                <ArrowRight size={14} className="group-hover:translate-x-1 transition transform" />
              </Link>

              <Link
                to="/floor-directory"
                className="bg-[#242424] hover:bg-[#2B2B2B] border border-[#383838] text-[#EDE7DA] hover:text-[#D4AF37] font-bold px-5 py-2.5 rounded-xl text-xs transition flex items-center gap-2"
              >
                <MapPin size={16} className="text-[#D4AF37]" />
                <span>Explore Floor Map</span>
              </Link>

              <Link
                to="/parking"
                className="bg-[#242424] hover:bg-[#2B2B2B] border border-[#383838] text-[#EDE7DA] hover:text-[#D4AF37] font-bold px-5 py-2.5 rounded-xl text-xs transition flex items-center gap-2"
              >
                <Car size={16} className="text-emerald-400" />
                <span>Live Parking</span>
              </Link>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-[#2B2B2B] max-w-lg">
              <div>
                <div className="text-xl font-black text-[#F5F5F5]">15+</div>
                <div className="text-[11px] text-[#888888]">Flagship Stores</div>
              </div>
              <div>
                <div className="text-xl font-black text-[#F5F5F5]">100+</div>
                <div className="text-[11px] text-[#888888]">Verified Products</div>
              </div>
              <div>
                <div className="text-xl font-black text-[#F5F5F5]">4 Floors</div>
                <div className="text-[11px] text-[#888888]">Interactive Map</div>
              </div>
            </div>
          </div>

          {/* Hero Right: Interactive Featured Showcase Card */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-2xl overflow-hidden bg-[#242424] border border-[#383838] p-5 shadow-2xl space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black uppercase tracking-wider text-[#D4AF37]">
                  Featured Mall Collection
                </span>
                <span className="bg-[#C9A227] text-[#121212] text-[10px] font-black px-2 py-0.5 rounded-md uppercase shadow-sm">
                  Top Seller
                </span>
              </div>

              <div className="aspect-[4/3] rounded-xl overflow-hidden bg-[#1C1C1C] relative group">
                <img
                  src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80"
                  alt="AeroPro Max Headphones"
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-3.5">
                  <span className="text-[11px] text-[#D4AF37] font-semibold">TechZone • First Floor (F-205)</span>
                  <h3 className="font-extrabold text-base text-[#F5F5F5]">AeroPro Max Spatial ANC Headphones</h3>
                </div>
              </div>

              <div className="flex items-center justify-between pt-1">
                <div>
                  <div className="text-[10px] text-[#888888]">Special Price</div>
                  <div className="text-lg font-black text-[#F5F5F5]">$297.49 <span className="text-xs text-[#777777] line-through">$349.99</span></div>
                </div>

                <Link
                  to="/products/prod-006"
                  className="bg-gradient-to-r from-[#C9A227] to-[#D4AF37] text-[#121212] px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 shadow-gold"
                >
                  <span>View Details</span>
                  <ArrowRight size={13} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. POPULAR CATEGORIES GRID */}
      <section className="max-w-7xl mx-auto px-4 space-y-4">
        <div className="flex items-end justify-between">
          <div>
            <span className="text-[11px] font-bold text-[#D4AF37] uppercase tracking-wider">
              Departments
            </span>
            <h2 className="text-xl sm:text-2xl font-black text-[#F5F5F5]">
              Shop by Category
            </h2>
          </div>
          <Link
            to="/categories"
            className="text-xs font-bold text-[#D4AF37] hover:underline flex items-center gap-1"
          >
            <span>View All 16 Categories</span>
            <ChevronRight size={13} />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3.5">
          {categories.slice(0, 6).map((cat) => (
            <Link
              key={cat.id}
              to={`/products?category=${encodeURIComponent(cat.name)}`}
              className="group bg-[#242424] rounded-2xl border border-[#383838] hover:border-[#C9A227]/50 p-3.5 text-center space-y-2.5 shadow-sm hover:shadow-xl hover:-translate-y-1 transition duration-300 flex flex-col items-center"
            >
              <div className="w-14 h-14 rounded-xl overflow-hidden bg-[#1C1C1C] relative">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                />
              </div>
              <div>
                <h3 className="font-bold text-xs text-[#F5F5F5] group-hover:text-[#D4AF37] transition truncate max-w-[120px]">
                  {cat.name}
                </h3>
                <span className="text-[10px] text-[#888888]">{cat.itemCount}+ Items</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. FLASH DEALS WITH LIVE COUNTDOWN TIMER */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="bg-gradient-to-r from-[#1C1C1C] via-[#242424] to-[#1C1C1C] border border-[#C9A227]/30 rounded-3xl p-5 sm:p-7 text-[#F5F5F5] space-y-5 shadow-2xl">
          {/* Flash Deals Header */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-3 border-b border-[#333333]">
            <div className="space-y-0.5">
              <div className="flex items-center gap-2">
                <span className="bg-[#C9A227] text-[#121212] text-[10px] font-black px-2 py-0.5 rounded-full uppercase tracking-wider">
                  Flash Sale
                </span>
                <h2 className="text-lg sm:text-xl font-black">Today's Mega Discounts</h2>
              </div>
              <p className="text-xs text-[#B8B8B8]">
                Limited quantity deals expiring soon. Enjoy up to 50% discount across top mall boutiques.
              </p>
            </div>

            {/* Countdown timer blocks */}
            <div className="flex items-center gap-1.5 text-center shrink-0">
              <span className="text-xs text-[#D4AF37] font-bold mr-1">Ends in:</span>
              <div className="w-10 h-10 rounded-lg bg-[#121212] border border-[#383838] flex flex-col items-center justify-center">
                <span className="font-black text-sm text-[#F5F5F5]">{String(timeLeft.hours).padStart(2, '0')}</span>
                <span className="text-[7px] uppercase tracking-wider text-[#888888]">Hrs</span>
              </div>
              <span className="font-bold text-[#D4AF37]">:</span>
              <div className="w-10 h-10 rounded-lg bg-[#121212] border border-[#383838] flex flex-col items-center justify-center">
                <span className="font-black text-sm text-[#F5F5F5]">{String(timeLeft.minutes).padStart(2, '0')}</span>
                <span className="text-[7px] uppercase tracking-wider text-[#888888]">Min</span>
              </div>
              <span className="font-bold text-[#D4AF37]">:</span>
              <div className="w-10 h-10 rounded-lg bg-[#121212] border border-[#383838] flex flex-col items-center justify-center">
                <span className="font-black text-sm text-[#D4AF37]">{String(timeLeft.seconds).padStart(2, '0')}</span>
                <span className="text-[7px] uppercase tracking-wider text-[#888888]">Sec</span>
              </div>
            </div>
          </div>

          {/* Flash Deals Products Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {flashDealProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onQuickView={(p) => setQuickViewProduct(p)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 4. FEATURED MALL STORES */}
      <section className="max-w-7xl mx-auto px-4 space-y-4">
        <div className="flex items-end justify-between">
          <div>
            <span className="text-[11px] font-bold text-[#D4AF37] uppercase tracking-wider">
              Flagship Boutiques
            </span>
            <h2 className="text-xl sm:text-2xl font-black text-[#F5F5F5]">
              Featured Mall Stores
            </h2>
          </div>
          <Link
            to="/stores"
            className="text-xs font-bold text-[#D4AF37] hover:underline flex items-center gap-1"
          >
            <span>View All Stores</span>
            <ChevronRight size={13} />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {featuredStores.map((store) => (
            <StoreCard key={store.id} store={store} />
          ))}
        </div>
      </section>

      {/* 5. TRENDING PRODUCTS */}
      <section className="max-w-7xl mx-auto px-4 space-y-4">
        <div className="flex items-end justify-between">
          <div>
            <span className="text-[11px] font-bold text-[#D4AF37] uppercase tracking-wider">
              Popular Picks
            </span>
            <h2 className="text-xl sm:text-2xl font-black text-[#F5F5F5]">
              Trending Products This Week
            </h2>
          </div>
          <Link
            to="/products"
            className="text-xs font-bold text-[#D4AF37] hover:underline flex items-center gap-1"
          >
            <span>Explore Catalog</span>
            <ChevronRight size={13} />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {trendingProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onQuickView={(p) => setQuickViewProduct(p)}
            />
          ))}
        </div>
      </section>

      {/* 6. PHYSICAL MALL ATTRACTIONS BANNER (Food Court, IMAX, Live Parking, Events) */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="bg-[#1C1C1C] text-[#F5F5F5] rounded-3xl p-6 sm:p-7 border border-[#2B2B2B] shadow-xl space-y-6">
          <div className="max-w-xl space-y-1.5">
            <span className="text-xs font-black text-[#D4AF37] uppercase tracking-widest">
              More Than Just An Online Store
            </span>
            <h2 className="text-xl sm:text-2xl font-black">
              Experience SmartMall In Person
            </h2>
            <p className="text-xs text-[#888888] leading-relaxed">
              Navigate real physical mall spaces with interactive floor plans, book real-time parking bays, reserve dining tables at the Grand Food Court, and select IMAX movie seats.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Attraction 1: Floor Map */}
            <Link
              to="/floor-directory"
              className="p-4 rounded-2xl bg-[#242424] hover:bg-[#2B2B2B] border border-[#383838] hover:border-[#C9A227]/40 transition group space-y-2.5"
            >
              <div className="w-9 h-9 rounded-xl bg-[#1C1C1C] text-[#D4AF37] border border-[#C9A227]/30 flex items-center justify-center font-bold shadow-md group-hover:scale-110 transition">
                <MapPin size={18} />
              </div>
              <h3 className="font-extrabold text-xs text-[#F5F5F5] group-hover:text-[#D4AF37] transition">
                Interactive Floor Map
              </h3>
              <p className="text-[11px] text-[#888888] leading-relaxed">
                4-level interactive blueprint with clickable store bays and amenities locator.
              </p>
            </Link>

            {/* Attraction 2: Parking */}
            <Link
              to="/parking"
              className="p-4 rounded-2xl bg-[#242424] hover:bg-[#2B2B2B] border border-[#383838] hover:border-[#C9A227]/40 transition group space-y-2.5"
            >
              <div className="w-9 h-9 rounded-xl bg-[#1C1C1C] text-emerald-400 border border-emerald-800/40 flex items-center justify-center font-bold shadow-md group-hover:scale-110 transition">
                <Car size={18} />
              </div>
              <h3 className="font-extrabold text-xs text-[#F5F5F5] group-hover:text-emerald-400 transition">
                Live Parking Telemetry
              </h3>
              <p className="text-[11px] text-[#888888] leading-relaxed">
                200+ simulated parking bays across 4 zones with instant license plate reservation.
              </p>
            </Link>

            {/* Attraction 3: Food Court */}
            <Link
              to="/food-court"
              className="p-4 rounded-2xl bg-[#242424] hover:bg-[#2B2B2B] border border-[#383838] hover:border-[#C9A227]/40 transition group space-y-2.5"
            >
              <div className="w-9 h-9 rounded-xl bg-[#1C1C1C] text-[#D4AF37] border border-[#C9A227]/30 flex items-center justify-center font-bold shadow-md group-hover:scale-110 transition">
                <Utensils size={18} />
              </div>
              <h3 className="font-extrabold text-xs text-[#F5F5F5] group-hover:text-[#D4AF37] transition">
                Food Court & Dining
              </h3>
              <p className="text-[11px] text-[#888888] leading-relaxed">
                Artisanal Italian trattorias, ramen bars, smash burgers, and table reservations.
              </p>
            </Link>

            {/* Attraction 4: Cinema */}
            <Link
              to="/entertainment"
              className="p-4 rounded-2xl bg-[#242424] hover:bg-[#2B2B2B] border border-[#383838] hover:border-[#C9A227]/40 transition group space-y-2.5"
            >
              <div className="w-9 h-9 rounded-xl bg-[#1C1C1C] text-[#DFC68C] border border-[#C9A227]/30 flex items-center justify-center font-bold shadow-md group-hover:scale-110 transition">
                <Film size={18} />
              </div>
              <h3 className="font-extrabold text-xs text-[#F5F5F5] group-hover:text-[#DFC68C] transition">
                CineMax IMAX Multiplex
              </h3>
              <p className="text-[11px] text-[#888888] leading-relaxed">
                Dual 4K Laser IMAX screens, Dolby Atmos sound, and interactive seat picker.
              </p>
            </Link>
          </div>
        </div>
      </section>

      {/* 7. UPCOMING MALL EVENTS */}
      <section className="max-w-7xl mx-auto px-4 space-y-4">
        <div className="flex items-end justify-between">
          <div>
            <span className="text-[11px] font-bold text-[#D4AF37] uppercase tracking-wider">
              Calendar
            </span>
            <h2 className="text-xl sm:text-2xl font-black text-[#F5F5F5]">
              Upcoming Mall Events
            </h2>
          </div>
          <Link
            to="/events"
            className="text-xs font-bold text-[#D4AF37] hover:underline flex items-center gap-1"
          >
            <span>View All Events</span>
            <ChevronRight size={13} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {events.slice(0, 2).map((evt) => (
            <div
              key={evt.id}
              className="bg-[#242424] rounded-2xl border border-[#383838] hover:border-[#C9A227]/40 overflow-hidden shadow-sm flex flex-col sm:flex-row gap-4 p-4 items-center"
            >
              <img
                src={evt.image}
                alt={evt.title}
                className="w-full sm:w-36 h-36 rounded-xl object-cover shrink-0"
              />
              <div className="space-y-1.5 flex-1 min-w-0">
                <span className="text-[9px] font-black px-2 py-0.5 rounded bg-[#1C1C1C] border border-[#C9A227]/30 text-[#D4AF37] uppercase">
                  {evt.category}
                </span>
                <h3 className="font-bold text-sm text-[#F5F5F5] leading-snug">
                  {evt.title}
                </h3>
                <div className="text-xs text-[#888888] space-y-0.5">
                  <div className="flex items-center gap-1.5">
                    <Calendar size={12} className="text-[#D4AF37]" />
                    <span>{evt.date} • {evt.time}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <MapPin size={12} className="text-[#D4AF37]" />
                    <span>{evt.location}</span>
                  </div>
                </div>
                <Link
                  to="/events"
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#D4AF37] hover:underline pt-1"
                >
                  <span>RSVP & View Details</span>
                  <ArrowRight size={12} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Quick View Modal */}
      {quickViewProduct && (
        <QuickViewModal
          product={quickViewProduct}
          isOpen={!!quickViewProduct}
          onClose={() => setQuickViewProduct(null)}
        />
      )}
    </div>
  );
}
