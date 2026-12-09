import './setup.js';
import { describe, it } from 'node:test';
import assert from 'node:assert';
import {
  readStorageJSON,
  writeStorageJSON,
  removeStorageItem,
  readStorageString,
  writeStorageString
} from '../src/utils/safeStorage.js';

describe('Safe Storage Utility', () => {
  it('reads and writes JSON values safely', () => {
    const ok = writeStorageJSON('test_json_key', { count: 42, active: true });
    assert.strictEqual(ok, true);
    const val = readStorageJSON('test_json_key', null);
    assert.deepStrictEqual(val, { count: 42, active: true });
    removeStorageItem('test_json_key');
    assert.strictEqual(readStorageJSON('test_json_key', 'fallback'), 'fallback');
  });

  it('recovers gracefully from corrupted JSON in storage', () => {
    globalThis.localStorage.setItem('corrupt_key', '{not-valid-json');
    const result = readStorageJSON('corrupt_key', []);
    assert.deepStrictEqual(result, []);
  });

  it('handles plain string reads and writes', () => {
    writeStorageString('test_str', 'USD');
    assert.strictEqual(readStorageString('test_str', 'EUR'), 'USD');
    removeStorageItem('test_str');
    assert.strictEqual(readStorageString('test_str', 'EUR'), 'EUR');
  });
});
