import { describe, it } from 'node:test';
import assert from 'node:assert';
import { resolveStatusTone, TONE_CLASSES } from '../src/utils/statusStyles.js';

describe('Status Tone Resolution Utility', () => {
  it('maps domain statuses to accurate semantic tones', () => {
    assert.strictEqual(resolveStatusTone('Active & Broadcast'), 'success');
    assert.strictEqual(resolveStatusTone('Pending Approval'), 'warning');
    assert.strictEqual(resolveStatusTone('Critical Breach'), 'danger');
    assert.strictEqual(resolveStatusTone('VIP Exclusive'), 'gold');
    assert.strictEqual(resolveStatusTone('Unknown Value'), 'neutral');
    assert.strictEqual(resolveStatusTone(null), 'neutral');
  });

  it('exposes Tailwind class definitions for every tone', () => {
    ['success', 'warning', 'danger', 'gold', 'neutral'].forEach((tone) => {
      assert.ok(typeof TONE_CLASSES[tone] === 'string' && TONE_CLASSES[tone].length > 0);
    });
  });
});
