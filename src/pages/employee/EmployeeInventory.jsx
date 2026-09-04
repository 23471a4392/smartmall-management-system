import React, { useState } from 'react';
import { Package, Search, Plus, Minus, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useStoreData } from '../../context/StoreDataContext';
import { useTheme } from '../../context/ThemeContext';
import { useNotification } from '../../context/NotificationContext';

export default function EmployeeInventory() {
  const { currentUser } = useAuth();
  const { products, updateProduct } = useStoreData();
  const { formatPrice } = useTheme();
  const { showToast } = useNotification();

  const [searchQuery, setSearchQuery] = useState('');

  // Filter products for the employee's assigned store
  const storeName = currentUser?.storeName || 'Urban Fashion';
  const storeProducts = products.filter(
    p => p.store.toLowerCase() === storeName.toLowerCase()
  );

  const filtered = storeProducts.filter(p =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAdjustStock = (product, delta) => {
    const newStock = Math.max(0, (product.stock || 0) + delta);
    updateProduct(product.id, { stock: newStock });
    showToast(`Updated stock for "${product.name}" to ${newStock} units.`, 'info');
  };

  return (
    <div className="bg-white dark:bg-slate-800/90 rounded-3xl border border-slate-200 dark:border-slate-700/80 p-6 sm:p-8 space-y-6 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100 dark:border-slate-700">
        <div>
          <h1 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2">
            <Package size={22} className="text-blue-600" />
            <span>Store Inventory & Stock Replenishment</span>
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Monitor floor shelf availability for <b>{storeName}</b> and perform rapid stock count adjustments.
          </p>
        </div>

        <span className="bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 font-bold text-xs px-3.5 py-1.5 rounded-full border border-blue-200 dark:border-blue-800 self-start sm:self-center">
          {storeProducts.length} Store SKUs
        </span>
      </div>

      <div className="relative w-full sm:w-80">
        <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          placeholder="Search items by title, category..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl pl-9 pr-3.5 py-2 text-xs text-slate-900 dark:text-white outline-none focus:border-blue-500"
        />
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-slate-100 dark:border-slate-700 text-slate-400 uppercase text-[10px] tracking-wider">
              <th className="py-3 font-bold">Product Name</th>
              <th className="py-3 font-bold">Category</th>
              <th className="py-3 font-bold">Retail Price</th>
              <th className="py-3 font-bold">Current Stock</th>
              <th className="py-3 font-bold">Status</th>
              <th className="py-3 font-bold text-right">Adjust Stock</th>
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
                        <span className="text-[10px] text-slate-400">Brand: {p.brand}</span>
                      </div>
                    </div>
                  </td>

                  <td className="py-4 text-slate-600 dark:text-slate-300 font-medium">{p.category}</td>
                  <td className="py-4 font-black text-slate-900 dark:text-white">{formatPrice(p.finalPrice)}</td>

                  <td className="py-4">
                    <span className="font-extrabold text-sm text-slate-900 dark:text-white block">
                      {p.stock} units
                    </span>
                    <span className="text-[10px] text-slate-400">Min: 5 units</span>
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
                      {isOut ? 'Out of Stock' : isLow ? 'Low Stock' : 'In Stock'}
                    </span>
                  </td>

                  <td className="py-4 text-right">
                    <div className="flex items-center justify-end gap-1.5">
                      <button
                        onClick={() => handleAdjustStock(p, -1)}
                        className="w-7 h-7 rounded-lg bg-slate-100 dark:bg-slate-700 hover:bg-rose-100 hover:text-rose-600 flex items-center justify-center transition text-xs font-bold"
                        title="Reduce 1"
                      >
                        <Minus size={13} />
                      </button>
                      <button
                        onClick={() => handleAdjustStock(p, 1)}
                        className="w-7 h-7 rounded-lg bg-slate-100 dark:bg-slate-700 hover:bg-emerald-100 hover:text-emerald-600 flex items-center justify-center transition text-xs font-bold"
                        title="Add 1"
                      >
                        <Plus size={13} />
                      </button>
                      <button
                        onClick={() => handleAdjustStock(p, 10)}
                        className="px-2 py-1 rounded-lg bg-blue-50 dark:bg-blue-950/60 hover:bg-blue-600 hover:text-white text-blue-600 dark:text-blue-300 text-[11px] font-bold transition"
                        title="Restock +10"
                      >
                        +10
                      </button>
                    </div>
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
