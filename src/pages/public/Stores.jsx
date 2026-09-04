import React, { useState, useMemo } from 'react';
import { Store, Search, Filter, MapPin, Sparkles, RotateCcw } from 'lucide-react';
import Breadcrumb from '../../components/common/Breadcrumb';
import StoreCard from '../../components/store/StoreCard';
import EmptyState from '../../components/common/EmptyState';
import { useStoreData } from '../../context/StoreDataContext';

export default function Stores() {
  const { stores, categories } = useStoreData();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFloor, setSelectedFloor] = useState('all');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('featured');

  const filteredStores = useMemo(() => {
    return stores
      .filter((s) => {
        const matchesSearch =
          s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          s.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
          s.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
          s.slotNumber.toLowerCase().includes(searchQuery.toLowerCase());

        const matchesFloor =
          selectedFloor === 'all' ||
          s.floor.toLowerCase().includes(selectedFloor.toLowerCase()) ||
          (selectedFloor === 'ground' && s.floorNumber === 0) ||
          (selectedFloor === 'first' && s.floorNumber === 1) ||
          (selectedFloor === 'second' && s.floorNumber === 2) ||
          (selectedFloor === 'third' && s.floorNumber === 3);

        const matchesCategory =
          selectedCategory === 'all' || s.category === selectedCategory || s.categoryId === selectedCategory;

        return matchesSearch && matchesFloor && matchesCategory;
      })
      .sort((a, b) => {
        if (sortBy === 'rating') return b.rating - a.rating;
        if (sortBy === 'offers') return b.activeOffersCount - a.activeOffersCount;
        if (sortBy === 'name') return a.name.localeCompare(b.name);
        return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
      });
  }, [stores, searchQuery, selectedFloor, selectedCategory, sortBy]);

  const handleReset = () => {
    setSearchQuery('');
    setSelectedFloor('all');
    setSelectedCategory('all');
    setSortBy('featured');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
      <Breadcrumb items={[{ label: 'Mall Stores Directory' }]} />

      {/* Header Banner */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-xl bg-primary-100 dark:bg-primary-950/80 text-primary-600 dark:text-primary-400">
              <Store size={20} />
            </span>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
              Mall Stores & Flagship Boutiques
            </h1>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Discover {stores.length}+ authorized luxury fashion, electronics, gourmet, fine jewellery, and entertainment destinations.
          </p>
        </div>

        <span className="bg-primary-50 dark:bg-primary-950/60 text-primary-700 dark:text-primary-300 font-bold text-xs px-3.5 py-1.5 rounded-full border border-primary-200 dark:border-primary-800">
          Showing {filteredStores.length} of {stores.length} Stores
        </span>
      </div>

      {/* Filter Controls Bar */}
      <div className="bg-white dark:bg-slate-800/80 rounded-3xl border border-slate-200 dark:border-slate-700/80 p-5 shadow-sm space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {/* Search */}
          <div className="relative">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search store by name, slot..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl pl-9 pr-3.5 py-2.5 text-xs text-slate-900 dark:text-white placeholder-slate-400 outline-none focus:border-primary-500"
            />
          </div>

          {/* Floor selector */}
          <select
            value={selectedFloor}
            onChange={(e) => setSelectedFloor(e.target.value)}
            className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-slate-800 dark:text-slate-200 outline-none focus:border-primary-500 cursor-pointer"
          >
            <option value="all">All Floors (Ground to 3rd)</option>
            <option value="ground">Ground Floor (Atrium & Luxury)</option>
            <option value="first">First Floor (Tech & Footwear)</option>
            <option value="second">Second Floor (Home & Living)</option>
            <option value="third">Third Floor (Food Court & IMAX)</option>
          </select>

          {/* Category selector */}
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-slate-800 dark:text-slate-200 outline-none focus:border-primary-500 cursor-pointer"
          >
            <option value="all">All Store Categories</option>
            {categories.map((c) => (
              <option key={c.id} value={c.name}>
                {c.name}
              </option>
            ))}
          </select>

          {/* Sort selector */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-slate-800 dark:text-slate-200 outline-none focus:border-primary-500 cursor-pointer"
          >
            <option value="featured">Sort by: Featured First</option>
            <option value="rating">Sort by: Highest Rating</option>
            <option value="offers">Sort by: Active Offers</option>
            <option value="name">Sort by: Name (A-Z)</option>
          </select>
        </div>

        {(searchQuery || selectedFloor !== 'all' || selectedCategory !== 'all' || sortBy !== 'featured') && (
          <div className="flex items-center justify-between pt-3 border-t border-slate-100 dark:border-slate-700 text-xs">
            <span className="text-slate-500">Filtered results active</span>
            <button
              onClick={handleReset}
              className="text-primary-600 dark:text-primary-400 font-bold hover:underline flex items-center gap-1"
            >
              <RotateCcw size={12} />
              <span>Reset All Filters</span>
            </button>
          </div>
        )}
      </div>

      {/* Stores Grid */}
      {filteredStores.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredStores.map((store) => (
            <StoreCard key={store.id} store={store} />
          ))}
        </div>
      ) : (
        <EmptyState
          icon="search"
          title="No Stores Match Your Search"
          description="Try selecting a different floor or category to view mall boutiques."
          actionText="Reset Filters"
          onActionClick={handleReset}
        />
      )}
    </div>
  );
}
