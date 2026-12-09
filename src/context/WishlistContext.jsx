import React, { createContext, useContext, useState, useEffect } from 'react';
import { useCart } from './CartContext';
import { readStorageJSON, writeStorageJSON } from '../utils/safeStorage';

const WishlistContext = createContext();

export function WishlistProvider({ children }) {
  const [wishlistItems, setWishlistItems] = useState(() => {
    const saved = readStorageJSON('smartmall_wishlist', []);
    return Array.isArray(saved) ? saved : [];
  });

  const { addToCart } = useCart();

  useEffect(() => {
    writeStorageJSON('smartmall_wishlist', wishlistItems);
  }, [wishlistItems]);

  const addToWishlist = (product) => {
    setWishlistItems(prev => {
      if (prev.some(item => item.id === product.id)) return prev;
      const newItem = {
        id: product.id,
        name: product.name,
        slug: product.slug,
        category: product.category,
        store: product.store,
        storeId: product.storeId,
        price: Number(product.finalPrice || product.price),
        originalPrice: Number(product.price),
        image: product.images && product.images.length > 0 ? product.images[0] : '',
        stock: product.stock || 10,
        rating: product.rating || 4.8,
        discountPercentage: product.discountPercentage || 0,
        addedAt: new Date().toISOString()
      };
      return [...prev, newItem];
    });
  };

  const removeFromWishlist = (productId) => {
    setWishlistItems(prev => prev.filter(item => item.id !== productId));
  };

  const toggleWishlist = (product) => {
    if (isInWishlist(product.id)) {
      removeFromWishlist(product.id);
      return false;
    } else {
      addToWishlist(product);
      return true;
    }
  };

  const isInWishlist = (productId) => {
    return wishlistItems.some(item => item.id === productId);
  };

  const moveToCart = (product) => {
    addToCart(product, 1);
    removeFromWishlist(product.id);
  };

  const clearWishlist = () => {
    setWishlistItems([]);
  };

  return (
    <WishlistContext.Provider
      value={{
        wishlistItems,
        wishlistCount: wishlistItems.length,
        addToWishlist,
        removeFromWishlist,
        toggleWishlist,
        isInWishlist,
        moveToCart,
        clearWishlist
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
}

export const useWishlist = () => useContext(WishlistContext);
