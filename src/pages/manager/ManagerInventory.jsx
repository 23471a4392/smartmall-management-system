import React, { useState } from 'react';
import { Package, Search, AlertTriangle, CheckCircle2, Filter, RefreshCw } from 'lucide-react';
import { useStoreData } from '../../context/StoreDataContext';
import { useTheme } from '../../context/ThemeContext';
import { useNotification } from '../../context/NotificationContext';

export default function ManagerInventory() {
  const { products, updateProduct } = useStoreData();
  const { formatPrice } = useTheme();
  const { showToast } = useNotification();

  const [searchQuery, setSearchQuery] = useState('');
  const [filterStore, setFilterStore] = useState('all');

  const filtered = products.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          p.category.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStore = filterStore === 'all' || p.store.toLowerCase() === filterStore.toLowerCase();
    return matchesSearch && matchesStore;
  });

  const lowStockCount = products.filter(p => p.stock <= 5).length;

  const handleRestock = (p) => {
    updateProduct(p.id, { stock: p.stock + 20 });
    showToast(`Restocked ${p.name} with +20 units!`, 'success');
  };

  return (
    <div className="bg-white dark:bg-slate-800/90 rounded-3xl border border-slate-200 dark:border-slate-700/80 p-6 sm:p-8 space-y-6 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100 dark:border-slate-700">
        <div>
          <h1 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2">
            <Package size={22} className="text-purple-600" />
            <span>Mall Inventory & Stock Telemetry</span>
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Monitor inventory counts, low stock thresholds, and trigger automated purchase replenishment.
          </p>
        </div>

        {lowStockCount > 0 && (
          <div className="bg-rose-50 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 font-bold text-xs px-3.5 py-1.5 rounded-full border border-rose-200 dark:border-rose-800 flex items-center gap-1.5 self-start sm:self-center">
            <AlertTriangle size={14} />
            <span>{lowStockCount} Products Need Restock</span>
          </div>
        )}
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="relative w-full sm:w-80">
          <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search products, category, SKU..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl pl-9 pr-3.5 py-2 text-xs text-slate-900 dark:text-white outline-none focus:border-purple-500"
          />
        </div>

        <select
          value={filterStore}
          onChange={(e) => setFilterStore(e.target.value)}
          className="bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-white outline-none focus:border-purple-500 cursor-pointer"
        >
          <option value="all">All Tenant Stores</option>
          <option value="Urban Fashion">Urban Fashion</option>
          <option value="Apex Electronics">Apex Electronics</option>
          <option value="FreshMart Organic">FreshMart Organic</option>
          <option value="Beauty Palace">Beauty Palace</option>
          <option value="Footwear Lounge">Footwear Lounge</option>
        </select>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-slate-100 dark:border-slate-700 text-slate-400 uppercase text-[10px] tracking-wider">
              <th className="py-3 font-bold">Product</th>
              <th className="py-3 font-bold">Store</th>
              <th className="py-3 font-bold">Category</th>
              <th className="py-3 font-bold">Unit Price</th>
              <th className="py-3 font-bold">Stock Available</th>
              <th className="py-3 font-bold">Inventory Status</th>
              <th className="py-3 font-bold text-right">Replenishment</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-700/60">
            {filtered.map((p) => {
              const isLow = p.stock <= 5 && p.stock > 0;
              const isOut = p.stock === 0;

              return (
                <tr key={p.id} className="hover:bg-slate-50 dark:hover:bg-slate-700/40 transition">
                  <td className="py-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={p.images?.[0] || p.image}
                        alt={p.name}
                        className="w-10 h-10 rounded-xl object-cover ring-1 ring-slate-200 dark:ring-slate-700 shrink-0"
                      />
                      <div className="min-w-0 max-w-xs">
                        <p className="font-bold text-slate-900 dark:text-white truncate">{p.name}</p>
                        <span className="text-[10px] text-slate-400">SKU: {p.id}</span>
                      </div>
                    </div>
                  </td>

                  <td className="py-4 font-semibold text-slate-900 dark:text-white">{p.store}</td>
                  <td className="py-4 text-slate-600 dark:text-slate-300 font-medium">{p.category}</td>
                  <td className="py-4 font-black text-slate-900 dark:text-white">{formatPrice(p.finalPrice)}</td>

                  <td className="py-4">
                    <span className="font-extrabold text-sm text-slate-900 dark:text-white block">
                      {p.stock} units
                    </span>
                    <span className="text-[10px] text-slate-400">Threshold: 5 units</span>
                  </td>

                  <td className="py-4">
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase ${
                        isOut
                          ? 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'
                          : isLow
                          ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                          : 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                      }`}
                    >
                      {isOut ? 'Out of Stock' : isLow ? 'Low Stock Alert' : 'Healthy Stock'}
                    </span>
                  </td>

                  <td className="py-4 text-right">
                    <button
                      onClick={() => handleRestock(p)}
                      className="px-3 py-1.5 rounded-xl bg-purple-50 dark:bg-purple-950/60 hover:bg-purple-600 hover:text-white text-purple-600 dark:text-purple-300 font-bold text-xs transition flex items-center gap-1.5 ml-auto"
                    >
                      <RefreshCw size={12} />
                      <span>Restock +20</span>
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
