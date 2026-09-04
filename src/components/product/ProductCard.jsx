import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, Heart, Eye, Check, Store, MapPin, Sparkles } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { useTheme } from '../../context/ThemeContext';
import { useNotification } from '../../context/NotificationContext';
import StarRating from '../common/StarRating';
import Badge from '../common/Badge';

export default function ProductCard({ product, layout = 'grid', onQuickView }) {
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { formatPrice } = useTheme();
  const { showToast } = useNotification();
  const navigate = useNavigate();

  const [isAdded, setIsAdded] = useState(false);
  const inWishlist = isInWishlist(product.id);

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1);
    setIsAdded(true);
    showToast(`Added "${product.name}" to cart!`, 'success', 'Cart Updated');
    setTimeout(() => setIsAdded(false), 2000);
  };

  const handleWishlistToggle = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const added = toggleWishlist(product);
    showToast(
      added ? `Saved "${product.name}" to Wishlist!` : `Removed "${product.name}" from Wishlist.`,
      added ? 'success' : 'info'
    );
  };

  const handleQuickView = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (onQuickView) onQuickView(product);
  };

  // LIST LAYOUT
  if (layout === 'list') {
    return (
      <div className="group bg-[#242424] rounded-2xl border border-[#383838] hover:border-[#C9A227]/40 p-4 shadow-sm hover:shadow-xl transition-all flex flex-col sm:flex-row items-center gap-5">
        {/* Product Image */}
        <div className="relative w-full sm:w-48 h-48 rounded-xl overflow-hidden bg-[#1C1C1C] shrink-0">
          <img
            src={product.images && product.images[0] ? product.images[0] : 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80'}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
          />
          {product.discountPercentage > 0 && (
            <span className="absolute top-2 left-2 bg-[#C9A227] text-[#121212] text-[10px] font-black px-2 py-0.5 rounded-md uppercase tracking-wider shadow">
              {product.discountPercentage}% OFF
            </span>
          )}
        </div>

        {/* Product Info */}
        <div className="flex-1 min-w-0 space-y-2">
          <div className="flex items-center gap-2 text-[11px] text-[#888888]">
            <span className="font-bold text-[#D4AF37]">{product.category}</span>
            <span>•</span>
            <Link to={`/stores/${product.storeId}`} className="hover:underline flex items-center gap-1 text-[#B8B8B8] hover:text-[#D4AF37]">
              <Store size={12} />
              <span>{product.store}</span>
            </Link>
          </div>

          <Link to={`/products/${product.id}`} className="block">
            <h3 className="font-bold text-base text-[#F5F5F5] group-hover:text-[#D4AF37] transition line-clamp-1">
              {product.name}
            </h3>
          </Link>

          <p className="text-xs text-[#888888] line-clamp-2 leading-relaxed">
            {product.description}
          </p>

          <div className="flex items-center gap-3">
            <StarRating rating={product.rating} reviewCount={product.reviewCount} />
            <span className="text-[11px] text-emerald-400 font-medium">
              ● In Stock ({product.stock} units)
            </span>
          </div>
        </div>

        {/* Pricing & CTA */}
        <div className="w-full sm:w-44 flex sm:flex-col items-center sm:items-end justify-between sm:justify-center gap-3 shrink-0 sm:border-l sm:border-[#383838] sm:pl-5">
          <div className="text-left sm:text-right">
            <div className="text-lg font-black text-[#F5F5F5]">
              {formatPrice(product.finalPrice)}
            </div>
            {product.discountPercentage > 0 && (
              <div className="text-xs text-[#888888] line-through">
                {formatPrice(product.price)}
              </div>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleWishlistToggle}
              className={`p-2.5 rounded-xl border transition ${
                inWishlist
                  ? 'bg-rose-950/40 border-rose-800 text-rose-400'
                  : 'border-[#383838] bg-[#1C1C1C] text-[#B8B8B8] hover:text-[#D4AF37] hover:bg-[#2B2B2B]'
              }`}
              title={inWishlist ? 'Remove from Wishlist' : 'Add to Wishlist'}
            >
              <Heart size={16} className={inWishlist ? 'fill-rose-500' : ''} />
            </button>

            <button
              onClick={handleAddToCart}
              className={`px-4 py-2.5 rounded-xl font-bold text-xs transition flex items-center gap-1.5 shadow-gold ${
                isAdded ? 'bg-emerald-600 text-white' : 'bg-gradient-to-r from-[#C9A227] to-[#D4AF37] text-[#121212]'
              }`}
            >
              {isAdded ? (
                <>
                  <Check size={15} />
                  <span>Added</span>
                </>
              ) : (
                <>
                  <ShoppingBag size={15} />
                  <span>Add to Cart</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    );
  }

  // GRID LAYOUT (Default)
  return (
    <div className="group bg-[#242424] rounded-2xl border border-[#383838] hover:border-[#C9A227]/50 overflow-hidden shadow-sm hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 flex flex-col">
      {/* Image & Quick Action Overlay */}
      <div className="relative aspect-square overflow-hidden bg-[#1C1C1C]">
        <Link to={`/products/${product.id}`} className="block w-full h-full">
          <img
            src={product.images && product.images[0] ? product.images[0] : 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80'}
            alt={product.name}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-108 transition duration-700 ease-out"
          />
        </Link>

        {/* Discount Badge */}
        {product.discountPercentage > 0 && (
          <span className="absolute top-2.5 left-2.5 bg-gradient-to-r from-[#C9A227] to-[#D4AF37] text-[#121212] text-[10px] font-black px-2 py-0.5 rounded-md uppercase tracking-wider shadow-md">
            {product.discountPercentage}% OFF
          </span>
        )}

        {/* Trending / Flash Tag */}
        {product.isFlashDeal && (
          <span className="absolute top-2.5 right-2.5 bg-[#D4AF37] text-[#121212] text-[10px] font-black px-2 py-0.5 rounded-md uppercase tracking-wider shadow-md flex items-center gap-0.5">
            <Sparkles size={10} />
            <span>Flash</span>
          </span>
        )}

        {/* Hover Quick Action Buttons */}
        <div className="absolute inset-x-0 bottom-3 px-3 flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition duration-300 transform translate-y-2 group-hover:translate-y-0">
          <button
            onClick={handleQuickView}
            className="bg-[#1C1C1C]/90 backdrop-blur-md text-[#B8B8B8] hover:text-[#D4AF37] p-2.5 rounded-xl border border-[#383838] hover:border-[#C9A227]/40 shadow-lg hover:scale-105 transition"
            title="Quick Preview"
          >
            <Eye size={15} />
          </button>

          <button
            onClick={handleWishlistToggle}
            className={`p-2.5 rounded-xl shadow-lg backdrop-blur-md hover:scale-105 transition border border-[#383838] ${
              inWishlist
                ? 'bg-rose-500 text-white'
                : 'bg-[#1C1C1C]/90 text-[#B8B8B8] hover:text-[#D4AF37]'
            }`}
            title={inWishlist ? 'In Wishlist' : 'Add to Wishlist'}
          >
            <Heart size={15} className={inWishlist ? 'fill-white' : ''} />
          </button>

          <button
            onClick={handleAddToCart}
            className={`flex-1 py-2 px-3 rounded-xl font-black text-xs shadow-gold backdrop-blur-md transition flex items-center justify-center gap-1.5 ${
              isAdded ? 'bg-emerald-600 text-white' : 'bg-gradient-to-r from-[#C9A227] to-[#D4AF37] text-[#121212]'
            }`}
          >
            {isAdded ? (
              <>
                <Check size={14} />
                <span>Added</span>
              </>
            ) : (
              <>
                <ShoppingBag size={14} />
                <span>Add to Cart</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Card Info */}
      <div className="p-3.5 flex-1 flex flex-col justify-between space-y-2.5">
        <div>
          {/* Category & Store */}
          <div className="flex items-center justify-between text-[11px] text-[#888888] mb-1">
            <span className="font-bold text-[#D4AF37] truncate max-w-[50%]">
              {product.category}
            </span>
            <Link
              to={`/stores/${product.storeId}`}
              className="hover:underline text-[#888888] hover:text-[#D4AF37] truncate max-w-[45%] text-right"
            >
              {product.store}
            </Link>
          </div>

          {/* Product Name */}
          <Link to={`/products/${product.id}`} className="block">
            <h3 className="font-bold text-xs text-[#F5F5F5] group-hover:text-[#D4AF37] transition line-clamp-2 leading-snug">
              {product.name}
            </h3>
          </Link>
        </div>

        {/* Rating and Price */}
        <div className="pt-2 border-t border-[#333333] flex items-center justify-between">
          <StarRating rating={product.rating} reviewCount={product.reviewCount} size={12} />

          <div className="text-right">
            <div className="text-sm font-black text-[#F5F5F5] leading-tight">
              {formatPrice(product.finalPrice)}
            </div>
            {product.discountPercentage > 0 && (
              <div className="text-[10px] text-[#888888] line-through leading-none">
                {formatPrice(product.price)}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
