import React from 'react';
import { Filter, RotateCcw, Check, Star } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

export default function ProductFilterSidebar({
  categories = [],
  stores = [],
  selectedCategory,
  onCategoryChange,
  selectedStore,
  onStoreChange,
  priceRange,
  onPriceRangeChange,
  selectedRating,
  onRatingChange,
  selectedDiscount,
  onDiscountChange,
  inStockOnly,
  onInStockChange,
  onResetFilters
}) {
  const { formatPrice } = useTheme();

  return (
    <div className="bg-white dark:bg-slate-800/80 rounded-3xl border border-slate-200 dark:border-slate-700/80 p-5 space-y-6 shadow-sm">
      {/* Title & Reset Button */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-700">
        <div className="flex items-center gap-2">
          <Filter size={18} className="text-primary-600 dark:text-primary-400" />
          <h3 className="font-bold text-sm text-slate-900 dark:text-white">Filter Products</h3>
        </div>
        <button
          onClick={onResetFilters}
          className="text-xs font-semibold text-slate-500 hover:text-primary-600 dark:hover:text-primary-400 flex items-center gap-1 transition"
        >
          <RotateCcw size={12} />
          <span>Reset</span>
        </button>
      </div>

      {/* Category Filter */}
      <div className="space-y-2">
        <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block">
          Mall Department / Category
        </label>
        <select
          value={selectedCategory}
          onChange={(e) => onCategoryChange(e.target.value)}
          className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-800 dark:text-slate-200 outline-none focus:border-primary-500 cursor-pointer"
        >
          <option value="all">All Categories ({categories.length})</option>
          {categories.map((c) => (
            <option key={c.id} value={c.name}>
              {c.name}
            </option>
          ))}
        </select>
      </div>

      {/* Store Filter */}
      <div className="space-y-2">
        <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block">
          Mall Store Boutique
        </label>
        <select
          value={selectedStore}
          onChange={(e) => onStoreChange(e.target.value)}
          className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-800 dark:text-slate-200 outline-none focus:border-primary-500 cursor-pointer"
        >
          <option value="all">All Mall Stores ({stores.length})</option>
          {stores.map((s) => (
            <option key={s.id} value={s.id}>
              {s.name} ({s.floor})
            </option>
          ))}
        </select>
      </div>

      {/* Price Range Slider */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs">
          <label className="font-bold text-slate-900 dark:text-white uppercase tracking-wider">
            Max Price
          </label>
          <span className="font-extrabold text-primary-600 dark:text-primary-400">
            {formatPrice(priceRange)}
          </span>
        </div>
        <input
          type="range"
          min="10"
          max="2000"
          step="10"
          value={priceRange}
          onChange={(e) => onPriceRangeChange(Number(e.target.value))}
          className="w-full accent-primary-600 cursor-pointer"
        />
        <div className="flex justify-between text-[10px] text-slate-400">
          <span>{formatPrice(10)}</span>
          <span>{formatPrice(1000)}</span>
          <span>{formatPrice(2000)}+</span>
        </div>
      </div>

      {/* Minimum Rating */}
      <div className="space-y-2">
        <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block">
          Customer Rating
        </label>
        <div className="space-y-1">
          {[4, 3, 2].map((stars) => (
            <button
              key={stars}
              type="button"
              onClick={() => onRatingChange(selectedRating === stars ? 0 : stars)}
              className={`w-full flex items-center justify-between px-3 py-1.5 rounded-xl text-xs transition ${
                selectedRating === stars
                  ? 'bg-primary-50 dark:bg-primary-950/50 text-primary-700 dark:text-primary-300 font-bold border border-primary-200 dark:border-primary-800'
                  : 'hover:bg-slate-50 dark:hover:bg-slate-700/50 text-slate-600 dark:text-slate-400'
              }`}
            >
              <div className="flex items-center gap-1.5">
                <Star size={14} className="fill-amber-400 text-amber-400" />
                <span>{stars} Stars & Above</span>
              </div>
              {selectedRating === stars && <Check size={14} className="text-primary-600" />}
            </button>
          ))}
        </div>
      </div>

      {/* Minimum Discount */}
      <div className="space-y-2">
        <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block">
          Special Discounts
        </label>
        <div className="grid grid-cols-2 gap-1.5 text-xs">
          {[10, 20, 30, 50].map((disc) => (
            <button
              key={disc}
              type="button"
              onClick={() => onDiscountChange(selectedDiscount === disc ? 0 : disc)}
              className={`px-2.5 py-1.5 rounded-xl border text-center font-semibold transition ${
                selectedDiscount === disc
                  ? 'bg-rose-50 border-rose-200 text-rose-700 dark:bg-rose-950/50 dark:border-rose-800 dark:text-rose-300'
                  : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-700/50'
              }`}
            >
              {disc}% or More
            </button>
          ))}
        </div>
      </div>

      {/* In Stock Only Checkbox */}
      <div className="pt-2 border-t border-slate-100 dark:border-slate-700">
        <label className="flex items-center gap-2 text-xs font-medium text-slate-700 dark:text-slate-300 cursor-pointer">
          <input
            type="checkbox"
            checked={inStockOnly}
            onChange={(e) => onInStockChange(e.target.checked)}
            className="w-4 h-4 rounded text-primary-600 focus:ring-primary-500 accent-primary-600"
          />
          <span>In-Stock Items Only</span>
        </label>
      </div>
    </div>
  );
}
