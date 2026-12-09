/**
 * Safe browser storage helpers with SSR/Node environment guards,
 * corrupted-JSON recovery, and quota-exceeded resilience.
 */

function getStorage() {
  try {
    if (typeof globalThis !== 'undefined' && globalThis.localStorage) {
      return globalThis.localStorage;
    }
  } catch {
    return null;
  }
  return null;
}

/**
 * Safely reads and parses JSON from localStorage, returning fallback on missing or corrupt data.
 */
export function readStorageJSON(key, fallback = null) {
  const storage = getStorage();
  if (!storage || !key) return fallback;
  try {
    const raw = storage.getItem(key);
    if (raw === null || raw === undefined || raw === '') return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

/**
 * Safely serializes and writes JSON to localStorage without throwing on quota errors.
 */
export function writeStorageJSON(key, value) {
  const storage = getStorage();
  if (!storage || !key) return false;
  try {
    storage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

/**
 * Safely removes a key from localStorage.
 */
export function removeStorageItem(key) {
  const storage = getStorage();
  if (!storage || !key) return false;
  try {
    storage.removeItem(key);
    return true;
  } catch {
    return false;
  }
}

/**
 * Safely reads a plain string value from localStorage.
 */
export function readStorageString(key, fallback = '') {
  const storage = getStorage();
  if (!storage || !key) return fallback;
  try {
    const val = storage.getItem(key);
    return val !== null && val !== undefined ? val : fallback;
  } catch {
    return fallback;
  }
}

/**
 * Safely writes a plain string value to localStorage.
 */
export function writeStorageString(key, value) {
  const storage = getStorage();
  if (!storage || !key) return false;
  try {
    storage.setItem(key, String(value));
    return true;
  } catch {
    return false;
  }
}
