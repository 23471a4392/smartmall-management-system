import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, Heart, Check, Store, ShieldCheck, ArrowRight } from 'lucide-react';
import Modal from '../common/Modal';
import StarRating from '../common/StarRating';
import ProductGallery from './ProductGallery';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { useTheme } from '../../context/ThemeContext';
import { useNotification } from '../../context/NotificationContext';

export default function QuickViewModal({ product, isOpen, onClose }) {
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { formatPrice } = useTheme();
  const { showToast } = useNotification();
  const navigate = useNavigate();

  const [quantity, setQuantity] = useState(1);
  const [isAdded, setIsAdded] = useState(false);

  if (!product) return null;

  const inWishlist = isInWishlist(product.id);

  const handleAddToCart = () => {
    addToCart(product, quantity);
    setIsAdded(true);
    showToast(`Added ${quantity}x "${product.name}" to cart!`, 'success', 'Cart Updated');
    setTimeout(() => setIsAdded(false), 2000);
  };

  const handleBuyNow = () => {
    addToCart(product, quantity);
    onClose();
    navigate('/customer/checkout');
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Quick Product Preview" maxWidth="max-w-4xl">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
        {/* Gallery */}
        <ProductGallery images={product.images} name={product.name} />

        {/* Info & Buy options */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-xs">
            <span className="bg-primary-100 dark:bg-primary-950/60 text-primary-700 dark:text-primary-300 font-bold px-2.5 py-0.5 rounded-full">
              {product.category}
            </span>
            <Link
              to={`/stores/${product.storeId}`}
              onClick={onClose}
              className="text-slate-500 hover:text-primary-600 dark:text-slate-400 flex items-center gap-1 font-medium"
            >
              <Store size={13} />
              <span>{product.store}</span>
            </Link>
          </div>

          <h2 className="text-xl font-black text-slate-900 dark:text-white leading-snug">
            {product.name}
          </h2>

          <div className="flex items-center gap-3">
            <StarRating rating={product.rating} reviewCount={product.reviewCount} />
            <span className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold">
              ● {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
            </span>
          </div>

          {/* Pricing */}
          <div className="p-4 bg-slate-50 dark:bg-slate-800/60 rounded-2xl flex items-baseline gap-3">
            <span className="text-2xl font-black text-slate-900 dark:text-white">
              {formatPrice(product.finalPrice)}
            </span>
            {product.discountPercentage > 0 && (
              <>
                <span className="text-sm text-slate-400 line-through">
                  {formatPrice(product.price)}
                </span>
                <span className="bg-rose-600 text-white text-[11px] font-extrabold px-2 py-0.5 rounded-md">
                  SAVE {product.discountPercentage}%
                </span>
              </>
            )}
          </div>

          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
            {product.description}
          </p>

          {/* Specifications Preview */}
          {product.specifications && Object.keys(product.specifications).length > 0 && (
            <div className="border-t border-slate-100 dark:border-slate-800 pt-3 space-y-1.5 text-xs">
              <h4 className="font-bold text-slate-900 dark:text-white mb-1">Key Specifications</h4>
              {Object.entries(product.specifications).slice(0, 3).map(([key, val]) => (
                <div key={key} className="flex justify-between text-slate-600 dark:text-slate-400">
                  <span className="font-medium text-slate-500">{key}:</span>
                  <span className="font-semibold text-slate-800 dark:text-slate-200">{val}</span>
                </div>
              ))}
            </div>
          )}

          {/* Quantity & Actions */}
          <div className="space-y-3 pt-2">
            <div className="flex items-center gap-3">
              <div className="flex items-center border border-slate-200 dark:border-slate-700 rounded-xl bg-slate-50 dark:bg-slate-800 px-2 py-1">
                <button
                  type="button"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-7 h-7 flex items-center justify-center font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition"
                >
                  -
                </button>
                <span className="w-10 text-center font-bold text-xs text-slate-900 dark:text-white">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity(Math.min(product.stock || 10, quantity + 1))}
                  className="w-7 h-7 flex items-center justify-center font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition"
                >
                  +
                </button>
              </div>

              <button
                type="button"
                onClick={() => toggleWishlist(product)}
                className={`p-2.5 rounded-xl border transition flex items-center justify-center ${
                  inWishlist
                    ? 'bg-rose-50 border-rose-200 text-rose-600 dark:bg-rose-950/60 dark:border-rose-800'
                    : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50'
                }`}
                title={inWishlist ? 'In Wishlist' : 'Add to Wishlist'}
              >
                <Heart size={18} className={inWishlist ? 'fill-rose-500' : ''} />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={handleAddToCart}
                className={`py-3 px-4 rounded-xl font-bold text-xs text-white transition flex items-center justify-center gap-2 shadow-sm ${
                  isAdded ? 'bg-emerald-600' : 'bg-primary-600 hover:bg-primary-700'
                }`}
              >
                {isAdded ? <Check size={16} /> : <ShoppingBag size={16} />}
                <span>{isAdded ? 'Added' : 'Add to Cart'}</span>
              </button>

              <button
                type="button"
                onClick={handleBuyNow}
                className="py-3 px-4 rounded-xl font-bold text-xs bg-slate-900 hover:bg-black dark:bg-slate-100 dark:hover:bg-white text-white dark:text-slate-900 transition flex items-center justify-center gap-2 shadow-sm"
              >
                <span>Buy Now</span>
                <ArrowRight size={15} />
              </button>
            </div>
          </div>

          <div className="pt-2 text-center">
            <Link
              to={`/products/${product.id}`}
              onClick={onClose}
              className="text-xs font-semibold text-primary-600 dark:text-primary-400 hover:underline inline-flex items-center gap-1"
            >
              <span>View full product details & reviews</span>
              <span>→</span>
            </Link>
          </div>
        </div>
      </div>
    </Modal>
  );
}
