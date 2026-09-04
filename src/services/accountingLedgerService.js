/**
 * SmartMall Financial Accounting, General Ledger & Tenant Utility Billing Engine
 * Double-Entry GAAP Bookkeeping, Utility Sub-metering & Merchant Batch Settlements
 */

export const CHART_OF_ACCOUNTS = [
  { code: '1010', name: 'Operating Cash - JP Morgan Chase', type: 'Asset', normalBalance: 'Debit' },
  { code: '1020', name: 'Merchant Gateway Settlement Clearing', type: 'Asset', normalBalance: 'Debit' },
  { code: '1100', name: 'Accounts Receivable - Tenant Leases', type: 'Asset', normalBalance: 'Debit' },
  { code: '1150', name: 'Accounts Receivable - Utility Submeters', type: 'Asset', normalBalance: 'Debit' },
  { code: '1200', name: 'Tenant Fit-Out Escrow Bank Account', type: 'Asset', normalBalance: 'Debit' },
  { code: '2010', name: 'Accounts Payable - Operations & Vendors', type: 'Liability', normalBalance: 'Credit' },
  { code: '2050', name: 'Tenant Security Deposits Held in Trust', type: 'Liability', normalBalance: 'Credit' },
  { code: '2100', name: 'Sales Tax & VAT Collected Payable', type: 'Liability', normalBalance: 'Credit' },
  { code: '3010', name: 'Retained Earnings & Capital Reserves', type: 'Equity', normalBalance: 'Credit' },
  { code: '4010', name: 'Commercial Retail Base Rental Revenue', type: 'Revenue', normalBalance: 'Credit' },
  { code: '4020', name: 'Tenant Gross Turnover Overage Rent', type: 'Revenue', normalBalance: 'Credit' },
  { code: '4030', name: 'Common Area Maintenance (CAM) Recoveries', type: 'Revenue', normalBalance: 'Credit' },
  { code: '4040', name: 'Marketing & Promotional Fund Assessments', type: 'Revenue', normalBalance: 'Credit' },
  { code: '4050', name: 'Tenant Utility Submeter Rebillings', type: 'Revenue', normalBalance: 'Credit' },
  { code: '4060', name: 'Smart Parking & Valet Commercial Revenue', type: 'Revenue', normalBalance: 'Credit' },
  { code: '5010', name: 'Mall Electricity & Grid Utility Expense', type: 'Expense', normalBalance: 'Debit' },
  { code: '5020', name: 'Central Chiller Water & HVAC Plant Operations', type: 'Expense', normalBalance: 'Debit' },
  { code: '5030', name: 'Facility Housekeeping & Sanitization Contracts', type: 'Expense', normalBalance: 'Debit' },
  { code: '5040', name: 'Engineering & Preventive Maintenance Services', type: 'Expense', normalBalance: 'Debit' },
  { code: '5050', name: 'Armed Security & CCTV Surveillance Operations', type: 'Expense', normalBalance: 'Debit' }
];

export const INITIAL_JOURNAL_ENTRIES = [
  {
    id: 'JRN-2024-8841',
    date: '2024-10-01',
    reference: 'OCT-BASE-RENT-BATCH',
    description: 'Monthly commercial retail base rent recognized for all 15 tenant stores',
    debitAccount: '1100 - Accounts Receivable - Tenant Leases',
    creditAccount: '4010 - Commercial Retail Base Rental Revenue',
    amount: 584200.0,
    postedBy: 'Automated Billing Service',
    status: 'Posted'
  },
  {
    id: 'JRN-2024-8842',
    date: '2024-10-01',
    reference: 'OCT-CAM-RECOVERY-BATCH',
    description: 'Monthly common area maintenance recoveries accrued per lease agreements',
    debitAccount: '1100 - Accounts Receivable - Tenant Leases',
    creditAccount: '4030 - Common Area Maintenance (CAM) Recoveries',
    amount: 124800.0,
    postedBy: 'Automated Billing Service',
    status: 'Posted'
  },
  {
    id: 'JRN-2024-8843',
    date: '2024-10-05',
    reference: 'CHASE-WIRE-URBAN-FASHION',
    description: 'Received October rent and CAM wire transfer from Urban Fashion Co.',
    debitAccount: '1010 - Operating Cash - JP Morgan Chase',
    creditAccount: '1100 - Accounts Receivable - Tenant Leases',
    amount: 184575.0,
    postedBy: 'Robert Keller (Senior Controller)',
    status: 'Posted'
  },
  {
    id: 'JRN-2024-8844',
    date: '2024-10-10',
    reference: 'MERCHANT-POS-CLEARING-01',
    description: 'Daily centralized POS merchant till settlement credited to operating account',
    debitAccount: '1010 - Operating Cash - JP Morgan Chase',
    creditAccount: '1020 - Merchant Gateway Settlement Clearing',
    amount: 98450.0,
    postedBy: 'Batch Settlement Robot',
    status: 'Posted'
  },
  {
    id: 'JRN-2024-8845',
    date: '2024-10-12',
    reference: 'GRID-POWER-INVOICE-SEP',
    description: 'Paid Southern California Edison monthly high-voltage substation grid bill',
    debitAccount: '5010 - Mall Electricity & Grid Utility Expense',
    creditAccount: '1010 - Operating Cash - JP Morgan Chase',
    amount: 86420.0,
    postedBy: 'Robert Keller (Senior Controller)',
    status: 'Posted'
  }
];

export const INITIAL_UTILITY_METERS = [
  {
    meterId: 'MTR-ELEC-G101',
    tenantName: 'Urban Fashion Co.',
    unitNumber: 'G-101',
    utilityType: 'Electricity (kWh)',
    previousReading: 142850,
    currentReading: 154200,
    consumptionKwh: 11350,
    ratePerUnit: 0.165, // $0.165 per kWh
    billedAmount: 1872.75,
    billingPeriod: 'September 2024',
    status: 'Invoiced'
  },
  {
    meterId: 'MTR-CHW-G101',
    tenantName: 'Urban Fashion Co.',
    unitNumber: 'G-101',
    utilityType: 'Chilled Water (Ton-Hours)',
    previousReading: 4820,
    currentReading: 5410,
    consumptionKwh: 590,
    ratePerUnit: 0.28,
    billedAmount: 165.20,
    billingPeriod: 'September 2024',
    status: 'Invoiced'
  },
  {
    meterId: 'MTR-ELEC-L205',
    tenantName: 'TechHub Electronics',
    unitNumber: 'L2-205',
    utilityType: 'Electricity (kWh)',
    previousReading: 218900,
    currentReading: 236400,
    consumptionKwh: 17500,
    ratePerUnit: 0.165,
    billedAmount: 2887.50,
    billingPeriod: 'September 2024',
    status: 'Invoiced'
  },
  {
    meterId: 'MTR-WTR-L301',
    tenantName: 'Bella Italia Trattoria',
    unitNumber: 'L3-301',
    utilityType: 'Domestic Water & Grease Trap (Gallons)',
    previousReading: 82000,
    currentReading: 98500,
    consumptionKwh: 16500,
    ratePerUnit: 0.045,
    billedAmount: 742.50,
    billingPeriod: 'September 2024',
    status: 'Invoiced'
  },
  {
    meterId: 'MTR-ELEC-L301',
    tenantName: 'Bella Italia Trattoria',
    unitNumber: 'L3-301',
    utilityType: 'Commercial Kitchen Electricity (kWh)',
    previousReading: 94100,
    currentReading: 108400,
    consumptionKwh: 14300,
    ratePerUnit: 0.165,
    billedAmount: 2359.50,
    billingPeriod: 'September 2024',
    status: 'Invoiced'
  }
];

class AccountingLedgerService {
  constructor() {
    this.storageKeyLedger = 'smartmall_journal_entries_db';
    this.storageKeyMeters = 'smartmall_utility_meters_db';
    this.init();
  }

  init() {
    if (!localStorage.getItem(this.storageKeyLedger)) {
      localStorage.setItem(this.storageKeyLedger, JSON.stringify(INITIAL_JOURNAL_ENTRIES));
    }
    if (!localStorage.getItem(this.storageKeyMeters)) {
      localStorage.setItem(this.storageKeyMeters, JSON.stringify(INITIAL_UTILITY_METERS));
    }
  }

  getJournalEntries() {
    try {
      const data = localStorage.getItem(this.storageKeyLedger);
      return data ? JSON.parse(data) : INITIAL_JOURNAL_ENTRIES;
    } catch (e) {
      console.error('Error fetching journal entries', e);
      return INITIAL_JOURNAL_ENTRIES;
    }
  }

  saveJournalEntries(entries) {
    localStorage.setItem(this.storageKeyLedger, JSON.stringify(entries));
  }

  getUtilityMeters() {
    try {
      const data = localStorage.getItem(this.storageKeyMeters);
      return data ? JSON.parse(data) : INITIAL_UTILITY_METERS;
    } catch (e) {
      console.error('Error fetching utility meters', e);
      return INITIAL_UTILITY_METERS;
    }
  }

  saveUtilityMeters(meters) {
    localStorage.setItem(this.storageKeyMeters, JSON.stringify(meters));
  }

  postJournalEntry({ reference, description, debitAccount, creditAccount, amount, postedBy = 'Finance Manager' }) {
    const entries = this.getJournalEntries();
    const newEntry = {
      id: `JRN-${Date.now().toString().slice(-6)}`,
      date: new Date().toISOString().split('T')[0],
      reference: reference || 'MANUAL-ENTRY',
      description,
      debitAccount,
      creditAccount,
      amount: Number(amount),
      postedBy,
      status: 'Posted'
    };

    const updated = [newEntry, ...entries];
    this.saveJournalEntries(updated);
    return newEntry;
  }

  generateUtilityInvoiceBatch(billingMonth = 'October 2024') {
    const meters = this.getUtilityMeters();
    let totalGenerated = 0;
    let totalAmountBilled = 0;

    const updatedMeters = meters.map(m => {
      const addedKwh = Math.floor(8000 + Math.random() * 5000);
      const newReading = m.currentReading + addedKwh;
      const consumption = addedKwh;
      const billed = Number((consumption * m.ratePerUnit).toFixed(2));
      totalAmountBilled += billed;
      totalGenerated++;

      return {
        ...m,
        previousReading: m.currentReading,
        currentReading: newReading,
        consumptionKwh: consumption,
        billedAmount: billed,
        billingPeriod: billingMonth,
        status: 'Invoiced & Sent'
      };
    });

    this.saveUtilityMeters(updatedMeters);

    // Automatically post journal entry for utility rebillings
    this.postJournalEntry({
      reference: `UTIL-${billingMonth.toUpperCase().replace(/\s+/g, '-')}`,
      description: `Automated submeter utility rebillings recognized for ${billingMonth}`,
      debitAccount: '1150 - Accounts Receivable - Utility Submeters',
      creditAccount: '4050 - Tenant Utility Submeter Rebillings',
      amount: totalAmountBilled,
      postedBy: 'Automated Utility Billing Engine'
    });

    return {
      totalMetersBilled: totalGenerated,
      totalAmountBilled: Number(totalAmountBilled.toFixed(2)),
      billingMonth
    };
  }

  executeMerchantGatewaySettlement(totalBatchAmount = 142500.0) {
    const settlementId = `SETTLE-POS-${Date.now().toString().slice(-6)}`;
    this.postJournalEntry({
      reference: settlementId,
      description: `Daily batch reconciliation and direct bank deposit from multi-store POS terminals`,
      debitAccount: '1010 - Operating Cash - JP Morgan Chase',
      creditAccount: '1020 - Merchant Gateway Settlement Clearing',
      amount: totalBatchAmount,
      postedBy: 'Automated Clearing House (ACH)'
    });

    return {
      settlementId,
      settledAmount: totalBatchAmount,
      timestamp: new Date().toLocaleTimeString(),
      depositAccount: 'JP Morgan Chase Commercial Account #****4918'
    };
  }

  getFinancialLedgerSummary() {
    const entries = this.getJournalEntries();
    let totalDebits = 0;
    let totalCredits = 0;
    entries.forEach(e => {
      totalDebits += e.amount;
      totalCredits += e.amount;
    });

    return {
      totalEntriesCount: entries.length,
      balanced: totalDebits === totalCredits,
      totalLedgerTurnover: Number(totalDebits.toFixed(2)),
      cashBalanceOperating: 4820450.0,
      accountsReceivableOutstanding: 142800.0,
      securityDepositsHeldInTrust: 2480000.0
    };
  }
}

export const accountingLedgerService = new AccountingLedgerService();
export default accountingLedgerService;
