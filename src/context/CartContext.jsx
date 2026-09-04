import React, { createContext, useContext, useState, useEffect } from 'react';
import { initialCoupons } from '../data/initialCoupons';

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState(() => {
    const saved = localStorage.getItem('smartmall_cart_items');
    return saved ? JSON.parse(saved) : [];
  });

  const [appliedCoupon, setAppliedCoupon] = useState(() => {
    const saved = localStorage.getItem('smartmall_applied_coupon');
    return saved ? JSON.parse(saved) : null;
  });

  const [deliveryType, setDeliveryType] = useState('standard'); // 'standard' | 'express' | 'pickup'

  useEffect(() => {
    localStorage.setItem('smartmall_cart_items', JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    if (appliedCoupon) {
      localStorage.setItem('smartmall_applied_coupon', JSON.stringify(appliedCoupon));
    } else {
      localStorage.removeItem('smartmall_applied_coupon');
    }
  }, [appliedCoupon]);

  // Add item to cart
  const addToCart = (product, quantity = 1, options = {}) => {
    setCartItems(prev => {
      const existingIndex = prev.findIndex(
        item =>
          item.id === product.id &&
          item.selectedSize === options.size &&
          item.selectedColor === options.color
      );

      if (existingIndex > -1) {
        const updated = [...prev];
        const newQty = Math.min(
          product.stock || 99,
          updated[existingIndex].quantity + quantity
        );
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: newQty
        };
        return updated;
      } else {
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
          quantity: Math.min(product.stock || 99, quantity),
          selectedSize: options.size || null,
          selectedColor: options.color || null
        };
        return [...prev, newItem];
      }
    });
  };

  // Update item quantity
  const updateQuantity = (cartItemId, newQuantity, selectedSize = null, selectedColor = null) => {
    if (newQuantity <= 0) {
      removeFromCart(cartItemId, selectedSize, selectedColor);
      return;
    }

    setCartItems(prev =>
      prev.map(item => {
        if (
          item.id === cartItemId &&
          item.selectedSize === selectedSize &&
          item.selectedColor === selectedColor
        ) {
          return { ...item, quantity: Math.min(item.stock, newQuantity) };
        }
        return item;
      })
    );
  };

  // Remove item from cart
  const removeFromCart = (cartItemId, selectedSize = null, selectedColor = null) => {
    setCartItems(prev =>
      prev.filter(
        item =>
          !(
            item.id === cartItemId &&
            item.selectedSize === selectedSize &&
            item.selectedColor === selectedColor
          )
      )
    );
  };

  // Clear entire cart
  const clearCart = () => {
    setCartItems([]);
    setAppliedCoupon(null);
  };

  // Apply coupon code
  const applyCoupon = (code, availableCoupons = initialCoupons) => {
    const cleanCode = String(code).trim().toUpperCase();
    const coupon = availableCoupons.find(
      c => c.code.toUpperCase() === cleanCode && c.isActive
    );

    if (!coupon) {
      return { success: false, message: 'Invalid or expired coupon code.' };
    }

    const currentSubtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

    if (currentSubtotal < coupon.minOrderAmount) {
      return {
        success: false,
        message: `Minimum order subtotal of $${coupon.minOrderAmount} required for ${coupon.code}.`
      };
    }

    setAppliedCoupon(coupon);
    return { success: true, message: `Coupon ${coupon.code} applied successfully!`, coupon };
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
  };

  // Price Calculations
  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const totalItemsCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  let discountAmount = 0;
  if (appliedCoupon) {
    if (appliedCoupon.discountType === 'percentage') {
      discountAmount = (subtotal * appliedCoupon.discountValue) / 100;
      if (appliedCoupon.maxDiscountAmount) {
        discountAmount = Math.min(discountAmount, appliedCoupon.maxDiscountAmount);
      }
    } else if (appliedCoupon.discountType === 'fixed') {
      discountAmount = Math.min(subtotal, appliedCoupon.discountValue);
    } else if (appliedCoupon.discountType === 'shipping') {
      discountAmount = 0; // Handled in delivery calculation
    }
  }

  const taxableAmount = Math.max(0, subtotal - discountAmount);
  const tax = taxableAmount * 0.08; // 8% sales tax

  let deliveryFee = 0;
  if (deliveryType === 'pickup') {
    deliveryFee = 0;
  } else if (deliveryType === 'express') {
    deliveryFee = appliedCoupon?.discountType === 'shipping' ? 0 : 9.99;
  } else {
    // Standard delivery
    deliveryFee = (subtotal >= 75 || appliedCoupon?.discountType === 'shipping') ? 0 : 4.99;
  }

  const totalAmount = taxableAmount + tax + deliveryFee;

  return (
    <CartContext.Provider
      value={{
        cartItems,
        totalItemsCount,
        appliedCoupon,
        deliveryType,
        setDeliveryType,
        subtotal,
        discountAmount,
        tax,
        deliveryFee,
        totalAmount,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        applyCoupon,
        removeCoupon
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
