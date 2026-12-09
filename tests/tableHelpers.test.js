import { describe, it } from 'node:test';
import assert from 'node:assert';
import { filterTableRows, sortTableRows } from '../src/utils/tableHelpers.js';

describe('DataTable Sorting & Filtering Helpers', () => {
  const sample = [
    { id: 'A-10', name: 'Urban Fashion', revenue: 45000 },
    { id: 'A-2', name: 'TechHub Mega', revenue: 120000 },
    { id: 'A-1', name: 'Luxe Perfumes', revenue: 32000 }
  ];

  it('filters rows across specified search keys case-insensitively', () => {
    const res = filterTableRows(sample, 'tech', ['name']);
    assert.strictEqual(res.length, 1);
    assert.strictEqual(res[0].id, 'A-2');
    assert.strictEqual(filterTableRows(sample, '').length, 3);
  });

  it('sorts numeric and natural alphanumeric fields ascending and descending', () => {
    const byRevDesc = sortTableRows(sample, 'revenue', 'desc');
    assert.strictEqual(byRevDesc[0].name, 'TechHub Mega');
    assert.strictEqual(byRevDesc[2].name, 'Luxe Perfumes');

    const byIdAsc = sortTableRows(sample, 'id', 'asc');
    assert.deepStrictEqual(byIdAsc.map(r => r.id), ['A-1', 'A-2', 'A-10']);
  });
});
