import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export default function ProtectedRoute({ allowedRoles = [] }) {
  const { currentUser, isAuthenticated } = useAuth();

  if (!isAuthenticated || !currentUser) {
    return <Navigate to="/login" replace />;
  }

  const userRole = currentUser.role || 'customer';

  // Check if role is allowed
  if (allowedRoles.length > 0 && !allowedRoles.includes(userRole)) {
    // Redirect to the user's appropriate dashboard
    if (userRole === 'customer') return <Navigate to="/customer" replace />;
    if (userRole === 'store_sales') return <Navigate to="/staff/store" replace />;
    if (userRole === 'cashier') return <Navigate to="/staff/cashier" replace />;
    if (userRole === 'parking_staff') return <Navigate to="/staff/parking" replace />;
    if (userRole === 'foodcourt_staff') return <Navigate to="/staff/foodcourt" replace />;
    if (userRole === 'cinema_staff') return <Navigate to="/staff/cinema" replace />;
    if (userRole === 'event_staff') return <Navigate to="/staff/event" replace />;
    if (userRole === 'inventory_staff') return <Navigate to="/staff/inventory" replace />;
    if (userRole === 'housekeeping_staff') return <Navigate to="/staff/housekeeping" replace />;
    if (userRole === 'maintenance_staff') return <Navigate to="/staff/maintenance" replace />;
    if (userRole === 'security_staff') return <Navigate to="/staff/security" replace />;
    if (userRole === 'support_staff') return <Navigate to="/staff/support" replace />;
    if (userRole === 'employee') return <Navigate to="/staff/store" replace />;
    if (userRole === 'manager' || userRole === 'admin') return <Navigate to="/manager" replace />;
    if (userRole === 'ceo') return <Navigate to="/ceo" replace />;
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
}
