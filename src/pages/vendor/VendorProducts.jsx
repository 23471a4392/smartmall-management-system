import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  Package,
  PlusCircle,
  Search,
  Edit2,
  Trash2,
  Eye,
  Star,
  Tag,
  Boxes,
  AlertTriangle
} from 'lucide-react';
import { useStoreData } from '../../context/StoreDataContext';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { useNotification } from '../../context/NotificationContext';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import EmptyState from '../../components/common/EmptyState';

export default function VendorProducts() {
  const { stores, products, deleteProduct } = useStoreData();
  const { currentUser } = useAuth();
  const { formatPrice } = useTheme();
  const { showToast } = useNotification();

  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [productToDelete, setProductToDelete] = useState(null);

  const vendorStore = stores.find(s => s.id === currentUser?.storeId || s.vendorId === currentUser?.id) || stores[0];

  const vendorProducts = products.filter(
    p => p.storeId === vendorStore?.id || p.store === vendorStore?.name
  );

  const filteredProducts = useMemo(() => {
    return vendorProducts.filter((p) => {
      const matchesSearch =
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.category.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesCat = categoryFilter === 'all' || p.category === categoryFilter;

      return matchesSearch && matchesCat;
    });
  }, [vendorProducts, searchQuery, categoryFilter]);

  const handleDeleteConfirm = () => {
    if (productToDelete) {
      deleteProduct(productToDelete.id);
      showToast(`Deleted "${productToDelete.name}" from catalog.`, 'info');
      setProductToDelete(null);
    }
  };

  return (
    <div className="bg-white dark:bg-slate-800/90 rounded-3xl border border-slate-200 dark:border-slate-700/80 p-6 sm:p-8 space-y-6 shadow-sm">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100 dark:border-slate-700">
        <div>
          <h1 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2">
            <Package size={22} className="text-primary-600" />
            <span>Boutique Products ({vendorProducts.length})</span>
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Manage your store's live item catalog, pricing, and stock status.
          </p>
        </div>

        <Link
          to="/vendor/products/add"
          className="bg-primary-600 hover:bg-primary-700 text-white font-bold text-xs px-4 py-2.5 rounded-xl transition flex items-center gap-1.5 shadow-md self-start sm:self-center"
        >
          <PlusCircle size={15} />
          <span>Add New Product</span>
        </Link>
      </div>

      {/* Controls */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="relative w-full sm:w-80">
          <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search products by title, brand..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl pl-9 pr-3.5 py-2 text-xs text-slate-900 dark:text-white outline-none focus:border-primary-500"
          />
        </div>

        <span className="text-xs text-slate-500 self-end sm:self-center">
          Showing <b>{filteredProducts.length}</b> items
        </span>
      </div>

      {/* Products Table */}
      {filteredProducts.length > 0 ? (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-100 dark:border-slate-700 text-slate-400 uppercase text-[10px] tracking-wider">
                <th className="py-3 font-bold">Product Item</th>
                <th className="py-3 font-bold">Category</th>
                <th className="py-3 font-bold">Stock</th>
                <th className="py-3 font-bold">Original Price</th>
                <th className="py-3 font-bold">Final Price</th>
                <th className="py-3 font-bold">Rating</th>
                <th className="py-3 font-bold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-700/60">
              {filteredProducts.map((p) => (
                <tr key={p.id} className="hover:bg-slate-50 dark:hover:bg-slate-700/40 transition">
                  <td className="py-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={p.images[0] || p.image}
                        alt={p.name}
                        className="w-11 h-11 rounded-xl object-cover bg-slate-100 dark:bg-slate-700 shrink-0"
                      />
                      <div className="min-w-0 max-w-xs">
                        <Link
                          to={`/products/${p.id}`}
                          className="font-bold text-slate-900 dark:text-white hover:text-primary-600 transition block truncate"
                        >
                          {p.name}
                        </Link>
                        <span className="text-[10px] text-slate-400">Brand: {p.brand}</span>
                      </div>
                    </div>
                  </td>

                  <td className="py-4 text-slate-600 dark:text-slate-300 font-medium">
                    {p.category}
                  </td>

                  <td className="py-4">
                    <span
                      className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        p.stock === 0
                          ? 'bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300'
                          : p.stock <= 5
                          ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                          : 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                      }`}
                    >
                      {p.stock} in stock
                    </span>
                  </td>

                  <td className="py-4 text-slate-400">
                    {p.discountPercentage > 0 ? (
                      <span className="line-through">{formatPrice(p.price)}</span>
                    ) : (
                      formatPrice(p.price)
                    )}
                  </td>

                  <td className="py-4 font-black text-slate-900 dark:text-white">
                    {formatPrice(p.finalPrice)}
                  </td>

                  <td className="py-4 text-amber-500 font-bold">
                    ★ {p.rating} <span className="text-slate-400 font-normal">({p.reviewCount})</span>
                  </td>

                  <td className="py-4 text-right space-x-1.5">
                    <Link
                      to={`/vendor/products/edit/${p.id}`}
                      className="p-1.5 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition inline-block"
                      title="Edit Product"
                    >
                      <Edit2 size={14} />
                    </Link>
                    <button
                      onClick={() => setProductToDelete(p)}
                      className="p-1.5 rounded-lg text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition"
                      title="Delete Product"
                    >
                      <Trash2 size={14} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <EmptyState
          icon="package"
          title="No Products Found"
          description="Try clearing your search or add a new item to your boutique."
          actionText="Add First Product"
          actionLink="/vendor/products/add"
        />
      )}

      {/* Delete Confirm Dialog */}
      {productToDelete && (
        <ConfirmDialog
          isOpen={!!productToDelete}
          onClose={() => setProductToDelete(null)}
          onConfirm={handleDeleteConfirm}
          title={`Delete "${productToDelete.name}"`}
          message="Are you sure you want to delete this product? This will remove it from the public catalog."
          confirmText="Yes, Delete Product"
          isDestructive={true}
        />
      )}
    </div>
  );
}
