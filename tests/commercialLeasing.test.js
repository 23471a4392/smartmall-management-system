import './setup.js';
import { describe, it } from 'node:test';
import assert from 'node:assert';
import { INITIAL_LEASES, LEASE_STATUSES } from '../src/services/leasingContractService.js';

describe('Commercial Tenant Leasing & Rent Roll Engine', () => {
  it('should verify tenant lease agreements and GLA metrics', () => {
    assert.ok(Array.isArray(INITIAL_LEASES));
    assert.ok(INITIAL_LEASES.length >= 5);

    INITIAL_LEASES.forEach(lease => {
      assert.ok(lease.grossLeasableAreaSqFt > 0, 'GLA sqft must be positive');
      assert.ok(lease.baseRentPerSqFtMonthly > 0, 'Base rent must be positive');
      assert.ok(lease.turnoverRentPct >= 0, 'Turnover rate must be non-negative');
    });
  });

  it('should verify active lease statuses enum', () => {
    assert.strictEqual(LEASE_STATUSES.ACTIVE, 'Active');
    assert.strictEqual(LEASE_STATUSES.EXPIRED, 'Expired');
  });
});
