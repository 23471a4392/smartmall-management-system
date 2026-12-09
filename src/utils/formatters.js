/**
 * Formatting helpers for currency, dates, compact telemetry metrics, durations, and PII masking.
 */

export function formatCurrency(amount, currency = 'USD') {
  if (amount === null || amount === undefined || Number.isNaN(Number(amount))) return '$0.00';
  const symbols = {
    USD: '$',
    EUR: '€',
    GBP: '£',
    INR: '₹'
  };
  const symbol = symbols[currency] || '$';
  const num = Number(amount);
  const sign = num < 0 ? '-' : '';
  return `${sign}${symbol}${Math.abs(num).toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  })}`;
}

export function formatDate(dateString) {
  if (!dateString) return 'N/A';
  try {
    const d = new Date(dateString);
    if (Number.isNaN(d.getTime())) return dateString;
    return d.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  } catch {
    return dateString;
  }
}

export function formatDateTime(dateString) {
  if (!dateString) return 'N/A';
  try {
    const d = new Date(dateString);
    if (Number.isNaN(d.getTime())) return dateString;
    return d.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  } catch {
    return dateString;
  }
}

export function truncateText(text, maxLength = 80) {
  if (!text) return '';
  if (text.length <= maxLength) return text;
  return `${text.slice(0, maxLength)}...`;
}

export function formatOrderId(id) {
  if (!id) return '';
  return id.startsWith('ORD-') ? id : `ORD-${id}`;
}

export function formatTimeAgo(dateString, nowMs = Date.now()) {
  if (!dateString) return 'just now';
  try {
    const d = new Date(dateString);
    if (Number.isNaN(d.getTime())) return 'recently';
    const diffMs = Math.max(0, nowMs - d.getTime());
    const diffMins = Math.floor(diffMs / (1000 * 60));
    if (diffMins < 1) return 'just now';
    if (diffMins < 60) return `${diffMins} mins ago`;
    const diffHours = Math.floor(diffMins / 60);
    if (diffHours < 24) return `${diffHours} hours ago`;
    const diffDays = Math.floor(diffHours / 24);
    if (diffDays < 7) return `${diffDays} days ago`;
    return d.toLocaleDateString('en-US');
  } catch {
    return 'recently';
  }
}

/**
 * Formats large numbers compactly (e.g., 14500 -> "14.5K", 2400000 -> "2.4M").
 */
export function formatCompactNumber(value) {
  const num = Number(value);
  if (!Number.isFinite(num)) return '0';
  const abs = Math.abs(num);
  const sign = num < 0 ? '-' : '';
  if (abs >= 1_000_000) return `${sign}${(abs / 1_000_000).toFixed(1).replace(/\.0$/, '')}M`;
  if (abs >= 1_000) return `${sign}${(abs / 1_000).toFixed(1).replace(/\.0$/, '')}K`;
  return `${num}`;
}

/**
 * Formats a numeric percentage safely with clamped decimals.
 */
export function formatPercentage(value, decimals = 1) {
  const num = Number(value);
  if (!Number.isFinite(num)) return '0.0%';
  return `${num.toFixed(decimals)}%`;
}

/**
 * Formats duration in minutes into a human-readable string (e.g. 135 -> "2h 15m").
 */
export function formatDurationMinutes(minutes) {
  const mins = Math.max(0, Math.round(Number(minutes) || 0));
  if (mins < 60) return `${mins}m`;
  const hours = Math.floor(mins / 60);
  const rem = mins % 60;
  return rem === 0 ? `${hours}h` : `${hours}h ${rem}m`;
}

/**
 * Masks all but the last 4 digits of a phone number for privacy-preserving display.
 */
export function maskPhoneNumber(phone) {
  if (!phone) return 'N/A';
  const digits = String(phone).replace(/\D/g, '');
  if (digits.length < 4) return '****';
  return `***-***-${digits.slice(-4)}`;
}

export function formatSqFt(area) {
  const num = Number(area);
  if (!Number.isFinite(num) || num < 0) return '0 sq ft';
  return `${Math.round(num).toLocaleString('en-US')} sq ft`;
}

export function formatKWh(kwh) {
  const num = Number(kwh);
  if (!Number.isFinite(num) || num < 0) return '0.0 kWh';
  return `${num.toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 })} kWh`;
}
