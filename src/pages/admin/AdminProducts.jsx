import React, { useState } from 'react';
import { Package, Search, Trash2, Edit2, Star, Tag, CheckCircle2 } from 'lucide-react';
import { useStoreData } from '../../context/StoreDataContext';
import { useTheme } from '../../context/ThemeContext';
import { useNotification } from '../../context/NotificationContext';
import ConfirmDialog from '../../components/common/ConfirmDialog';

export default function AdminProducts() {
  const { products, deleteProduct, updateProduct } = useStoreData();
  const { formatPrice } = useTheme();
  const { showToast } = useNotification();

  const [searchQuery, setSearchQuery] = useState('');
  const [productToDelete, setProductToDelete] = useState(null);

  const filtered = products.filter(
    p =>
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.store.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleDeleteConfirm = () => {
    if (productToDelete) {
      deleteProduct(productToDelete.id);
      showToast(`Removed "${productToDelete.name}" from catalog.`, 'info');
      setProductToDelete(null);
    }
  };

  const handleToggleTrending = (p) => {
    updateProduct(p.id, { isTrending: !p.isTrending });
    showToast(`Toggled trending status for "${p.name}".`, 'success');
  };

  return (
    <div className="bg-white dark:bg-slate-800/90 rounded-3xl border border-slate-200 dark:border-slate-700/80 p-6 sm:p-8 space-y-6 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100 dark:border-slate-700">
        <div>
          <h1 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2">
            <Package size={22} className="text-purple-600" />
            <span>Mall-Wide Products Catalog ({products.length})</span>
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Supervise inventory items listed across all 15+ tenant boutiques.
          </p>
        </div>

        <span className="bg-purple-50 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 font-bold text-xs px-3.5 py-1.5 rounded-full border border-purple-200 dark:border-purple-800 self-start sm:self-center">
          {filtered.length} Items Listed
        </span>
      </div>

      <div className="relative w-full sm:w-80">
        <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          placeholder="Search products by title, boutique, category..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl pl-9 pr-3.5 py-2 text-xs text-slate-900 dark:text-white outline-none focus:border-purple-500"
        />
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-slate-100 dark:border-slate-700 text-slate-400 uppercase text-[10px] tracking-wider">
              <th className="py-3 font-bold">Item Title</th>
              <th className="py-3 font-bold">Boutique Store</th>
              <th className="py-3 font-bold">Category</th>
              <th className="py-3 font-bold">Stock</th>
              <th className="py-3 font-bold">Final Price</th>
              <th className="py-3 font-bold">Trending</th>
              <th className="py-3 font-bold text-right">Actions</th>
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
                      className="w-10 h-10 rounded-xl object-cover ring-1 ring-slate-200 dark:ring-slate-700 shrink-0"
                    />
                    <div className="min-w-0 max-w-xs">
                      <p className="font-bold text-slate-900 dark:text-white truncate">{p.name}</p>
                      <span className="text-[10px] text-slate-400">Brand: {p.brand}</span>
                    </div>
                  </div>
                </td>

                <td className="py-4 font-extrabold text-purple-600 dark:text-purple-400">
                  {p.store}
                </td>

                <td className="py-4 text-slate-600 dark:text-slate-300 font-medium">{p.category}</td>
                <td className="py-4 font-bold text-slate-700 dark:text-slate-300">{p.stock} units</td>
                <td className="py-4 font-black text-slate-900 dark:text-white">{formatPrice(p.finalPrice)}</td>

                <td className="py-4">
                  <button
                    onClick={() => handleToggleTrending(p)}
                    className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase transition ${
                      p.isTrending
                        ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                        : 'bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300'
                    }`}
                  >
                    {p.isTrending ? 'Trending' : 'Standard'}
                  </button>
                </td>

                <td className="py-4 text-right">
                  <button
                    onClick={() => setProductToDelete(p)}
                    className="p-1.5 rounded-lg text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition"
                  >
                    <Trash2 size={14} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Delete Dialog */}
      {productToDelete && (
        <ConfirmDialog
          isOpen={!!productToDelete}
          onClose={() => setProductToDelete(null)}
          onConfirm={handleDeleteConfirm}
          title={`Remove "${productToDelete.name}"`}
          message="Are you sure you want to remove this product from the mall catalog?"
          confirmText="Yes, Remove Product"
          isDestructive={true}
        />
      )}
    </div>
  );
}
