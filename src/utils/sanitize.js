/**
 * Input sanitization helpers to guard against XSS, unsafe URLs, and control character injection.
 */

const CONTROL_CHARS_RE = /[\u0000-\u001F\u007F]/g;

export function stripControlChars(input) {
  if (input === null || input === undefined) return '';
  return String(input).replace(CONTROL_CHARS_RE, '');
}

export function escapeHTML(input) {
  if (input === null || input === undefined) return '';
  return String(input)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * Strips HTML tags and control characters from plain text user inputs.
 */
export function sanitizePlainText(input, maxLength = 500) {
  const cleaned = stripControlChars(input)
    .replace(/<[^>]*>/g, '')
    .trim();
  return maxLength > 0 ? cleaned.slice(0, maxLength) : cleaned;
}

/**
 * Allows only safe http/https or relative URLs; rejects javascript:/data:/vbscript:.
 */
export function sanitizeURL(url) {
  if (typeof url !== 'string') return '';
  const trimmed = stripControlChars(url).trim();
  if (!trimmed) return '';
  if (trimmed.startsWith('/')) return trimmed;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
      return parsed.toString();
    }
    return '';
  } catch {
    return '';
  }
}

/**
 * Normalizes search bar queries for safe substring filtering.
 */
export function sanitizeSearchQuery(query) {
  return sanitizePlainText(query, 120).replace(/\s+/g, ' ');
}
