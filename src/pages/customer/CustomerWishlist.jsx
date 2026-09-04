import React from 'react';
import { Heart, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { useWishlist } from '../../context/WishlistContext';
import { useCart } from '../../context/CartContext';
import { useTheme } from '../../context/ThemeContext';
import { useNotification } from '../../context/NotificationContext';
import ProductCard from '../../components/product/ProductCard';
import EmptyState from '../../components/common/EmptyState';

export default function CustomerWishlist() {
  const { wishlistItems, clearWishlist } = useWishlist();
  const { showToast } = useNotification();

  return (
    <div className="bg-white dark:bg-slate-800/90 rounded-3xl border border-slate-200 dark:border-slate-700/80 p-6 sm:p-8 space-y-6 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100 dark:border-slate-700">
        <div>
          <h1 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2">
            <Heart size={22} className="text-rose-500 fill-rose-500" />
            <span>My Saved Wishlist ({wishlistItems.length})</span>
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Keep track of items you love and move them to cart anytime.
          </p>
        </div>

        {wishlistItems.length > 0 && (
          <button
            onClick={() => {
              clearWishlist();
              showToast('Wishlist cleared.', 'info');
            }}
            className="text-xs font-bold text-rose-600 hover:underline flex items-center gap-1 self-start sm:self-center"
          >
            <Trash2 size={13} />
            <span>Clear All Saved</span>
          </button>
        )}
      </div>

      {wishlistItems.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {wishlistItems.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <EmptyState
          icon="wishlist"
          title="Your Wishlist is Empty"
          description="Explore our flagship stores and click the heart icon on any product to save it here."
          actionText="Browse Mall Catalog"
          actionLink="/products"
        />
      )}
    </div>
  );
}
