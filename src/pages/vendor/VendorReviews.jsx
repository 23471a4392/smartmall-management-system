import React, { useState } from 'react';
import { Star, MessageSquare, Send, Reply, CheckCircle2 } from 'lucide-react';
import { useReview } from '../../context/ReviewContext';
import { useAuth } from '../../context/AuthContext';
import { useStoreData } from '../../context/StoreDataContext';
import { useNotification } from '../../context/NotificationContext';
import StarRating from '../../components/common/StarRating';
import Modal from '../../components/common/Modal';
import { formatDate } from '../../utils/formatters';

export default function VendorReviews() {
  const { getReviewsByStore, respondToReview } = useReview();
  const { currentUser } = useAuth();
  const { stores } = useStoreData();
  const { showToast } = useNotification();

  const vendorStore = stores.find(s => s.id === currentUser?.storeId || s.vendorId === currentUser?.id) || stores[0];
  const storeReviews = getReviewsByStore(vendorStore?.id);

  const [selectedReview, setSelectedReview] = useState(null);
  const [replyText, setReplyText] = useState('');

  const handleReplySubmit = (e) => {
    e.preventDefault();
    if (!replyText.trim()) return;

    respondToReview(selectedReview.id, replyText.trim());
    showToast('Merchant reply posted to customer review!', 'success', 'Reply Saved');
    setSelectedReview(null);
    setReplyText('');
  };

  return (
    <div className="bg-white dark:bg-slate-800/90 rounded-3xl border border-slate-200 dark:border-slate-700/80 p-6 sm:p-8 space-y-6 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100 dark:border-slate-700">
        <div>
          <h1 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2">
            <Star size={22} className="text-amber-500 fill-amber-500" />
            <span>Customer Reviews & Store Feedback ({storeReviews.length})</span>
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Monitor patron satisfaction and post official merchant replies.
          </p>
        </div>

        <div className="text-xs font-bold bg-amber-50 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 px-3 py-1.5 rounded-full border border-amber-200 dark:border-amber-800 self-start sm:self-center">
          ★ {vendorStore?.rating || 4.9} Average Store Rating
        </div>
      </div>

      <div className="space-y-4">
        {storeReviews.map((rev) => (
          <div
            key={rev.id}
            className="p-5 rounded-3xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-700 space-y-3"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <img
                  src={rev.avatar}
                  alt={rev.customerName}
                  className="w-10 h-10 rounded-full object-cover shrink-0"
                />
                <div>
                  <h4 className="font-bold text-sm text-slate-900 dark:text-white">{rev.customerName}</h4>
                  <span className="text-[10px] text-slate-400">
                    Product: <b>{rev.productName}</b> • {formatDate(rev.date)}
                  </span>
                </div>
              </div>

              <StarRating rating={rev.rating} />
            </div>

            <h5 className="font-bold text-xs text-slate-900 dark:text-white">{rev.title}</h5>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{rev.comment}</p>

            {rev.vendorResponse ? (
              <div className="p-3 bg-white dark:bg-slate-800 rounded-2xl border-l-4 border-emerald-500 text-xs space-y-1">
                <span className="font-bold text-emerald-600 dark:text-emerald-400">
                  Your Merchant Reply:
                </span>
                <p className="text-slate-600 dark:text-slate-300">{rev.vendorResponse}</p>
              </div>
            ) : (
              <button
                onClick={() => {
                  setSelectedReview(rev);
                  setReplyText('');
                }}
                className="mt-2 text-xs font-bold text-primary-600 dark:text-primary-400 hover:underline flex items-center gap-1"
              >
                <Reply size={13} />
                <span>Write Merchant Response</span>
              </button>
            )}
          </div>
        ))}
      </div>

      {/* Reply Modal */}
      {selectedReview && (
        <Modal
          isOpen={!!selectedReview}
          onClose={() => setSelectedReview(null)}
          title="Respond to Customer Review"
          subtitle={`Replying as ${vendorStore.name}`}
          maxWidth="max-w-md"
        >
          <form onSubmit={handleReplySubmit} className="space-y-4">
            <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded-2xl text-xs space-y-1">
              <p className="font-bold text-slate-900 dark:text-white">{selectedReview.customerName}: "{selectedReview.title}"</p>
              <p className="text-slate-500 italic">"{selectedReview.comment}"</p>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1">
                Your Official Merchant Response
              </label>
              <textarea
                rows={4}
                required
                placeholder="Thank the customer or explain your resolution policy..."
                value={replyText}
                onChange={(e) => setReplyText(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 dark:text-white outline-none focus:border-primary-500 resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-primary-600 hover:bg-primary-700 text-white font-bold py-3 rounded-xl transition shadow-md flex items-center justify-center gap-2 text-xs"
            >
              <Send size={15} />
              <span>Publish Official Reply</span>
            </button>
          </form>
        </Modal>
      )}
    </div>
  );
}
