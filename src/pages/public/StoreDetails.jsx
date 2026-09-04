import React, { useState, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  Store,
  MapPin,
  Clock,
  Phone,
  Mail,
  Star,
  Tag,
  Search,
  Grid,
  List,
  MessageSquare,
  Sparkles,
  Share2,
  Check
} from 'lucide-react';
import Breadcrumb from '../../components/common/Breadcrumb';
import ProductCard from '../../components/product/ProductCard';
import StarRating from '../../components/common/StarRating';
import EmptyState from '../../components/common/EmptyState';
import Modal from '../../components/common/Modal';
import QuickViewModal from '../../components/product/QuickViewModal';
import { useStoreData } from '../../context/StoreDataContext';
import { useReview } from '../../context/ReviewContext';
import { useNotification } from '../../context/NotificationContext';
import { useAuth } from '../../context/AuthContext';
import { useMallOperations } from '../../context/MallOperationsContext';
import { formatDate } from '../../utils/formatters';

export default function StoreDetails() {
  const { storeId } = useParams();
  const { stores, products, offers } = useStoreData();
  const { getReviewsByStore, addReview } = useReview();
  const { showToast } = useNotification();
  const { currentUser, isAuthenticated } = useAuth();
  const { sendDepartmentNotification, requestStoreAssistance } = useMallOperations();

  const [activeTab, setActiveTab] = useState('products'); // 'products' | 'offers' | 'reviews' | 'about'
  const [productSearch, setProductSearch] = useState('');
  const [viewLayout, setViewLayout] = useState('grid');
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  // Review Modal State
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewTitle, setReviewTitle] = useState('');
  const [reviewComment, setReviewComment] = useState('');

  const store = stores.find(s => s.id === storeId || s.slug === storeId) || stores[0];
  const storeReviews = getReviewsByStore(store.id);
  const storeOffers = offers.filter(o => o.storeId === store.id || o.store === store.name);

  const storeProducts = useMemo(() => {
    return products.filter(p => {
      const matchesStore = p.storeId === store.id || p.store === store.name;
      const matchesSearch =
        p.name.toLowerCase().includes(productSearch.toLowerCase()) ||
        p.category.toLowerCase().includes(productSearch.toLowerCase());
      return matchesStore && matchesSearch;
    });
  }, [products, store, productSearch]);

  const handleShareStore = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      showToast('Store link copied to clipboard!', 'success');
    }
  };

  const handleRequestAssistance = () => {
    requestStoreAssistance(store.name, store.floor, currentUser?.name || 'Customer', 'Shopper requested in-store assistance');
    showToast(`Floor assistance requested at ${store.name}! Store sales staff alerted.`, 'success', 'Stylist Dispatched');
  };

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    if (!reviewTitle.trim() || !reviewComment.trim()) {
      showToast('Please fill out all review fields.', 'error');
      return;
    }

    addReview({
      storeId: store.id,
      storeName: store.name,
      productId: storeProducts[0]?.id || 'store-review',
      productName: store.name,
      customerId: currentUser?.id || 'cust-demo',
      customerName: currentUser?.name || 'Mall Patron',
      avatar: currentUser?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
      rating: reviewRating,
      title: reviewTitle.trim(),
      comment: reviewComment.trim()
    });

    // Central notification to store_sales staff
    sendDepartmentNotification({
      targetRole: 'store_sales',
      title: 'New Customer Store Review',
      message: `${currentUser?.name || 'Customer'} posted a ${reviewRating}-star review for ${store.name}: "${reviewTitle.trim()}"`,
      module: 'Store Sales',
      customerName: currentUser?.name || 'Customer',
      referenceId: store.id,
      priority: reviewRating <= 2 ? 'High' : 'Low',
      link: '/staff/store',
      type: 'complaint'
    });

    setShowReviewModal(false);
    setReviewTitle('');
    setReviewComment('');
    showToast('Your verified store review has been posted! Store staff notified.', 'success', 'Review Submitted');
  };

  if (!store) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-12">
        <EmptyState
          icon="search"
          title="Store Not Found"
          description="The requested boutique could not be located in our directory."
          actionText="Back to Stores"
          actionLink="/stores"
        />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
      <Breadcrumb
        items={[
          { label: 'Stores', path: '/stores' },
          { label: store.name }
        ]}
      />

      {/* Store Hero Banner & Header */}
      <div className="relative rounded-3xl overflow-hidden bg-slate-950 border border-slate-200 dark:border-slate-800 shadow-xl">
        {/* Banner */}
        <div className="relative h-64 sm:h-80 w-full overflow-hidden">
          <img
            src={store.banner}
            alt={store.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/50 to-transparent" />

          <button
            onClick={handleShareStore}
            className="absolute top-4 right-4 p-2.5 rounded-xl bg-slate-900/80 backdrop-blur-md text-white hover:bg-slate-800 transition"
            title="Share Store Link"
          >
            <Share2 size={16} />
          </button>
        </div>

        {/* Store Profile Info Overlay */}
        <div className="relative z-10 px-6 sm:px-8 pb-8 -mt-20 flex flex-col md:flex-row items-start md:items-end justify-between gap-6 text-white">
          <div className="flex flex-col sm:flex-row items-start sm:items-end gap-5">
            {/* Logo */}
            <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-3xl overflow-hidden border-4 border-white dark:border-slate-900 shadow-2xl bg-white dark:bg-slate-900 shrink-0">
              <img src={store.logo} alt={store.name} className="w-full h-full object-cover" />
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center gap-2">
                <span className="bg-primary-600 text-white text-[11px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                  {store.category}
                </span>
                <span className="bg-slate-800/90 text-slate-300 text-[11px] font-bold px-2.5 py-0.5 rounded-full flex items-center gap-1">
                  <MapPin size={12} className="text-primary-400" />
                  <span>Slot {store.slotNumber} • {store.floor}</span>
                </span>
              </div>

              <h1 className="text-2xl sm:text-3xl font-black text-white">{store.name}</h1>

              <div className="flex items-center gap-3 pt-0.5">
                <StarRating rating={store.rating} reviewCount={store.reviewCount} />
                <span className="text-xs text-emerald-400 font-semibold">● Open Today ({store.openingHours.split('(')[0]})</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <Link
              to="/floor-directory"
              className="flex-1 sm:flex-none text-center bg-slate-800/90 hover:bg-slate-700 border border-slate-700 text-slate-200 font-bold px-4 py-2.5 rounded-xl text-xs transition flex items-center justify-center gap-1.5"
            >
              <MapPin size={14} className="text-primary-400" />
              <span>Locate on Map</span>
            </Link>

            <button
              type="button"
              onClick={handleRequestAssistance}
              className="flex-1 sm:flex-none text-center bg-[#242424] hover:bg-[#2B2B2B] border border-[#C9A227]/40 text-[#D4AF37] font-bold px-4 py-2.5 rounded-xl text-xs transition flex items-center justify-center gap-1.5"
            >
              <Sparkles size={14} />
              <span>Request Assistance</span>
            </button>

            <button
              onClick={() => setShowReviewModal(true)}
              className="flex-1 sm:flex-none text-center bg-primary-600 hover:bg-primary-500 text-white font-bold px-5 py-2.5 rounded-xl text-xs transition shadow-lg shadow-primary-600/25 flex items-center justify-center gap-1.5"
            >
              <MessageSquare size={14} />
              <span>Write Review</span>
            </button>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="border-b border-slate-200 dark:border-slate-800 flex items-center space-x-6 text-sm font-bold">
        <button
          onClick={() => setActiveTab('products')}
          className={`pb-3 transition relative flex items-center gap-2 ${
            activeTab === 'products'
              ? 'text-primary-600 dark:text-primary-400'
              : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <span>Store Products</span>
          <span className="bg-slate-100 dark:bg-slate-800 text-xs px-2 py-0.5 rounded-full">
            {storeProducts.length}
          </span>
          {activeTab === 'products' && (
            <div className="absolute bottom-0 inset-x-0 h-0.5 bg-primary-600" />
          )}
        </button>

        <button
          onClick={() => setActiveTab('offers')}
          className={`pb-3 transition relative flex items-center gap-2 ${
            activeTab === 'offers'
              ? 'text-primary-600 dark:text-primary-400'
              : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <span>Active Offers</span>
          {storeOffers.length > 0 && (
            <span className="bg-rose-500 text-white text-xs px-2 py-0.5 rounded-full font-extrabold">
              {storeOffers.length}
            </span>
          )}
          {activeTab === 'offers' && (
            <div className="absolute bottom-0 inset-x-0 h-0.5 bg-primary-600" />
          )}
        </button>

        <button
          onClick={() => setActiveTab('reviews')}
          className={`pb-3 transition relative flex items-center gap-2 ${
            activeTab === 'reviews'
              ? 'text-primary-600 dark:text-primary-400'
              : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <span>Customer Reviews</span>
          <span className="bg-slate-100 dark:bg-slate-800 text-xs px-2 py-0.5 rounded-full">
            {storeReviews.length}
          </span>
          {activeTab === 'reviews' && (
            <div className="absolute bottom-0 inset-x-0 h-0.5 bg-primary-600" />
          )}
        </button>

        <button
          onClick={() => setActiveTab('about')}
          className={`pb-3 transition relative ${
            activeTab === 'about'
              ? 'text-primary-600 dark:text-primary-400'
              : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <span>Boutique Info</span>
          {activeTab === 'about' && (
            <div className="absolute bottom-0 inset-x-0 h-0.5 bg-primary-600" />
          )}
        </button>
      </div>

      {/* TAB 1: PRODUCTS */}
      {activeTab === 'products' && (
        <div className="space-y-6">
          {/* Search & Layout Toggles */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="relative w-full sm:w-80">
              <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder={`Search inside ${store.name}...`}
                value={productSearch}
                onChange={(e) => setProductSearch(e.target.value)}
                className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl pl-9 pr-3.5 py-2.5 text-xs text-slate-900 dark:text-white outline-none focus:border-primary-500"
              />
            </div>

            <div className="flex items-center gap-2 self-end">
              <button
                onClick={() => setViewLayout('grid')}
                className={`p-2 rounded-xl border transition ${
                  viewLayout === 'grid'
                    ? 'bg-primary-600 text-white border-primary-600 shadow-sm'
                    : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                }`}
                title="Grid View"
              >
                <Grid size={16} />
              </button>
              <button
                onClick={() => setViewLayout('list')}
                className={`p-2 rounded-xl border transition ${
                  viewLayout === 'list'
                    ? 'bg-primary-600 text-white border-primary-600 shadow-sm'
                    : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                }`}
                title="List View"
              >
                <List size={16} />
              </button>
            </div>
          </div>

          {/* Product Grid */}
          {storeProducts.length > 0 ? (
            <div
              className={
                viewLayout === 'grid'
                  ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6'
                  : 'space-y-4'
              }
            >
              {storeProducts.map((p) => (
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
              title="No Products Found in Store"
              description={`No matching items found for "${productSearch}" in ${store.name}.`}
              actionText="Clear Product Search"
              onActionClick={() => setProductSearch('')}
            />
          )}
        </div>
      )}

      {/* TAB 2: OFFERS */}
      {activeTab === 'offers' && (
        <div className="space-y-6">
          {storeOffers.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {storeOffers.map((off) => (
                <div
                  key={off.id}
                  className="bg-gradient-to-tr from-slate-900 to-slate-800 text-white rounded-3xl p-6 border border-slate-700 flex flex-col justify-between space-y-4 shadow-xl"
                >
                  <div className="space-y-2">
                    <span className="bg-rose-600 text-white text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase">
                      {off.discountTag}
                    </span>
                    <h3 className="text-xl font-black">{off.title}</h3>
                    <p className="text-xs text-slate-300 leading-relaxed">{off.description}</p>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-slate-700/60">
                    <span className="text-xs text-slate-400">Valid until {off.validUntil}</span>
                    <button
                      onClick={() => {
                        if (navigator.clipboard) {
                          navigator.clipboard.writeText(off.code);
                          showToast(`Copied promo code "${off.code}"!`, 'success');
                        }
                      }}
                      className="bg-primary-600 hover:bg-primary-500 text-white px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5"
                    >
                      <Tag size={14} />
                      <span>Code: {off.code}</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <EmptyState
              icon="package"
              title="No Active Offers"
              description={`${store.name} currently has no active store promotional campaigns.`}
            />
          )}
        </div>
      )}

      {/* TAB 3: REVIEWS */}
      {activeTab === 'reviews' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
            <div>
              <h3 className="text-lg font-black text-slate-900 dark:text-white">Customer Reviews & Ratings</h3>
              <p className="text-xs text-slate-500">Verified shopper feedback from in-mall purchases.</p>
            </div>
            <button
              onClick={() => setShowReviewModal(true)}
              className="bg-primary-600 hover:bg-primary-700 text-white text-xs font-bold px-4 py-2.5 rounded-xl transition"
            >
              Write a Review
            </button>
          </div>

          <div className="space-y-4">
            {storeReviews.map((rev) => (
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
                      Store Owner Response:
                    </span>
                    <p className="text-slate-600 dark:text-slate-300">{rev.vendorResponse}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: ABOUT BOUTIQUE */}
      {activeTab === 'about' && (
        <div className="bg-white dark:bg-slate-800/80 rounded-3xl border border-slate-200 dark:border-slate-700/80 p-6 sm:p-8 space-y-6 shadow-sm">
          <h3 className="text-xl font-black text-slate-900 dark:text-white">
            About {store.name}
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
            {store.description}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 pt-4 border-t border-slate-100 dark:border-slate-800 text-xs">
            <div className="flex items-center gap-3 p-3 rounded-2xl bg-slate-50 dark:bg-slate-900/50">
              <MapPin size={18} className="text-primary-500" />
              <div>
                <p className="font-bold text-slate-900 dark:text-white">Location</p>
                <p className="text-slate-500">{store.floor} ({store.slotNumber})</p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3 rounded-2xl bg-slate-50 dark:bg-slate-900/50">
              <Clock size={18} className="text-emerald-500" />
              <div>
                <p className="font-bold text-slate-900 dark:text-white">Hours</p>
                <p className="text-slate-500">{store.openingHours}</p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3 rounded-2xl bg-slate-50 dark:bg-slate-900/50">
              <Phone size={18} className="text-blue-500" />
              <div>
                <p className="font-bold text-slate-900 dark:text-white">Concierge Phone</p>
                <p className="text-slate-500">{store.phone}</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Write Review Modal */}
      {showReviewModal && (
        <Modal
          isOpen={showReviewModal}
          onClose={() => setShowReviewModal(false)}
          title={`Review ${store.name}`}
          subtitle="Share your shopping experience with the SmartMall community"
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
                placeholder="e.g. Outstanding customer service and selection!"
                value={reviewTitle}
                onChange={(e) => setReviewTitle(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2 text-xs text-slate-900 dark:text-white outline-none focus:border-primary-500"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
                Detailed Review
              </label>
              <textarea
                required
                rows={4}
                placeholder="Describe product quality, in-store pickup speed, or boutique staff..."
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
