import { describe, it } from 'node:test';
import assert from 'node:assert';
import {
  stripControlChars,
  escapeHTML,
  sanitizePlainText,
  sanitizeURL,
  sanitizeSearchQuery
} from '../src/utils/sanitize.js';

describe('Input Sanitization & XSS Prevention Utilities', () => {
  it('escapes HTML entities and strips tags/control characters', () => {
    assert.strictEqual(escapeHTML('<script>alert("xss")</script>'), '&lt;script&gt;alert(&quot;xss&quot;)&lt;/script&gt;');
    assert.strictEqual(sanitizePlainText('<b>Hello</b>\u0007 World'), 'Hello World');
    assert.strictEqual(stripControlChars('abc\u0000def'), 'abcdef');
  });

  it('rejects javascript: and data: URLs while allowing safe https and relative routes', () => {
    assert.strictEqual(sanitizeURL('javascript:alert(1)'), '');
    assert.strictEqual(sanitizeURL('data:text/html,<script>alert(1)</script>'), '');
    assert.strictEqual(sanitizeURL('/customer/orders'), '/customer/orders');
    assert.strictEqual(sanitizeURL('https://smartmall.example/store'), 'https://smartmall.example/store');
  });

  it('normalizes and caps search queries cleanly', () => {
    assert.strictEqual(sanitizeSearchQuery('  <i>luxury</i>   watch  '), 'luxury watch');
    assert.strictEqual(sanitizeSearchQuery('a'.repeat(200)).length, 120);
  });
});
