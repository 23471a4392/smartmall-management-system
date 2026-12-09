import { describe, it } from 'node:test';
import assert from 'node:assert';
import { computePaginationMeta, slicePageItems } from '../src/utils/paginationMath.js';

describe('Pagination Math Helpers', () => {
  it('computes clamped page boundaries and indices accurately', () => {
    const meta = computePaginationMeta(45, 2, 10);
    assert.strictEqual(meta.totalPages, 5);
    assert.strictEqual(meta.currentPage, 2);
    assert.strictEqual(meta.startIndex, 10);
    assert.strictEqual(meta.endIndex, 20);
    assert.strictEqual(meta.hasPrevious, true);
    assert.strictEqual(meta.hasNext, true);

    const overflow = computePaginationMeta(45, 99, 10);
    assert.strictEqual(overflow.currentPage, 5);
    assert.strictEqual(overflow.hasNext, false);
  });

  it('slices item arrays cleanly for requested pages and empty lists', () => {
    const data = Array.from({ length: 12 }, (_, idx) => idx + 1);
    assert.deepStrictEqual(slicePageItems(data, 2, 5), [6, 7, 8, 9, 10]);
    assert.deepStrictEqual(slicePageItems(data, 3, 5), [11, 12]);
    assert.deepStrictEqual(slicePageItems([], 1, 10), []);
  });
});
