import { readStorageJSON, writeStorageJSON } from './safeStorage.js';

const LOCKOUT_STORAGE_KEY = 'smartmall_auth_attempts';
const AUDIT_STORAGE_KEY = 'smartmall_auth_audit_log';
export const MAX_FAILED_ATTEMPTS = 5;
export const LOCKOUT_DURATION_MS = 5 * 60 * 1000;

/**
 * Checks whether an email account is temporarily locked due to repeated failed logins.
 */
export function getLockoutStatus(email, nowMs = Date.now()) {
  if (!email) return { locked: false, remainingMs: 0, attempts: 0 };
  const key = email.toLowerCase().trim();
  const records = readStorageJSON(LOCKOUT_STORAGE_KEY, {});
  const entry = records[key];
  if (!entry) return { locked: false, remainingMs: 0, attempts: 0 };

  if (entry.lockedUntil && entry.lockedUntil > nowMs) {
    return {
      locked: true,
      remainingMs: entry.lockedUntil - nowMs,
      attempts: entry.attempts || MAX_FAILED_ATTEMPTS
    };
  }

  if (entry.lockedUntil && entry.lockedUntil <= nowMs) {
    return { locked: false, remainingMs: 0, attempts: 0 };
  }

  return { locked: false, remainingMs: 0, attempts: entry.attempts || 0 };
}

/**
 * Records a failed login attempt and locks the email if threshold is reached.
 */
export function recordFailedAttempt(email, nowMs = Date.now()) {
  if (!email) return { locked: false, attempts: 0 };
  const key = email.toLowerCase().trim();
  const records = readStorageJSON(LOCKOUT_STORAGE_KEY, {});
  const current = records[key];
  const prevAttempts = current && (!current.lockedUntil || current.lockedUntil <= nowMs)
    ? (current.attempts || 0)
    : 0;
  const attempts = prevAttempts + 1;
  const lockedUntil = attempts >= MAX_FAILED_ATTEMPTS ? nowMs + LOCKOUT_DURATION_MS : null;

  records[key] = { attempts, lastAttemptAt: nowMs, lockedUntil };
  writeStorageJSON(LOCKOUT_STORAGE_KEY, records);

  return {
    locked: Boolean(lockedUntil),
    attempts,
    remainingMs: lockedUntil ? LOCKOUT_DURATION_MS : 0
  };
}

/**
 * Clears failed login counters after successful authentication.
 */
export function clearFailedAttempts(email) {
  if (!email) return;
  const key = email.toLowerCase().trim();
  const records = readStorageJSON(LOCKOUT_STORAGE_KEY, {});
  if (records[key]) {
    delete records[key];
    writeStorageJSON(LOCKOUT_STORAGE_KEY, records);
  }
}

/**
 * Appends a structured authentication audit entry (never storing raw passwords).
 */
export function recordAuthAuditEvent({ email, eventType, role = 'unknown', success = true }) {
  const logs = readStorageJSON(AUDIT_STORAGE_KEY, []);
  const entry = {
    id: `AUTH-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    email: email ? String(email).toLowerCase().trim() : 'anonymous',
    eventType,
    role,
    success: Boolean(success),
    timestamp: new Date().toISOString()
  };
  const updated = [entry, ...(Array.isArray(logs) ? logs : [])].slice(0, 100);
  writeStorageJSON(AUDIT_STORAGE_KEY, updated);
  return entry;
}

export function getAuthAuditEvents() {
  const logs = readStorageJSON(AUDIT_STORAGE_KEY, []);
  return Array.isArray(logs) ? logs : [];
}
