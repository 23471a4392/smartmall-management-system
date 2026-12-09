/**
 * Centralized Role-Based Access Control (RBAC) Matrix & Route Resolution
 * Covers all 14 SmartMall roles plus vendor/admin accounts.
 */

export const ROLE_LANDING_ROUTES = {
  customer: '/customer',
  vendor: '/vendor',
  store_sales: '/staff/store',
  cashier: '/staff/cashier',
  parking_staff: '/staff/parking',
  foodcourt_staff: '/staff/foodcourt',
  cinema_staff: '/staff/cinema',
  event_staff: '/staff/event',
  inventory_staff: '/staff/inventory',
  housekeeping_staff: '/staff/housekeeping',
  maintenance_staff: '/staff/maintenance',
  security_staff: '/staff/security',
  support_staff: '/staff/support',
  employee: '/staff/store',
  manager: '/manager',
  admin: '/manager',
  ceo: '/ceo'
};

export const ROLE_PERMISSIONS = {
  customer: ['shop:browse', 'cart:manage', 'order:place', 'booking:create', 'review:write'],
  vendor: ['store:manage', 'product:crud', 'offer:manage', 'order:fulfill'],
  store_sales: ['staff:portal', 'order:fulfill', 'inventory:view', 'customer:assist'],
  cashier: ['staff:portal', 'pos:settle', 'refund:process', 'vault:reconcile', 'finance:read'],
  parking_staff: ['staff:portal', 'parking:manage', 'alpr:operate', 'valet:operate'],
  foodcourt_staff: ['staff:portal', 'kds:operate', 'kitchen:telemetry'],
  cinema_staff: ['staff:portal', 'cinema:boxoffice', 'projection:telemetry'],
  event_staff: ['staff:portal', 'events:coordinate', 'rsvp:approve'],
  inventory_staff: ['staff:portal', 'warehouse:manage', 'stock:transfer'],
  housekeeping_staff: ['staff:portal', 'sanitization:audit', 'robotics:scrubber'],
  maintenance_staff: ['staff:portal', 'bms:operate', 'energy:operate', 'assets:maintain'],
  security_staff: ['staff:portal', 'cctv:operate', 'patrol:verify', 'incident:dispatch'],
  support_staff: ['staff:portal', 'ticket:resolve', 'lostfound:manage'],
  employee: ['staff:portal', 'attendance:self'],
  manager: ['*'],
  admin: ['*'],
  ceo: ['*', 'executive:analytics', 'esg:audit']
};

/**
 * Resolves the default landing route for a user role.
 */
export function getLandingRouteForRole(role) {
  return ROLE_LANDING_ROUTES[role] || '/';
}

/**
 * Checks whether a user role is permitted against an allowedRoles constraint.
 */
export function isRoleAllowed(userRole, allowedRoles = []) {
  if (!Array.isArray(allowedRoles) || allowedRoles.length === 0) return true;
  if (!userRole) return false;
  return allowedRoles.includes(userRole);
}

/**
 * Checks whether a role holds a specific granular permission capability.
 */
export function hasPermission(userRole, permission) {
  if (!userRole || !permission) return false;
  const perms = ROLE_PERMISSIONS[userRole];
  if (!perms) return false;
  return perms.includes('*') || perms.includes(permission);
}
