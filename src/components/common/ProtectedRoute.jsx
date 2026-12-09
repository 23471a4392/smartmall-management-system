import React from 'react';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { getLandingRouteForRole, isRoleAllowed } from '../../utils/rbac';
import { recordAuthAuditEvent } from '../../utils/authSecurity';

export default function ProtectedRoute({ allowedRoles = [] }) {
  const { currentUser, isAuthenticated } = useAuth();
  const location = useLocation();

  if (!isAuthenticated || !currentUser) {
    return <Navigate to="/login" state={{ from: location.pathname }} replace />;
  }

  const userRole = currentUser.role || 'customer';

  if (!isRoleAllowed(userRole, allowedRoles)) {
    recordAuthAuditEvent({
      email: currentUser.email,
      eventType: `ROUTE_DENIED:${location.pathname}`,
      role: userRole,
      success: false
    });
    return <Navigate to={getLandingRouteForRole(userRole)} replace />;
  }

  return <Outlet />;
}
