import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  ShoppingBag,
  Search,
  Grid,
  List,
  Filter,
  RotateCcw,
  SlidersHorizontal,
  X
} from 'lucide-react';
import Breadcrumb from '../../components/common/Breadcrumb';
import ProductCard from '../../components/product/ProductCard';
import ProductFilterSidebar from '../../components/product/ProductFilterSidebar';
import QuickViewModal from '../../components/product/QuickViewModal';
import Pagination from '../../components/common/Pagination';
import EmptyState from '../../components/common/EmptyState';
import { useStoreData } from '../../context/StoreDataContext';

export default function Products() {
  const { products, categories, stores } = useStoreData();
  const [searchParams, setSearchParams] = useSearchParams();

  // Search and URL parameters initializers
  const initialSearch = searchParams.get('search') || '';
  const initialCat = searchParams.get('category') || 'all';
  const initialStore = searchParams.get('store') || 'all';

  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [selectedCategory, setSelectedCategory] = useState(initialCat);
  const [selectedStore, setSelectedStore] = useState(initialStore);
  const [priceRange, setPriceRange] = useState(2000);
  const [selectedRating, setSelectedRating] = useState(0);
  const [selectedDiscount, setSelectedDiscount] = useState(0);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [sortBy, setSortBy] = useState('popularity');
  const [viewLayout, setViewLayout] = useState('grid');
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(12);
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  // Sync state if URL query params change
  useEffect(() => {
    if (searchParams.get('search')) setSearchQuery(searchParams.get('search'));
    if (searchParams.get('category')) setSelectedCategory(searchParams.get('category'));
    if (searchParams.get('store')) setSelectedStore(searchParams.get('store'));
  }, [searchParams]);

  // Multi-faceted filtering & sorting logic
  const filteredProducts = useMemo(() => {
    return products
      .filter((p) => {
        const matchesSearch =
          searchQuery === '' ||
          p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.store.toLowerCase().includes(searchQuery.toLowerCase()) ||
          (p.tags && p.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase())));

        const matchesCategory =
          selectedCategory === 'all' ||
          p.category === selectedCategory ||
          p.categoryId === selectedCategory;

        const matchesStore =
          selectedStore === 'all' ||
          p.storeId === selectedStore ||
          p.store === selectedStore;

        const matchesPrice = p.finalPrice <= priceRange;
        const matchesRating = selectedRating === 0 || p.rating >= selectedRating;
        const matchesDiscount = selectedDiscount === 0 || (p.discountPercentage || 0) >= selectedDiscount;
        const matchesStock = !inStockOnly || p.stock > 0;

        return (
          matchesSearch &&
          matchesCategory &&
          matchesStore &&
          matchesPrice &&
          matchesRating &&
          matchesDiscount &&
          matchesStock
        );
      })
      .sort((a, b) => {
        if (sortBy === 'price-low') return a.finalPrice - b.finalPrice;
        if (sortBy === 'price-high') return b.finalPrice - a.finalPrice;
        if (sortBy === 'rating') return b.rating - a.rating;
        if (sortBy === 'newest') return (b.isNewArrival ? 1 : 0) - (a.isNewArrival ? 1 : 0);
        if (sortBy === 'discount') return (b.discountPercentage || 0) - (a.discountPercentage || 0);
        return (b.isTrending ? 1 : 0) - (a.isTrending ? 1 : 0);
      });
  }, [
    products,
    searchQuery,
    selectedCategory,
    selectedStore,
    priceRange,
    selectedRating,
    selectedDiscount,
    inStockOnly,
    sortBy
  ]);

  // Pagination calculation
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const paginatedProducts = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredProducts.slice(start, start + itemsPerPage);
  }, [filteredProducts, currentPage, itemsPerPage]);

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setSelectedStore('all');
    setPriceRange(2000);
    setSelectedRating(0);
    setSelectedDiscount(0);
    setInStockOnly(false);
    setSortBy('popularity');
    setCurrentPage(1);
    setSearchParams({});
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
      <Breadcrumb
        items={[
          { label: 'Products Catalog' },
          selectedCategory !== 'all' ? { label: selectedCategory } : null
        ].filter(Boolean)}
      />

      {/* Header Banner */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-xl bg-primary-100 dark:bg-primary-950/80 text-primary-600 dark:text-primary-400">
              <ShoppingBag size={20} />
            </span>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
              Mall Product Catalog
            </h1>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Browse {products.length}+ verified products from authorized brand boutiques inside SmartMall.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {/* Mobile Filter Trigger Button */}
          <button
            onClick={() => setShowMobileFilters(!showMobileFilters)}
            className="lg:hidden flex items-center gap-2 bg-slate-100 dark:bg-slate-800 px-4 py-2.5 rounded-xl text-xs font-bold text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700"
          >
            <SlidersHorizontal size={14} />
            <span>Filters ({filteredProducts.length})</span>
          </button>

          <span className="bg-primary-50 dark:bg-primary-950/60 text-primary-700 dark:text-primary-300 font-bold text-xs px-3.5 py-2 rounded-xl border border-primary-200 dark:border-primary-800">
            {filteredProducts.length} Items Found
          </span>
        </div>
      </div>

      {/* Main Layout: Filter Sidebar + Products Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
        {/* Desktop Filter Sidebar */}
        <aside className="hidden lg:block lg:col-span-1 sticky top-24">
          <ProductFilterSidebar
            categories={categories}
            stores={stores}
            selectedCategory={selectedCategory}
            onCategoryChange={(cat) => {
              setSelectedCategory(cat);
              setCurrentPage(1);
            }}
            selectedStore={selectedStore}
            onStoreChange={(s) => {
              setSelectedStore(s);
              setCurrentPage(1);
            }}
            priceRange={priceRange}
            onPriceRangeChange={(pr) => {
              setPriceRange(pr);
              setCurrentPage(1);
            }}
            selectedRating={selectedRating}
            onRatingChange={(r) => {
              setSelectedRating(r);
              setCurrentPage(1);
            }}
            selectedDiscount={selectedDiscount}
            onDiscountChange={(d) => {
              setSelectedDiscount(d);
              setCurrentPage(1);
            }}
            inStockOnly={inStockOnly}
            onInStockChange={(stk) => {
              setInStockOnly(stk);
              setCurrentPage(1);
            }}
            onResetFilters={handleResetFilters}
          />
        </aside>

        {/* Mobile Filter Drawer */}
        {showMobileFilters && (
          <div className="lg:hidden fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm p-4 flex justify-end animate-fade-in">
            <div className="w-full max-w-sm bg-white dark:bg-slate-900 h-full rounded-3xl p-5 overflow-y-auto space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-700">
                <h3 className="font-bold text-base text-slate-900 dark:text-white">Filters</h3>
                <button
                  onClick={() => setShowMobileFilters(false)}
                  className="p-1 rounded-lg text-slate-400 hover:text-slate-700"
                >
                  <X size={20} />
                </button>
              </div>

              <ProductFilterSidebar
                categories={categories}
                stores={stores}
                selectedCategory={selectedCategory}
                onCategoryChange={(cat) => {
                  setSelectedCategory(cat);
                  setCurrentPage(1);
                }}
                selectedStore={selectedStore}
                onStoreChange={(s) => {
                  setSelectedStore(s);
                  setCurrentPage(1);
                }}
                priceRange={priceRange}
                onPriceRangeChange={(pr) => {
                  setPriceRange(pr);
                  setCurrentPage(1);
                }}
                selectedRating={selectedRating}
                onRatingChange={(r) => {
                  setSelectedRating(r);
                  setCurrentPage(1);
                }}
                selectedDiscount={selectedDiscount}
                onDiscountChange={(d) => {
                  setSelectedDiscount(d);
                  setCurrentPage(1);
                }}
                inStockOnly={inStockOnly}
                onInStockChange={(stk) => {
                  setInStockOnly(stk);
                  setCurrentPage(1);
                }}
                onResetFilters={handleResetFilters}
              />

              <button
                onClick={() => setShowMobileFilters(false)}
                className="w-full bg-primary-600 text-white font-bold py-3 rounded-xl text-xs"
              >
                Apply Filters & View ({filteredProducts.length})
              </button>
            </div>
          </div>
        )}

        {/* Right Area: Search / Sort Header + Products List */}
        <div className="lg:col-span-3 space-y-6">
          {/* Controls Bar */}
          <div className="bg-white dark:bg-slate-800/80 rounded-2xl border border-slate-200 dark:border-slate-700/80 p-4 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
            {/* Search Input */}
            <div className="relative w-full sm:w-80">
              <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Search products, brands, tags..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl pl-9 pr-3.5 py-2 text-xs text-slate-900 dark:text-white outline-none focus:border-primary-500"
              />
            </div>

            {/* Sort & Layout */}
            <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-800 dark:text-slate-200 outline-none focus:border-primary-500 cursor-pointer font-medium"
              >
                <option value="popularity">Sort: Most Popular</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
                <option value="newest">New Arrivals</option>
                <option value="discount">Biggest Discount</option>
              </select>

              <div className="flex items-center gap-1 border border-slate-200 dark:border-slate-700 rounded-xl p-0.5 bg-slate-50 dark:bg-slate-900">
                <button
                  onClick={() => setViewLayout('grid')}
                  className={`p-1.5 rounded-lg transition ${
                    viewLayout === 'grid'
                      ? 'bg-primary-600 text-white shadow-sm'
                      : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
                  }`}
                  title="Grid Layout"
                >
                  <Grid size={15} />
                </button>
                <button
                  onClick={() => setViewLayout('list')}
                  className={`p-1.5 rounded-lg transition ${
                    viewLayout === 'list'
                      ? 'bg-primary-600 text-white shadow-sm'
                      : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
                  }`}
                  title="List Layout"
                >
                  <List size={15} />
                </button>
              </div>
            </div>
          </div>

          {/* Active Filters Bar */}
          {(searchQuery || selectedCategory !== 'all' || selectedStore !== 'all' || priceRange < 2000 || selectedRating > 0 || selectedDiscount > 0 || inStockOnly) && (
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="text-slate-400 font-semibold mr-1">Active Filters:</span>
              {searchQuery && (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                  Search: "{searchQuery}"
                  <button onClick={() => setSearchQuery('')}><X size={12} /></button>
                </span>
              )}
              {selectedCategory !== 'all' && (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                  Category: {selectedCategory}
                  <button onClick={() => setSelectedCategory('all')}><X size={12} /></button>
                </span>
              )}
              {selectedStore !== 'all' && (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                  Store: {selectedStore}
                  <button onClick={() => setSelectedStore('all')}><X size={12} /></button>
                </span>
              )}
              {selectedDiscount > 0 && (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-rose-50 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300">
                  Discount: {selectedDiscount}%+
                  <button onClick={() => setSelectedDiscount(0)}><X size={12} /></button>
                </span>
              )}
              <button
                onClick={handleResetFilters}
                className="text-primary-600 dark:text-primary-400 font-bold hover:underline ml-2"
              >
                Clear All
              </button>
            </div>
          )}

          {/* Product Items */}
          {paginatedProducts.length > 0 ? (
            <div
              className={
                viewLayout === 'grid'
                  ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'
                  : 'space-y-4'
              }
            >
              {paginatedProducts.map((p) => (
                <ProductCard
                  key={p.id}
                  product={p}
                  layout={viewLayout}
                  onQuickView={(prod) => setQuickViewProduct(prod)}
                />
              ))}
            </div>
          ) : (
            <EmptyState
              icon="search"
              title="No Products Match Your Filter"
              description="Try broadening your price limit or clearing selected tags."
              actionText="Reset All Filters"
              onActionClick={handleResetFilters}
            />
          )}

          {/* Pagination */}
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            totalItems={filteredProducts.length}
            itemsPerPage={itemsPerPage}
            onPageChange={(page) => {
              setCurrentPage(page);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onItemsPerPageChange={(limit) => {
              setItemsPerPage(limit);
              setCurrentPage(1);
            }}
          />
        </div>
      </div>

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
