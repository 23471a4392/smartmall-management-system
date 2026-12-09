import React, { createContext, useContext, useState, useEffect } from 'react';
import { getAllReviews } from '../data/initialReviews';
import { readStorageJSON, writeStorageJSON } from '../utils/safeStorage';

const ReviewContext = createContext();

export function ReviewProvider({ children }) {
  const [reviews, setReviews] = useState(() => {
    const saved = readStorageJSON('smartmall_reviews_db', null);
    return Array.isArray(saved) ? saved : getAllReviews();
  });

  useEffect(() => {
    writeStorageJSON('smartmall_reviews_db', reviews);
  }, [reviews]);

  const addReview = (reviewData) => {
    const newRev = {
      id: `rev-${Date.now()}`,
      date: new Date().toISOString().slice(0, 10),
      helpfulCount: 0,
      verifiedPurchase: true,
      ...reviewData
    };
    setReviews(prev => [newRev, ...prev]);
    return newRev;
  };

  const updateReview = (reviewId, updatedData) => {
    setReviews(prev =>
      prev.map(r => (r.id === reviewId ? { ...r, ...updatedData } : r))
    );
  };

  const deleteReview = (reviewId) => {
    setReviews(prev => prev.filter(r => r.id !== reviewId));
  };

  const markHelpful = (reviewId) => {
    setReviews(prev =>
      prev.map(r =>
        r.id === reviewId ? { ...r, helpfulCount: (r.helpfulCount || 0) + 1 } : r
      )
    );
  };

  const addVendorResponse = (reviewId, responseText) => {
    setReviews(prev =>
      prev.map(r =>
        r.id === reviewId ? { ...r, vendorResponse: responseText } : r
      )
    );
  };

  const getReviewsByProduct = (productId) => {
    return reviews.filter(r => r.productId === productId);
  };

  const getReviewsByStore = (storeId) => {
    return reviews.filter(r => r.storeId === storeId);
  };

  const getReviewsByCustomer = (customerId) => {
    return reviews.filter(r => r.customerId === customerId);
  };

  return (
    <ReviewContext.Provider
      value={{
        reviews,
        addReview,
        updateReview,
        deleteReview,
        markHelpful,
        addVendorResponse,
        getReviewsByProduct,
        getReviewsByStore,
        getReviewsByCustomer
      }}
    >
      {children}
    </ReviewContext.Provider>
  );
}

export const useReview = () => useContext(ReviewContext);
