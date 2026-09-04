import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  ShoppingBag,
  Heart,
  Store,
  MapPin,
  ShieldCheck,
  Truck,
  RotateCcw,
  Check,
  Star,
  MessageSquare,
  Share2,
  Tag,
  ArrowRight
} from 'lucide-react';
import Breadcrumb from '../../components/common/Breadcrumb';
import ProductGallery from '../../components/product/ProductGallery';
import StarRating from '../../components/common/StarRating';
import ProductCard from '../../components/product/ProductCard';
import Modal from '../../components/common/Modal';
import EmptyState from '../../components/common/EmptyState';
import { useStoreData } from '../../context/StoreDataContext';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { useTheme } from '../../context/ThemeContext';
import { useNotification } from '../../context/NotificationContext';
import { useReview } from '../../context/ReviewContext';
import { useAuth } from '../../context/AuthContext';
import { formatDate } from '../../utils/formatters';

export default function ProductDetails() {
  const { productId } = useParams();
  const { products, stores } = useStoreData();
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { formatPrice } = useTheme();
  const { showToast } = useNotification();
  const { getReviewsByProduct, addReview } = useReview();
  const { currentUser } = useAuth();
  const navigate = useNavigate();

  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState('Standard');
  const [selectedColor, setSelectedColor] = useState('Default');
  const [isAdded, setIsAdded] = useState(false);

  // Review Modal State
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewTitle, setReviewTitle] = useState('');
  const [reviewComment, setReviewComment] = useState('');

  const product = products.find(p => p.id === productId || p.slug === productId) || products[0];
  const reviews = getReviewsByProduct(product?.id || '');
  const inWishlist = isInWishlist(product?.id);

  // Related products from same category
  const relatedProducts = products
    .filter(p => p.category === product?.category && p.id !== product?.id)
    .slice(0, 4);

  const handleAddToCart = () => {
    addToCart(product, quantity, { size: selectedSize, color: selectedColor });
    setIsAdded(true);
    showToast(`Added ${quantity}x "${product.name}" to cart!`, 'success', 'Cart Updated');
    setTimeout(() => setIsAdded(false), 2000);
  };

  const handleBuyNow = () => {
    addToCart(product, quantity, { size: selectedSize, color: selectedColor });
    navigate('/customer/checkout');
  };

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      showToast('Product link copied to clipboard!', 'success');
    }
  };

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    if (!reviewTitle.trim() || !reviewComment.trim()) {
      showToast('Please fill in headline and comment.', 'error');
      return;
    }

    addReview({
      productId: product.id,
      productName: product.name,
      storeId: product.storeId,
      storeName: product.store,
      customerId: currentUser?.id || 'cust-demo',
      customerName: currentUser?.name || 'Verified Buyer',
      avatar: currentUser?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
      rating: reviewRating,
      title: reviewTitle.trim(),
      comment: reviewComment.trim()
    });

    setShowReviewModal(false);
    setReviewTitle('');
    setReviewComment('');
    showToast('Your verified product review has been submitted!', 'success', 'Review Added');
  };

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-12">
        <EmptyState
          icon="search"
          title="Product Not Found"
          description="The item you are looking for is no longer available in our mall catalog."
          actionText="Return to Catalog"
          actionLink="/products"
        />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-12">
      <Breadcrumb
        items={[
          { label: 'Products', path: '/products' },
          { label: product.category, path: `/products?category=${encodeURIComponent(product.category)}` },
          { label: product.name }
        ]}
      />

      {/* Main Product Inspection Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Gallery on Left (5 Cols) */}
        <div className="lg:col-span-5 sticky top-24">
          <ProductGallery images={product.images} name={product.name} />
        </div>

        {/* Product Details & Actions on Right (7 Cols) */}
        <div className="lg:col-span-7 space-y-6">
          {/* Header Info */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="bg-primary-100 dark:bg-primary-950/60 text-primary-700 dark:text-primary-300 text-xs font-bold px-3 py-0.5 rounded-full">
                  {product.category}
                </span>
                <span className="text-xs text-slate-400">Brand: <b>{product.brand}</b></span>
              </div>

              <button
                onClick={handleShare}
                className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-primary-600 transition"
                title="Share Product"
              >
                <Share2 size={16} />
              </button>
            </div>

            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white leading-tight">
              {product.name}
            </h1>

            {/* Store & Ratings Link */}
            <div className="flex flex-wrap items-center gap-4 text-xs pt-1">
              <Link
                to={`/stores/${product.storeId}`}
                className="hover:underline text-primary-600 dark:text-primary-400 font-bold flex items-center gap-1.5"
              >
                <Store size={14} />
                <span>Available at {product.store}</span>
              </Link>

              <span>•</span>
              <StarRating rating={product.rating} reviewCount={product.reviewCount} />

              <span>•</span>
              <span className="text-emerald-600 dark:text-emerald-400 font-bold">
                ● {product.stock > 0 ? `In Stock (${product.stock} available)` : 'Sold Out'}
              </span>
            </div>
          </div>

          {/* Pricing Box */}
          <div className="p-5 rounded-3xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-baseline gap-3">
                <span className="text-3xl font-black text-slate-900 dark:text-white">
                  {formatPrice(product.finalPrice)}
                </span>
                {product.discountPercentage > 0 && (
                  <span className="text-base text-slate-400 line-through">
                    {formatPrice(product.price)}
                  </span>
                )}
              </div>
              {product.discountPercentage > 0 && (
                <div className="text-xs text-emerald-600 dark:text-emerald-400 font-bold flex items-center gap-1">
                  <Tag size={13} />
                  <span>You save {formatPrice(product.price - product.finalPrice)} ({product.discountPercentage}% OFF)</span>
                </div>
              )}
            </div>

            <span className="text-xs text-slate-400 bg-white dark:bg-slate-900 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 self-start sm:self-center">
              Inclusive of all taxes
            </span>
          </div>

          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            {product.description}
          </p>

          {/* Size / Variant Selector (if applicable) */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block">
              Size / Variant:
            </label>
            <div className="flex items-center gap-2">
              {['Small', 'Medium', 'Large', 'Standard Edition'].map((sz) => (
                <button
                  key={sz}
                  type="button"
                  onClick={() => setSelectedSize(sz)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold border transition ${
                    selectedSize === sz
                      ? 'bg-primary-600 text-white border-primary-600 shadow-sm'
                      : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  {sz}
                </button>
              ))}
            </div>
          </div>

          {/* Quantity & CTA Buttons */}
          <div className="space-y-4 pt-2 border-t border-slate-100 dark:border-slate-800">
            <div className="flex items-center gap-4">
              {/* Quantity Picker */}
              <div className="flex items-center border border-slate-200 dark:border-slate-700 rounded-2xl bg-slate-50 dark:bg-slate-800 px-2 py-1">
                <button
                  type="button"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-8 h-8 flex items-center justify-center font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-xl transition"
                >
                  -
                </button>
                <span className="w-12 text-center font-bold text-sm text-slate-900 dark:text-white">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity(Math.min(product.stock || 10, quantity + 1))}
                  className="w-8 h-8 flex items-center justify-center font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-xl transition"
                >
                  +
                </button>
              </div>

              {/* Wishlist Button */}
              <button
                type="button"
                onClick={() => {
                  const added = toggleWishlist(product);
                  showToast(
                    added ? `Saved "${product.name}" to Wishlist!` : `Removed from Wishlist.`,
                    added ? 'success' : 'info'
                  );
                }}
                className={`p-3 rounded-2xl border transition flex items-center gap-2 text-xs font-bold ${
                  inWishlist
                    ? 'bg-rose-50 border-rose-200 text-rose-600 dark:bg-rose-950/60 dark:border-rose-800'
                    : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                }`}
              >
                <Heart size={18} className={inWishlist ? 'fill-rose-500' : ''} />
                <span className="hidden sm:inline">{inWishlist ? 'In Wishlist' : 'Add to Wishlist'}</span>
              </button>
            </div>

            {/* Main Action Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <button
                type="button"
                onClick={handleAddToCart}
                className={`py-3.5 px-6 rounded-2xl font-bold text-sm text-white transition flex items-center justify-center gap-2 shadow-lg ${
                  isAdded ? 'bg-emerald-600' : 'bg-primary-600 hover:bg-primary-700 shadow-primary-600/25'
                }`}
              >
                {isAdded ? <Check size={18} /> : <ShoppingBag size={18} />}
                <span>{isAdded ? 'Added to Cart' : 'Add to Cart'}</span>
              </button>

              <button
                type="button"
                onClick={handleBuyNow}
                className="py-3.5 px-6 rounded-2xl font-bold text-sm bg-slate-950 hover:bg-black dark:bg-white dark:hover:bg-slate-100 text-white dark:text-slate-950 transition flex items-center justify-center gap-2 shadow-lg"
              >
                <span>Buy Now with 1-Click</span>
                <ArrowRight size={18} />
              </button>
            </div>
          </div>

          {/* Delivery & Assurance Badges */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-slate-100 dark:border-slate-800 text-xs">
            <div className="flex items-center gap-2.5 p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/50">
              <Truck size={18} className="text-primary-500" />
              <div>
                <p className="font-bold text-slate-900 dark:text-white">Mall Pickup</p>
                <p className="text-[10px] text-slate-400">Ready in 15 mins</p>
              </div>
            </div>

            <div className="flex items-center gap-2.5 p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/50">
              <ShieldCheck size={18} className="text-emerald-500" />
              <div>
                <p className="font-bold text-slate-900 dark:text-white">Authentic Certified</p>
                <p className="text-[10px] text-slate-400">Authorized Retailer</p>
              </div>
            </div>

            <div className="flex items-center gap-2.5 p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/50">
              <RotateCcw size={18} className="text-amber-500" />
              <div>
                <p className="font-bold text-slate-900 dark:text-white">30-Day Returns</p>
                <p className="text-[10px] text-slate-400">At Mall Concierge</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Specifications & Technical Details */}
      <div className="bg-white dark:bg-slate-800/80 rounded-3xl border border-slate-200 dark:border-slate-700/80 p-6 sm:p-8 space-y-6 shadow-sm">
        <h3 className="text-lg font-black text-slate-900 dark:text-white">
          Product Specifications & Features
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          {product.specifications &&
            Object.entries(product.specifications).map(([key, value]) => (
              <div
                key={key}
                className="flex items-center justify-between p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-100 dark:border-slate-800"
              >
                <span className="font-bold text-slate-500 dark:text-slate-400">{key}</span>
                <span className="font-semibold text-slate-900 dark:text-slate-100 text-right">
                  {value}
                </span>
              </div>
            ))}
        </div>
      </div>

      {/* Customer Reviews Section */}
      <div className="space-y-6">
        <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-slate-800">
          <div>
            <h3 className="text-xl font-black text-slate-900 dark:text-white">
              Customer Reviews ({reviews.length})
            </h3>
            <p className="text-xs text-slate-500">Verified buyers from SmartMall</p>
          </div>

          <button
            onClick={() => setShowReviewModal(true)}
            className="bg-primary-600 hover:bg-primary-700 text-white font-bold text-xs px-4 py-2.5 rounded-xl transition flex items-center gap-1.5 shadow-sm"
          >
            <MessageSquare size={14} />
            <span>Write a Review</span>
          </button>
        </div>

        {reviews.length > 0 ? (
          <div className="space-y-4">
            {reviews.map((rev) => (
              <div
                key={rev.id}
                className="bg-white dark:bg-slate-800/80 rounded-2xl border border-slate-200 dark:border-slate-700/80 p-5 space-y-3 shadow-sm"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <img
                      src={rev.avatar}
                      alt={rev.customerName}
                      className="w-10 h-10 rounded-full object-cover"
                    />
                    <div>
                      <h4 className="font-bold text-sm text-slate-900 dark:text-white">
                        {rev.customerName}
                      </h4>
                      <p className="text-[10px] text-slate-400">{formatDate(rev.date)}</p>
                    </div>
                  </div>
                  <StarRating rating={rev.rating} />
                </div>

                <h5 className="font-bold text-xs text-slate-900 dark:text-white">{rev.title}</h5>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {rev.comment}
                </p>

                {rev.vendorResponse && (
                  <div className="bg-slate-50 dark:bg-slate-900/60 rounded-xl p-3 border-l-4 border-primary-500 text-xs space-y-1">
                    <span className="font-bold text-primary-600 dark:text-primary-400">
                      Store Owner ({product.store}) Response:
                    </span>
                    <p className="text-slate-600 dark:text-slate-300">{rev.vendorResponse}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        ) : (
          <EmptyState
            icon="orders"
            title="No Reviews Yet"
            description="Be the first customer to review this product!"
            actionText="Write First Review"
            onActionClick={() => setShowReviewModal(true)}
          />
        )}
      </div>

      {/* Related Products Section */}
      {relatedProducts.length > 0 && (
        <div className="space-y-6 pt-6 border-t border-slate-200 dark:border-slate-800">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-black text-slate-900 dark:text-white">
              Related Products from {product.category}
            </h3>
            <Link
              to={`/products?category=${encodeURIComponent(product.category)}`}
              className="text-xs font-bold text-primary-600 dark:text-primary-400 hover:underline"
            >
              View More →
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      )}

      {/* Write Review Modal */}
      {showReviewModal && (
        <Modal
          isOpen={showReviewModal}
          onClose={() => setShowReviewModal(false)}
          title={`Review: ${product.name}`}
          subtitle={`Purchased at ${product.store}`}
          maxWidth="max-w-md"
        >
          <form onSubmit={handleReviewSubmit} className="space-y-4">
            <div>
              <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
                Your Rating
              </label>
              <StarRating
                rating={reviewRating}
                interactive={true}
                size={24}
                onRatingChange={(r) => setReviewRating(r)}
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
                Review Headline
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Excellent build quality and fit!"
                value={reviewTitle}
                onChange={(e) => setReviewTitle(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2 text-xs text-slate-900 dark:text-white outline-none focus:border-primary-500"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
                Detailed Feedback
              </label>
              <textarea
                required
                rows={4}
                placeholder="Share your thoughts on material, packaging, durability..."
                value={reviewComment}
                onChange={(e) => setReviewComment(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2 text-xs text-slate-900 dark:text-white outline-none focus:border-primary-500 resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-primary-600 hover:bg-primary-700 text-white font-bold py-3 rounded-xl transition shadow-md flex items-center justify-center gap-2 text-xs"
            >
              <Check size={16} />
              <span>Submit Verified Review</span>
            </button>
          </form>
        </Modal>
      )}
    </div>
  );
}
