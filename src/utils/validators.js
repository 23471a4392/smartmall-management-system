/**
 * Domain and form validation helpers for SmartMall commerce, auth, and operations.
 */

export function isValidEmail(email) {
  if (typeof email !== 'string') return false;
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email.trim().toLowerCase());
}

export function isValidPassword(password) {
  return typeof password === 'string' && password.length >= 6;
}

/**
 * Evaluates password strength on a 0-4 scale with actionable feedback.
 */
export function evaluatePasswordStrength(password) {
  if (typeof password !== 'string' || password.length === 0) {
    return { score: 0, label: 'Empty', suggestions: ['Enter a password'] };
  }

  let score = 0;
  const suggestions = [];

  if (password.length >= 8) score += 1;
  else suggestions.push('Use at least 8 characters');

  if (/[A-Z]/.test(password) && /[a-z]/.test(password)) score += 1;
  else suggestions.push('Mix uppercase and lowercase letters');

  if (/\d/.test(password)) score += 1;
  else suggestions.push('Include at least one number');

  if (/[^A-Za-z0-9]/.test(password)) score += 1;
  else suggestions.push('Add a special character (!@#$...)');

  const labels = ['Weak', 'Weak', 'Fair', 'Good', 'Strong'];
  return {
    score,
    label: labels[score],
    suggestions
  };
}

export function isValidPhone(phone) {
  if (typeof phone !== 'string') return false;
  const re = /^(?:\+?\d{1,3}[-\s.]?)?(?:\(\d{3}\)|\d{3})[-\s.]?\d{3}[-\s.]?\d{4,6}$/;
  return re.test(phone.trim());
}

export function isValidZipCode(zip) {
  if (zip === null || zip === undefined) return false;
  const trimmed = String(zip).trim();
  return /^[0-9]{5}(-[0-9]{4})?$/.test(trimmed) || (trimmed.length >= 4 && trimmed.length <= 10);
}

/**
 * Validates length and numeric format of a payment card number.
 */
export function isValidCardNumber(cardNumber) {
  const cleaned = String(cardNumber || '').replace(/[\s-]/g, '');
  return cleaned.length >= 13 && cleaned.length <= 19 && /^\d+$/.test(cleaned);
}

/**
 * Validates payment card number using the Luhn checksum algorithm.
 */
export function isValidLuhnCard(cardNumber) {
  if (!isValidCardNumber(cardNumber)) return false;
  const digits = String(cardNumber).replace(/[\s-]/g, '');
  let sum = 0;
  let shouldDouble = false;

  for (let i = digits.length - 1; i >= 0; i -= 1) {
    let digit = Number(digits[i]);
    if (shouldDouble) {
      digit *= 2;
      if (digit > 9) digit -= 9;
    }
    sum += digit;
    shouldDouble = !shouldDouble;
  }

  return sum % 10 === 0;
}

export function isValidExpiry(expiry) {
  return /^(0[1-9]|1[0-2])\/?([0-9]{2})$/.test(String(expiry || '').trim());
}

export function isValidCVV(cvv) {
  return /^[0-9]{3,4}$/.test(String(cvv || '').trim());
}

/**
 * Validates SmartMall SKU identifiers (e.g., SM-L1-1042 or SKU-9921).
 */
export function isValidSKU(sku) {
  if (typeof sku !== 'string') return false;
  return /^[A-Z]{2,6}(-[A-Z0-9]{2,8}){1,3}$/.test(sku.trim().toUpperCase());
}

/**
 * Validates vehicle license plate identifiers for ALPR and valet intake.
 */
export function isValidLicensePlate(plate) {
  if (typeof plate !== 'string') return false;
  const normalized = plate.trim().toUpperCase();
  return /^[A-Z0-9-]{4,12}$/.test(normalized) && /[A-Z0-9]/.test(normalized);
}

export function isPositiveCurrency(amount) {
  const num = Number(amount);
  return Number.isFinite(num) && num > 0;
}

export function isValidDateISO(dateStr) {
  if (typeof dateStr !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return false;
  const parsed = new Date(`${dateStr}T00:00:00Z`);
  return !Number.isNaN(parsed.getTime()) && parsed.toISOString().startsWith(dateStr);
}
