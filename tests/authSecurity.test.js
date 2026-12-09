import './setup.js';
import { describe, it, beforeEach } from 'node:test';
import assert from 'node:assert';
import {
  MAX_FAILED_ATTEMPTS,
  LOCKOUT_DURATION_MS,
  getLockoutStatus,
  recordFailedAttempt,
  clearFailedAttempts,
  recordAuthAuditEvent,
  getAuthAuditEvents
} from '../src/utils/authSecurity.js';

describe('Authentication Security & Lockout Utility', () => {
  beforeEach(() => {
    globalThis.localStorage.clear();
  });

  it('locks account after MAX_FAILED_ATTEMPTS and unlocks after lockout duration', () => {
    const email = 'test.user@smartmall.com';
    const t0 = 1_700_000_000_000;

    for (let i = 1; i < MAX_FAILED_ATTEMPTS; i += 1) {
      const res = recordFailedAttempt(email, t0 + i * 1000);
      assert.strictEqual(res.locked, false);
      assert.strictEqual(res.attempts, i);
    }

    const lockedRes = recordFailedAttempt(email, t0 + 10_000);
    assert.strictEqual(lockedRes.locked, true);
    assert.strictEqual(getLockoutStatus(email, t0 + 15_000).locked, true);
    assert.strictEqual(getLockoutStatus(email, t0 + 10_000 + LOCKOUT_DURATION_MS + 1).locked, false);
  });

  it('clears failed attempts on successful login and records audit events', () => {
    const email = 'cashier@smartmall.com';
    recordFailedAttempt(email, 1000);
    clearFailedAttempts(email);
    assert.strictEqual(getLockoutStatus(email, 2000).attempts, 0);

    recordAuthAuditEvent({ email, eventType: 'LOGIN_SUCCESS', role: 'cashier', success: true });
    const events = getAuthAuditEvents();
    assert.strictEqual(events.length, 1);
    assert.strictEqual(events[0].eventType, 'LOGIN_SUCCESS');
    assert.strictEqual(events[0].role, 'cashier');
  });
});
