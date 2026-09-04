import React, { useState } from 'react';
import { Star, MessageSquare, ThumbsUp, Trash2, Edit2, Store } from 'lucide-react';
import { useReview } from '../../context/ReviewContext';
import { useAuth } from '../../context/AuthContext';
import { useNotification } from '../../context/NotificationContext';
import StarRating from '../../components/common/StarRating';
import EmptyState from '../../components/common/EmptyState';
import { formatDate } from '../../utils/formatters';

export default function CustomerReviews() {
  const { reviews, getReviewsByCustomer, deleteReview, markHelpful } = useReview();
  const { currentUser } = useAuth();
  const { showToast } = useNotification();

  const myReviews = getReviewsByCustomer(currentUser?.id || 'usr-customer-001');

  return (
    <div className="bg-white dark:bg-slate-800/90 rounded-3xl border border-slate-200 dark:border-slate-700/80 p-6 sm:p-8 space-y-6 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100 dark:border-slate-700">
        <div>
          <h1 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2">
            <Star size={22} className="text-amber-500 fill-amber-500" />
            <span>My Product & Store Reviews ({myReviews.length})</span>
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Verified feedback submitted for mall boutiques and products.
          </p>
        </div>
      </div>

      {myReviews.length > 0 ? (
        <div className="space-y-4">
          {myReviews.map((rev) => (
            <div
              key={rev.id}
              className="p-5 rounded-3xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-700/80 space-y-3"
            >
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-[10px] font-bold text-primary-600 dark:text-primary-400 uppercase tracking-wider block">
                    {rev.storeName} • {rev.productName}
                  </span>
                  <h3 className="font-bold text-sm text-slate-900 dark:text-white mt-0.5">{rev.title}</h3>
                  <p className="text-[10px] text-slate-400">{formatDate(rev.date)}</p>
                </div>

                <StarRating rating={rev.rating} />
              </div>

              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                {rev.comment}
              </p>

              {rev.vendorResponse && (
                <div className="p-3 bg-white dark:bg-slate-800 rounded-2xl border-l-4 border-primary-500 text-xs space-y-1">
                  <span className="font-bold text-primary-600 dark:text-primary-400">
                    Response from {rev.storeName}:
                  </span>
                  <p className="text-slate-600 dark:text-slate-300">{rev.vendorResponse}</p>
                </div>
              )}

              <div className="pt-2 border-t border-slate-200/60 dark:border-slate-700 flex items-center justify-between text-xs">
                <button
                  onClick={() => {
                    markHelpful(rev.id);
                    showToast('Thank you for your feedback!', 'success');
                  }}
                  className="flex items-center gap-1.5 text-slate-500 hover:text-primary-600 font-semibold"
                >
                  <ThumbsUp size={13} />
                  <span>Helpful ({rev.helpfulCount || 0})</span>
                </button>

                <button
                  onClick={() => {
                    deleteReview(rev.id);
                    showToast('Review deleted.', 'info');
                  }}
                  className="text-rose-600 hover:underline flex items-center gap-1 font-semibold"
                >
                  <Trash2 size={13} />
                  <span>Delete Review</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <EmptyState
          icon="orders"
          title="No Reviews Submitted"
          description="Share your feedback on products purchased from SmartMall."
          actionText="Browse Products to Review"
          actionLink="/products"
        />
      )}
    </div>
  );
}
