import { describe, it } from 'node:test';
import assert from 'node:assert';
import { sanitizeCSVCell, serializeCSV, serializeJSON } from '../src/utils/exportUtils.js';

describe('Export Utilities & CSV Formula Injection Protection', () => {
  it('neutralizes dangerous spreadsheet formula prefixes (=, +, -, @)', () => {
    assert.strictEqual(sanitizeCSVCell('=CMD|"/C calc"!A0'), '"\'=CMD|""/C calc""!A0"');
    assert.strictEqual(sanitizeCSVCell('+1+1'), "'+1+1");
    assert.strictEqual(sanitizeCSVCell('-2*3'), "'-2*3");
    assert.strictEqual(sanitizeCSVCell('@SUM(A1:A10)'), "'@SUM(A1:A10)");
  });

  it('escapes commas, quotes, and newlines per RFC-4180', () => {
    assert.strictEqual(sanitizeCSVCell('SmartMall, Wing A'), '"SmartMall, Wing A"');
    assert.strictEqual(sanitizeCSVCell('Say "Hi"'), '"Say ""Hi"""');
    assert.strictEqual(sanitizeCSVCell(null), '');
  });

  it('serializes rows cleanly and supports explicit column selection', () => {
    const rows = [
      { id: 1, name: 'VIP Suite', secret: 'ignore' },
      { id: 2, name: '=1+1', secret: 'ignore' }
    ];
    const csv = serializeCSV(rows, ['id', 'name']);
    assert.strictEqual(csv, "id,name\n1,VIP Suite\n2,'=1+1");
    assert.strictEqual(serializeCSV([]), '');
  });

  it('serializes JSON safely including nullish inputs', () => {
    assert.strictEqual(serializeJSON({ ok: true }), '{\n  "ok": true\n}');
    assert.strictEqual(serializeJSON(undefined), 'null');
  });
});
