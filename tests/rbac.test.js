import { describe, it } from 'node:test';
import assert from 'node:assert';
import {
  ROLE_LANDING_ROUTES,
  getLandingRouteForRole,
  isRoleAllowed,
  hasPermission
} from '../src/utils/rbac.js';

describe('Centralized RBAC Permission Matrix', () => {
  it('maps all 14+ SmartMall roles to valid landing routes', () => {
    assert.strictEqual(getLandingRouteForRole('customer'), '/customer');
    assert.strictEqual(getLandingRouteForRole('cashier'), '/staff/cashier');
    assert.strictEqual(getLandingRouteForRole('security_staff'), '/staff/security');
    assert.strictEqual(getLandingRouteForRole('manager'), '/manager');
    assert.strictEqual(getLandingRouteForRole('ceo'), '/ceo');
    assert.strictEqual(getLandingRouteForRole('unknown_role'), '/');
    assert.ok(Object.keys(ROLE_LANDING_ROUTES).length >= 16);
  });

  it('enforces allowedRoles constraints accurately', () => {
    assert.strictEqual(isRoleAllowed('customer', []), true);
    assert.strictEqual(isRoleAllowed('parking_staff', ['parking_staff', 'manager']), true);
    assert.strictEqual(isRoleAllowed('customer', ['manager', 'ceo']), false);
    assert.strictEqual(isRoleAllowed(null, ['customer']), false);
  });

  it('evaluates granular permissions and executive wildcard access', () => {
    assert.strictEqual(hasPermission('cashier', 'vault:reconcile'), true);
    assert.strictEqual(hasPermission('cashier', 'cctv:operate'), false);
    assert.strictEqual(hasPermission('security_staff', 'incident:dispatch'), true);
    assert.strictEqual(hasPermission('manager', 'anything:at:all'), true);
    assert.strictEqual(hasPermission('ceo', 'esg:audit'), true);
  });
});
