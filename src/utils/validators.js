export function isValidEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(String(email).toLowerCase());
}

export function isValidPassword(password) {
  // At least 6 characters
  return typeof password === 'string' && password.length >= 6;
}

export function isValidPhone(phone) {
  const re = /^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/;
  return re.test(String(phone).replace(/\s+/g, ''));
}

export function isValidZipCode(zip) {
  return /^[0-9]{5}(-[0-9]{4})?$/.test(String(zip).trim()) || String(zip).trim().length >= 4;
}

export function isValidCardNumber(cardNumber) {
  const cleaned = String(cardNumber).replace(/[\s-]/g, '');
  return cleaned.length >= 13 && cleaned.length <= 19 && /^\d+$/.test(cleaned);
}

export function isValidExpiry(expiry) {
  return /^(0[1-9]|1[0-2])\/?([0-9]{2})$/.test(String(expiry).trim());
}

export function isValidCVV(cvv) {
  return /^[0-9]{3,4}$/.test(String(cvv).trim());
}
