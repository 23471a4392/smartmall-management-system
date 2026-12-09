import React, { createContext, useContext, useState, useEffect } from 'react';
import { readStorageJSON, writeStorageJSON } from '../utils/safeStorage';

const NotificationContext = createContext();

const initialNotifications = [
  {
    id: "notif-001",
    title: "Order Shipped: #SM-2024-94821",
    message: "Your Urban Fashion Italian Wool Blazer is out for delivery with courier Marcus.",
    type: "order",
    time: "10 mins ago",
    timestamp: new Date(Date.now() - 10 * 60 * 1000).toISOString(),
    isRead: false,
    link: "/customer/orders/ORD-94821"
  },
  {
    id: "notif-002",
    title: "New Flash Deal: 50% Off Autumn Collection",
    message: "Limited 48-hour flash sale is now live across luxury fashion and tech stores.",
    type: "offer",
    time: "2 hours ago",
    timestamp: new Date(Date.now() - 2 * 3600 * 1000).toISOString(),
    isRead: false,
    link: "/offers"
  },
  {
    id: "notif-003",
    title: "New Coupon Unlocked: SMART50",
    message: "Use code SMART50 on your next tech purchase above $300 for a flat $50 discount.",
    type: "coupon",
    time: "5 hours ago",
    timestamp: new Date(Date.now() - 5 * 3600 * 1000).toISOString(),
    isRead: true,
    link: "/customer/coupons"
  },
  {
    id: "notif-004",
    title: "Parking Slot Reserved: Zone A Bay 04",
    message: "Your VIP covered parking reservation is confirmed for vehicle CA-8429.",
    type: "mall",
    time: "Yesterday",
    timestamp: new Date(Date.now() - 24 * 3600 * 1000).toISOString(),
    isRead: true,
    link: "/parking"
  },
  {
    id: "notif-005",
    title: "Upcoming Event: Autumn Fashion Runway",
    message: "The gala begins at 6:00 PM in the Ground Floor Grand Atrium. Your seat is confirmed.",
    type: "event",
    time: "2 days ago",
    timestamp: new Date(Date.now() - 48 * 3600 * 1000).toISOString(),
    isRead: true,
    link: "/events"
  }
];

export function NotificationProvider({ children }) {
  const [notifications, setNotifications] = useState(() => {
    const saved = readStorageJSON('smartmall_notifications', null);
    return Array.isArray(saved) ? saved : initialNotifications;
  });

  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    writeStorageJSON('smartmall_notifications', notifications);
  }, [notifications]);

  // Trigger floating toast
  const showToast = (message, type = 'info', title = '') => {
    const id = `toast-${Date.now()}-${Math.random()}`;
    const newToast = { id, message, type, title };
    setToasts(prev => [...prev, newToast]);

    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 4500);
  };

  const removeToast = (id) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  // Add notification to inbox
  const addNotification = (notif) => {
    const newNotif = {
      id: `notif-${Date.now()}`,
      time: 'Just now',
      timestamp: new Date().toISOString(),
      isRead: false,
      ...notif
    };
    setNotifications(prev => [newNotif, ...prev]);
    showToast(notif.message, notif.type === 'error' ? 'error' : 'success', notif.title);
  };

  const markAsRead = (id) => {
    setNotifications(prev =>
      prev.map(n => (n.id === id ? { ...n, isRead: true } : n))
    );
  };

  const markAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
  };

  const deleteNotification = (id) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const clearAllNotifications = () => {
    setNotifications([]);
  };

  const unreadCount = notifications.filter(n => !n.isRead).length;

  return (
    <NotificationContext.Provider
      value={{
        notifications,
        unreadCount,
        toasts,
        showToast,
        removeToast,
        addNotification,
        markAsRead,
        markAllAsRead,
        deleteNotification,
        clearAllNotifications
      }}
    >
      {children}
    </NotificationContext.Provider>
  );
}

export const useNotification = () => useContext(NotificationContext);
