import { describe, it } from 'node:test';
import assert from 'node:assert';
import {
  formatCurrency,
  truncateText,
  formatOrderId,
  formatTimeAgo,
  formatCompactNumber,
  formatPercentage,
  formatDurationMinutes,
  maskPhoneNumber,
  formatSqFt,
  formatKWh
} from '../src/utils/formatters.js';

describe('SmartMall Formatting Utilities', () => {
  it('formats multi-currency amounts including negatives and invalid inputs', () => {
    assert.strictEqual(formatCurrency(1250.5, 'USD'), '$1,250.50');
    assert.strictEqual(formatCurrency(-45.2, 'INR'), '-₹45.20');
    assert.strictEqual(formatCurrency(NaN, 'USD'), '$0.00');
  });

  it('formats compact numbers, percentages, and durations', () => {
    assert.strictEqual(formatCompactNumber(14500), '14.5K');
    assert.strictEqual(formatCompactNumber(2000000), '2M');
    assert.strictEqual(formatPercentage(98.456, 1), '98.5%');
    assert.strictEqual(formatDurationMinutes(135), '2h 15m');
    assert.strictEqual(formatDurationMinutes(120), '2h');
    assert.strictEqual(formatDurationMinutes(45), '45m');
  });

  it('masks phone numbers and formats domain units cleanly', () => {
    assert.strictEqual(maskPhoneNumber('+1 (555) 234-9988'), '***-***-9988');
    assert.strictEqual(maskPhoneNumber('12'), '****');
    assert.strictEqual(formatSqFt(3450), '3,450 sq ft');
    assert.strictEqual(formatKWh(138.45), '138.5 kWh');
    assert.strictEqual(formatOrderId('1024'), 'ORD-1024');
    assert.strictEqual(truncateText('Hello World', 5), 'Hello...');
  });

  it('formats relative time strings deterministically', () => {
    const now = 1_700_000_000_000;
    assert.strictEqual(formatTimeAgo(new Date(now - 30_000).toISOString(), now), 'just now');
    assert.strictEqual(formatTimeAgo(new Date(now - 10 * 60_000).toISOString(), now), '10 mins ago');
    assert.strictEqual(formatTimeAgo(new Date(now - 3 * 3600_000).toISOString(), now), '3 hours ago');
  });
});
