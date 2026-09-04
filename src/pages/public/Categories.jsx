import React from 'react';
import { Link } from 'react-router-dom';
import {
  Grid,
  ShoppingBag,
  ArrowRight,
  Shirt,
  Smartphone,
  Footprints,
  Sparkles,
  Home,
  Dumbbell,
  BookOpen,
  Gem,
  Watch,
  Smile,
  Glasses,
  Briefcase,
  UtensilsCrossed,
  HeartPulse,
  Gamepad2
} from 'lucide-react';
import Breadcrumb from '../../components/common/Breadcrumb';
import { useStoreData } from '../../context/StoreDataContext';

export default function Categories() {
  const { categories } = useStoreData();

  const iconMap = {
    Shirt: <Shirt size={22} />,
    Smartphone: <Smartphone size={22} />,
    ShoppingBag: <ShoppingBag size={22} />,
    Footprints: <Footprints size={22} />,
    Sparkles: <Sparkles size={22} />,
    Smile: <Smile size={22} />,
    Home: <Home size={22} />,
    Dumbbell: <Dumbbell size={22} />,
    BookOpen: <BookOpen size={22} />,
    Gamepad2: <Gamepad2 size={22} />,
    Gem: <Gem size={22} />,
    Watch: <Watch size={22} />,
    Glasses: <Glasses size={22} />,
    Briefcase: <Briefcase size={22} />,
    UtensilsCrossed: <UtensilsCrossed size={22} />,
    HeartPulse: <HeartPulse size={22} />
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
      <Breadcrumb items={[{ label: 'Mall Categories & Departments' }]} />

      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-xl bg-primary-100 dark:bg-primary-950/80 text-primary-600 dark:text-primary-400">
              <Grid size={20} />
            </span>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
              Shopping Categories & Departments
            </h1>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Browse across {categories.length} curated shopping departments spread throughout SmartMall's 4 levels.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {categories.map((cat) => (
          <div
            key={cat.id}
            className="group bg-white dark:bg-slate-800/80 rounded-3xl border border-slate-200 dark:border-slate-700/80 overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
          >
            {/* Category Banner Image */}
            <div className="relative h-40 overflow-hidden bg-slate-100 dark:bg-slate-700">
              <img
                src={cat.image}
                alt={cat.name}
                className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/30 to-transparent" />

              <div className="absolute top-3 left-3 w-10 h-10 rounded-2xl bg-white/90 dark:bg-slate-900/90 backdrop-blur-md text-primary-600 dark:text-primary-400 flex items-center justify-center shadow-lg">
                {iconMap[cat.icon] || <ShoppingBag size={20} />}
              </div>

              <span className="absolute bottom-3 left-3 text-white font-extrabold text-lg leading-tight">
                {cat.name}
              </span>
            </div>

            {/* Content & Subcategories */}
            <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
              <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed">
                {cat.description}
              </p>

              {/* Subcategories tags */}
              {cat.subcategories && (
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {cat.subcategories.slice(0, 4).map((sub, i) => (
                    <Link
                      key={i}
                      to={`/products?category=${encodeURIComponent(cat.name)}&sub=${encodeURIComponent(sub)}`}
                      className="px-2 py-0.5 rounded-lg bg-slate-100 dark:bg-slate-700/60 hover:bg-primary-50 dark:hover:bg-primary-950 text-slate-600 dark:text-slate-300 hover:text-primary-600 text-[10px] font-medium transition"
                    >
                      {sub}
                    </Link>
                  ))}
                </div>
              )}

              {/* Action Button */}
              <div className="pt-3 border-t border-slate-100 dark:border-slate-700/60 flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-400">{cat.itemCount}+ Products</span>
                <Link
                  to={`/products?category=${encodeURIComponent(cat.name)}`}
                  className="inline-flex items-center gap-1 text-xs font-bold text-primary-600 dark:text-primary-400 hover:text-primary-700 group-hover:translate-x-1 transition"
                >
                  <span>Explore</span>
                  <ArrowRight size={13} />
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
