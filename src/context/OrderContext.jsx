import React, { createContext, useContext, useState, useEffect } from 'react';
import { getAllOrders } from '../data/initialOrders';
import { readStorageJSON, writeStorageJSON } from '../utils/safeStorage';

const OrderContext = createContext();

export function OrderProvider({ children }) {
  const [orders, setOrders] = useState(() => {
    const saved = readStorageJSON('smartmall_orders_db', null);
    return Array.isArray(saved) ? saved : getAllOrders();
  });

  useEffect(() => {
    writeStorageJSON('smartmall_orders_db', orders);
  }, [orders]);

  // Create order from checkout
  const createOrder = (orderData) => {
    const timestamp = new Date().toISOString();
    const orderNum = Math.floor(10000 + Math.random() * 90000);
    const newOrderId = `ORD-${orderNum}`;

    const newOrder = {
      id: newOrderId,
      orderNumber: `SM-2024-${orderNum}`,
      customerId: orderData.customerId || 'usr-customer-001',
      customerName: orderData.customerName || 'Customer',
      customerEmail: orderData.customerEmail || 'customer@smartmall.com',
      customerPhone: orderData.customerPhone || '+1 (555) 987-6543',
      items: orderData.items || [],
      subtotal: orderData.subtotal || 0,
      discount: orderData.discount || 0,
      couponCode: orderData.couponCode || null,
      tax: orderData.tax || 0,
      deliveryFee: orderData.deliveryFee || 0,
      deliveryType: orderData.deliveryType || 'Standard Delivery',
      totalAmount: orderData.totalAmount || 0,
      paymentMethod: orderData.paymentMethod || 'Credit Card',
      paymentStatus: 'Paid',
      status: 'Placed',
      createdAt: timestamp,
      estimatedDelivery: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString(),
      shippingAddress: orderData.shippingAddress || {},
      timeline: [
        {
          status: 'Placed',
          title: 'Order Placed',
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          note: 'Order successfully placed via SmartMall platform',
          completed: true
        },
        { status: 'Confirmed', title: 'Order Confirmed', time: null, note: 'Store acknowledged order', completed: false },
        { status: 'Processing', title: 'Processing', time: null, note: 'Items being picked from inventory', completed: false },
        { status: 'Packed', title: 'Packed', time: null, note: 'Package sealed in eco-packaging', completed: false },
        { status: 'Shipped', title: 'Shipped', time: null, note: 'Handed over to SmartMall Courier', completed: false },
        { status: 'Out for Delivery', title: 'Out for Delivery', time: null, note: 'Courier out on transit route', completed: false },
        { status: 'Delivered', title: 'Delivered', time: null, note: 'Package handed over to recipient', completed: false }
      ],
      trackingInfo: {
        courier: 'SmartMall Rapid Courier',
        trackingNumber: `SML-${Math.floor(10000000 + Math.random() * 90000000)}`,
        driverName: 'Liam Carter',
        driverPhone: '+1 (555) 321-4455',
        currentLocation: 'Mall Logistics Fulfillment Center Hub A'
      }
    };

    setOrders(prev => [newOrder, ...prev]);
    return newOrder;
  };

  // Update order status (used by Vendor & Admin)
  const updateOrderStatus = (orderId, newStatus, note = '') => {
    setOrders(prev =>
      prev.map(order => {
        if (order.id === orderId) {
          const statusOrder = [
            'Placed',
            'Confirmed',
            'Processing',
            'Packed',
            'Shipped',
            'Out for Delivery',
            'Delivered'
          ];
          const newStatusIdx = statusOrder.indexOf(newStatus);

          const updatedTimeline = order.timeline.map((step, idx) => {
            const stepIdx = statusOrder.indexOf(step.status);
            if (newStatus === 'Cancelled') {
              return step;
            }
            if (stepIdx <= newStatusIdx && stepIdx !== -1) {
              return {
                ...step,
                completed: true,
                time: step.time || new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                note: step.status === newStatus && note ? note : step.note
              };
            }
            return step;
          });

          if (newStatus === 'Cancelled') {
            updatedTimeline.push({
              status: 'Cancelled',
              title: 'Order Cancelled',
              time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
              note: note || 'Order was cancelled and refund process initiated.',
              completed: true
            });
          }

          return {
            ...order,
            status: newStatus,
            paymentStatus: newStatus === 'Cancelled' ? 'Refunded' : order.paymentStatus,
            timeline: updatedTimeline
          };
        }
        return order;
      })
    );
  };

  // Cancel order (by Customer or Admin)
  const cancelOrder = (orderId, reason = 'Cancelled by user request') => {
    updateOrderStatus(orderId, 'Cancelled', reason);
  };

  const getOrderById = (orderId) => {
    return orders.find(o => o.id === orderId || o.orderNumber === orderId);
  };

  const getOrdersByCustomer = (customerId) => {
    return orders.filter(o => o.customerId === customerId || customerId === 'usr-customer-001');
  };

  const getOrdersByStore = (storeId) => {
    return orders.filter(o => o.items.some(item => item.storeId === storeId));
  };

  return (
    <OrderContext.Provider
      value={{
        orders,
        createOrder,
        updateOrderStatus,
        cancelOrder,
        getOrderById,
        getOrdersByCustomer,
        getOrdersByStore
      }}
    >
      {children}
    </OrderContext.Provider>
  );
}

export const useOrder = () => useContext(OrderContext);
