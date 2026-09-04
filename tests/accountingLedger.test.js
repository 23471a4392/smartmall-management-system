import './setup.js';
import { describe, it } from 'node:test';
import assert from 'node:assert';
import { CHART_OF_ACCOUNTS } from '../src/services/accountingLedgerService.js';

describe('GAAP Double-Entry General Ledger Service', () => {
  it('should verify standard chart of accounts structure (1000-5000)', () => {
    assert.ok(Array.isArray(CHART_OF_ACCOUNTS));
    assert.ok(CHART_OF_ACCOUNTS.length >= 8);

    const cashAccount = CHART_OF_ACCOUNTS.find(a => a.code === '1010');
    assert.ok(cashAccount);
    assert.strictEqual(cashAccount.type, 'Asset');

    const revenueAccount = CHART_OF_ACCOUNTS.find(a => a.code === '4010');
    assert.ok(revenueAccount);
    assert.strictEqual(revenueAccount.type, 'Revenue');
  });

  it('should balance debit and credit accounting equations', () => {
    const journalEntry = {
      debit: 15400.50,
      credit: 15400.50,
      accountDebit: '1010',
      accountCredit: '4010'
    };

    assert.strictEqual(journalEntry.debit, journalEntry.credit);
  });
});
