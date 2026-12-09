import { describe, it } from 'node:test';
import assert from 'node:assert';
import {
  isValidEmail,
  isValidPassword,
  evaluatePasswordStrength,
  isValidPhone,
  isValidLuhnCard,
  isValidSKU,
  isValidLicensePlate,
  isPositiveCurrency,
  isValidDateISO
} from '../src/utils/validators.js';

describe('SmartMall Domain & Form Validators', () => {
  it('validates email, password, and phone formats', () => {
    assert.strictEqual(isValidEmail('customer@smartmall.com'), true);
    assert.strictEqual(isValidEmail('not-an-email'), false);
    assert.strictEqual(isValidPassword('Pass@123'), true);
    assert.strictEqual(isValidPassword('123'), false);
    assert.strictEqual(isValidPhone('+1 (555) 234-9988'), true);
  });

  it('scores password strength accurately with suggestions', () => {
    assert.strictEqual(evaluatePasswordStrength('').score, 0);
    assert.strictEqual(evaluatePasswordStrength('abc').label, 'Weak');
    const strong = evaluatePasswordStrength('SmartMall#2026');
    assert.strictEqual(strong.score, 4);
    assert.strictEqual(strong.label, 'Strong');
    assert.strictEqual(strong.suggestions.length, 0);
  });

  it('validates card numbers using Luhn checksum', () => {
    assert.strictEqual(isValidLuhnCard('4111 1111 1111 1111'), true);
    assert.strictEqual(isValidLuhnCard('4111 1111 1111 1112'), false);
    assert.strictEqual(isValidLuhnCard('1234'), false);
  });

  it('validates SKUs, license plates, currency amounts, and ISO dates', () => {
    assert.strictEqual(isValidSKU('SM-L1-1042'), true);
    assert.strictEqual(isValidSKU('bad'), false);
    assert.strictEqual(isValidLicensePlate('CA-8492-TX'), true);
    assert.strictEqual(isValidLicensePlate('??'), false);
    assert.strictEqual(isPositiveCurrency(25.5), true);
    assert.strictEqual(isPositiveCurrency(-10), false);
    assert.strictEqual(isValidDateISO('2026-12-09'), true);
    assert.strictEqual(isValidDateISO('2026-02-30'), false);
  });
});
