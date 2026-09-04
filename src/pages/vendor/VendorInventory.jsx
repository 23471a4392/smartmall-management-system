import React, { useState } from 'react';
import { Boxes, Search, Plus, Minus, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { useStoreData } from '../../context/StoreDataContext';
import { useAuth } from '../../context/AuthContext';
import { useNotification } from '../../context/NotificationContext';
import { useTheme } from '../../context/ThemeContext';

export default function VendorInventory() {
  const { stores, products, updateProductStock } = useStoreData();
  const { currentUser } = useAuth();
  const { formatPrice } = useTheme();
  const { showToast } = useNotification();

  const [searchQuery, setSearchQuery] = useState('');
  const [filterStock, setFilterStock] = useState('all'); // 'all' | 'low' | 'out'

  const vendorStore = stores.find(s => s.id === currentUser?.storeId || s.vendorId === currentUser?.id) || stores[0];

  const vendorProducts = products.filter(
    p => p.storeId === vendorStore?.id || p.store === vendorStore?.name
  );

  const filtered = vendorProducts.filter((p) => {
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
    if (filterStock === 'low') return matchesSearch && p.stock > 0 && p.stock <= 5;
    if (filterStock === 'out') return matchesSearch && p.stock === 0;
    return matchesSearch;
  });

  const handleAdjustStock = (productId, name, delta) => {
    updateProductStock(productId, delta);
    showToast(`Adjusted inventory for "${name}" (${delta > 0 ? `+${delta}` : delta} units).`, 'info');
  };

  const handleBatchRestock = () => {
    vendorProducts.forEach((p) => {
      if (p.stock < 10) {
        updateProductStock(p.id, 20);
      }
    });
    showToast('Batch restocked all low-inventory items (+20 units each)!', 'success');
  };

  return (
    <div className="bg-white dark:bg-slate-800/90 rounded-3xl border border-slate-200 dark:border-slate-700/80 p-6 sm:p-8 space-y-6 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100 dark:border-slate-700">
        <div>
          <h1 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2">
            <Boxes size={22} className="text-primary-600" />
            <span>Inventory & Stock Modifiers</span>
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Real-time warehouse stock tracking and batch inventory replenishment.
          </p>
        </div>

        <button
          onClick={handleBatchRestock}
          className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs px-4 py-2.5 rounded-xl transition flex items-center gap-1.5 shadow-md self-start sm:self-center"
        >
          <Plus size={15} />
          <span>Batch Restock Low Items (+20)</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="relative w-full sm:w-80">
          <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search warehouse inventory..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl pl-9 pr-3.5 py-2 text-xs text-slate-900 dark:text-white outline-none focus:border-primary-500"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <button
            onClick={() => setFilterStock('all')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
              filterStock === 'all'
                ? 'bg-primary-600 text-white'
                : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300'
            }`}
          >
            All ({vendorProducts.length})
          </button>
          <button
            onClick={() => setFilterStock('low')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
              filterStock === 'low'
                ? 'bg-amber-600 text-white'
                : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300'
            }`}
          >
            Low Stock (&le; 5)
          </button>
          <button
            onClick={() => setFilterStock('out')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
              filterStock === 'out'
                ? 'bg-rose-600 text-white'
                : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300'
            }`}
          >
            Out of Stock (0)
          </button>
        </div>
      </div>

      {/* Inventory Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-slate-100 dark:border-slate-700 text-slate-400 uppercase text-[10px] tracking-wider">
              <th className="py-3 font-bold">Item</th>
              <th className="py-3 font-bold">Unit Price</th>
              <th className="py-3 font-bold">Current Stock</th>
              <th className="py-3 font-bold">Status</th>
              <th className="py-3 font-bold text-right">Quick Quantity Modifier</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-700/60">
            {filtered.map((p) => (
              <tr key={p.id} className="hover:bg-slate-50 dark:hover:bg-slate-700/40 transition">
                <td className="py-4">
                  <div className="flex items-center gap-3">
                    <img
                      src={p.images?.[0] || p.image}
                      alt={p.name}
                      className="w-10 h-10 rounded-xl object-cover shrink-0"
                    />
                    <div className="min-w-0 max-w-xs">
                      <p className="font-bold text-slate-900 dark:text-white truncate">{p.name}</p>
                      <span className="text-[10px] text-slate-400">{p.category}</span>
                    </div>
                  </div>
                </td>

                <td className="py-4 font-black text-slate-900 dark:text-white">
                  {formatPrice(p.finalPrice)}
                </td>

                <td className="py-4 font-black text-sm text-slate-900 dark:text-white">
                  {p.stock}
                </td>

                <td className="py-4">
                  <span
                    className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                      p.stock === 0
                        ? 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'
                        : p.stock <= 5
                        ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                        : 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                    }`}
                  >
                    {p.stock === 0 ? 'Out of Stock' : p.stock <= 5 ? 'Critical Stock' : 'Optimal'}
                  </span>
                </td>

                <td className="py-4 text-right space-x-1.5">
                  <button
                    onClick={() => handleAdjustStock(p.id, p.name, -1)}
                    disabled={p.stock <= 0}
                    className="px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-bold disabled:opacity-30 text-xs transition"
                  >
                    -1
                  </button>
                  <button
                    onClick={() => handleAdjustStock(p.id, p.name, 1)}
                    className="px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-bold text-xs transition"
                  >
                    +1
                  </button>
                  <button
                    onClick={() => handleAdjustStock(p.id, p.name, 10)}
                    className="px-2.5 py-1 rounded-lg bg-primary-50 dark:bg-primary-950/60 text-primary-700 dark:text-primary-300 border border-primary-200 dark:border-primary-800 font-bold text-xs transition"
                  >
                    +10
                  </button>
                  <button
                    onClick={() => handleAdjustStock(p.id, p.name, 25)}
                    className="px-2.5 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 font-bold text-xs transition"
                  >
                    +25
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
