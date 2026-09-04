/**
 * SmartMall Tenant Commercial Leasing, CAM Charges & Audit Compliance Service
 * Enterprise Gross Turnover Rent, CAM Allocation, Fit-Out Escrow & Legal Contracts
 */

export const LEASE_STATUSES = {
  ACTIVE: 'Active',
  PENDING_RENEWAL: 'Pending Renewal',
  DRAFT: 'Draft',
  UNDER_REVIEW: 'Legal Review',
  EXPIRED: 'Expired',
  TERMINATED: 'Terminated'
};

export const INITIAL_LEASES = [
  {
    id: 'LSE-2021-001',
    tenantName: 'Urban Fashion Co.',
    storeId: 'store-01',
    category: 'Fashion & Apparel',
    unitNumber: 'G-101 / G-102',
    floor: 'Ground Floor Atrium',
    grossLeasableAreaSqFt: 3450,
    baseRentPerSqFtMonthly: 45.0, // $155,250 / month
    turnoverRentPct: 6.5, // 6.5% of gross sales exceeding breakpoint
    annualTurnoverBreakpoint: 28000000, // $28M
    currentYearGrossSales: 31400000,
    camRatePerSqFtMonthly: 8.50, // $29,325 / month
    marketingFundMonthly: 3500,
    securityDepositEscrow: 465750, // 3 months rent
    fitOutDepositHeld: 0, // Returned post-inspection
    leaseCommencementDate: '2021-06-01',
    leaseExpirationDate: '2026-05-31',
    annualEscalationPct: 3.5,
    insurancePolicyNumber: 'INS-AIG-984210',
    insuranceExpirationDate: '2025-08-15',
    status: LEASE_STATUSES.ACTIVE,
    contactPerson: 'Elena Rostova (General Counsel)',
    contactEmail: 'leasing@urbanfashion.com',
    complianceScore: 98
  },
  {
    id: 'LSE-2022-004',
    tenantName: 'TechHub Electronics & Gadgets',
    storeId: 'store-02',
    category: 'Consumer Electronics',
    unitNumber: 'L2-205',
    floor: 'Level 2 Tech Promenade',
    grossLeasableAreaSqFt: 4200,
    baseRentPerSqFtMonthly: 52.0,
    turnoverRentPct: 4.0,
    annualTurnoverBreakpoint: 45000000,
    currentYearGrossSales: 48200000,
    camRatePerSqFtMonthly: 8.50,
    marketingFundMonthly: 4200,
    securityDepositEscrow: 655200,
    fitOutDepositHeld: 50000, // Partial warranty holdback
    leaseCommencementDate: '2022-03-15',
    leaseExpirationDate: '2027-03-14',
    annualEscalationPct: 4.0,
    insurancePolicyNumber: 'INS-ALLIANZ-77124',
    insuranceExpirationDate: '2025-04-10',
    status: LEASE_STATUSES.ACTIVE,
    contactPerson: 'Marcus Vance (VP Operations)',
    contactEmail: 'm.vance@techhub.com',
    complianceScore: 94
  },
  {
    id: 'LSE-2020-008',
    tenantName: 'Luxe Fragrance & Cosmetics Bar',
    storeId: 'store-03',
    category: 'Beauty & Wellness',
    unitNumber: 'G-115',
    floor: 'Ground Floor Luxury Wing',
    grossLeasableAreaSqFt: 1850,
    baseRentPerSqFtMonthly: 68.0,
    turnoverRentPct: 8.0,
    annualTurnoverBreakpoint: 14000000,
    currentYearGrossSales: 16900000,
    camRatePerSqFtMonthly: 8.50,
    marketingFundMonthly: 2500,
    securityDepositEscrow: 377400,
    fitOutDepositHeld: 0,
    leaseCommencementDate: '2020-11-01',
    leaseExpirationDate: '2025-10-31',
    annualEscalationPct: 3.0,
    insurancePolicyNumber: 'INS-ZURICH-39912',
    insuranceExpirationDate: '2025-09-30',
    status: LEASE_STATUSES.PENDING_RENEWAL,
    contactPerson: 'Chloe St. Claire',
    contactEmail: 'retail@luxefragrance.fr',
    complianceScore: 99
  },
  {
    id: 'LSE-2023-012',
    tenantName: 'Bella Italia Trattoria & Pizzeria',
    storeId: 'store-04',
    category: 'Food & Dining',
    unitNumber: 'L3-301 / L3-Terrace',
    floor: 'Level 3 Gourmet Dining',
    grossLeasableAreaSqFt: 3800,
    baseRentPerSqFtMonthly: 38.0,
    turnoverRentPct: 7.5,
    annualTurnoverBreakpoint: 18000000,
    currentYearGrossSales: 21500000,
    camRatePerSqFtMonthly: 11.20, // Higher food court CAM
    marketingFundMonthly: 2800,
    securityDepositEscrow: 433200,
    fitOutDepositHeld: 25000,
    leaseCommencementDate: '2023-01-01',
    leaseExpirationDate: '2028-12-31',
    annualEscalationPct: 3.5,
    insurancePolicyNumber: 'INS-CHUBB-55198',
    insuranceExpirationDate: '2025-11-20',
    status: LEASE_STATUSES.ACTIVE,
    contactPerson: 'Chef Marco Bellini',
    contactEmail: 'marco@bellaitalia.com',
    complianceScore: 91
  },
  {
    id: 'LSE-2023-019',
    tenantName: 'Tokyo Ramen Express & Bento',
    storeId: 'store-05',
    category: 'Food & Dining',
    unitNumber: 'FC-04 Food Court',
    floor: 'Level 3 Food Court',
    grossLeasableAreaSqFt: 850,
    baseRentPerSqFtMonthly: 62.0,
    turnoverRentPct: 8.5,
    annualTurnoverBreakpoint: 6000000,
    currentYearGrossSales: 7400000,
    camRatePerSqFtMonthly: 14.50,
    marketingFundMonthly: 1200,
    securityDepositEscrow: 158100,
    fitOutDepositHeld: 0,
    leaseCommencementDate: '2023-05-01',
    leaseExpirationDate: '2026-04-30',
    annualEscalationPct: 4.0,
    insurancePolicyNumber: 'INS-TOKIO-84192',
    insuranceExpirationDate: '2025-06-30',
    status: LEASE_STATUSES.ACTIVE,
    contactPerson: 'Kenji Sato',
    contactEmail: 'kenji@tokyoramen.jp',
    complianceScore: 96
  }
];

export const INITIAL_COMPLIANCE_AUDITS = [
  {
    id: 'AUD-2024-101',
    tenantName: 'Urban Fashion Co.',
    storeId: 'store-01',
    auditDate: '2024-10-18',
    auditor: 'Sarah Jenkins (Head of Mall Standards)',
    storefrontSignageScore: 100,
    windowDisplayLightingScore: 98,
    aisleClearanceFireSafetyScore: 95,
    soundVolumeDecibels: 54, // Target < 60 dB
    mysteryShopperHospitalityScore: 96,
    overallScore: 98,
    infractionsFound: [],
    status: 'Compliant & Certified'
  },
  {
    id: 'AUD-2024-102',
    tenantName: 'Bella Italia Trattoria',
    storeId: 'store-04',
    auditDate: '2024-10-15',
    auditor: 'Michael Chang (Health & Safety Inspector)',
    storefrontSignageScore: 92,
    windowDisplayLightingScore: 90,
    aisleClearanceFireSafetyScore: 88,
    soundVolumeDecibels: 58,
    mysteryShopperHospitalityScore: 94,
    overallScore: 91,
    infractionsFound: [
      'Outdoor patio stanchion placed 0.5m beyond designated lease line',
      'Grease filter inspection tag due for renewal next week'
    ],
    status: 'Notice of Correction Issued (Resolved)'
  }
];

class LeasingContractService {
  constructor() {
    this.storageKeyLeases = 'smartmall_leasing_contracts_db';
    this.storageKeyAudits = 'smartmall_leasing_audits_db';
    this.init();
  }

  init() {
    if (!localStorage.getItem(this.storageKeyLeases)) {
      localStorage.setItem(this.storageKeyLeases, JSON.stringify(INITIAL_LEASES));
    }
    if (!localStorage.getItem(this.storageKeyAudits)) {
      localStorage.setItem(this.storageKeyAudits, JSON.stringify(INITIAL_COMPLIANCE_AUDITS));
    }
  }

  getLeases() {
    try {
      const data = localStorage.getItem(this.storageKeyLeases);
      return data ? JSON.parse(data) : INITIAL_LEASES;
    } catch (e) {
      console.error('Error fetching leases', e);
      return INITIAL_LEASES;
    }
  }

  saveLeases(leases) {
    localStorage.setItem(this.storageKeyLeases, JSON.stringify(leases));
  }

  getAudits() {
    try {
      const data = localStorage.getItem(this.storageKeyAudits);
      return data ? JSON.parse(data) : INITIAL_COMPLIANCE_AUDITS;
    } catch (e) {
      console.error('Error fetching audits', e);
      return INITIAL_COMPLIANCE_AUDITS;
    }
  }

  saveAudits(audits) {
    localStorage.setItem(this.storageKeyAudits, JSON.stringify(audits));
  }

  /**
   * Calculates monthly Base Rent, CAM Charge, Marketing Levy, and Turnover Rent
   */
  calculateTenantMonthlyBilling(leaseId) {
    const lease = this.getLeases().find(l => l.id === leaseId);
    if (!lease) return null;

    const monthlyBaseRent = lease.grossLeasableAreaSqFt * lease.baseRentPerSqFtMonthly;
    const monthlyCam = lease.grossLeasableAreaSqFt * lease.camRatePerSqFtMonthly;
    const monthlyMarketing = lease.marketingFundMonthly;

    // Turnover rent estimation
    const excessSales = Math.max(0, lease.currentYearGrossSales - lease.annualTurnoverBreakpoint);
    const annualTurnoverRent = (excessSales * lease.turnoverRentPct) / 100;
    const estimatedMonthlyTurnoverRent = annualTurnoverRent / 12;

    const totalMonthlyInvoice = monthlyBaseRent + monthlyCam + monthlyMarketing + estimatedMonthlyTurnoverRent;

    return {
      leaseId: lease.id,
      tenantName: lease.tenantName,
      unitNumber: lease.unitNumber,
      grossLeasableAreaSqFt: lease.grossLeasableAreaSqFt,
      monthlyBaseRent: Number(monthlyBaseRent.toFixed(2)),
      monthlyCam: Number(monthlyCam.toFixed(2)),
      monthlyMarketing: Number(monthlyMarketing.toFixed(2)),
      estimatedMonthlyTurnoverRent: Number(estimatedMonthlyTurnoverRent.toFixed(2)),
      totalMonthlyInvoice: Number(totalMonthlyInvoice.toFixed(2)),
      annualTurnoverOveragePayable: Number(annualTurnoverRent.toFixed(2))
    };
  }

  draftLeaseAmendment(leaseId, newBaseRate, newExpirationDate) {
    const leases = this.getLeases();
    const updated = leases.map(l => {
      if (l.id === leaseId) {
        return {
          ...l,
          baseRentPerSqFtMonthly: Number(newBaseRate),
          leaseExpirationDate: newExpirationDate,
          status: LEASE_STATUSES.UNDER_REVIEW,
          lastAmendmentDate: new Date().toISOString().split('T')[0]
        };
      }
      return l;
    });
    this.saveLeases(updated);
    return updated;
  }

  releaseEscrowDeposit(leaseId, amountToRelease) {
    const leases = this.getLeases();
    const updated = leases.map(l => {
      if (l.id === leaseId) {
        return {
          ...l,
          fitOutDepositHeld: Math.max(0, (l.fitOutDepositHeld || 0) - Number(amountToRelease))
        };
      }
      return l;
    });
    this.saveLeases(updated);
    return updated;
  }

  conductStoreAudit(auditData) {
    const audits = this.getAudits();
    const newAudit = {
      id: `AUD-${Date.now().toString().slice(-6)}`,
      auditDate: new Date().toISOString().split('T')[0],
      ...auditData,
      overallScore: Math.round(
        (Number(auditData.storefrontSignageScore) +
          Number(auditData.windowDisplayLightingScore) +
          Number(auditData.aisleClearanceFireSafetyScore) +
          Number(auditData.mysteryShopperHospitalityScore)) / 4
      ),
      status: 'Audit Completed & Recorded'
    };
    const updated = [newAudit, ...audits];
    this.saveAudits(updated);

    // Update lease compliance score
    const leases = this.getLeases();
    const updatedLeases = leases.map(l => {
      if (l.storeId === auditData.storeId || l.tenantName === auditData.tenantName) {
        return { ...l, complianceScore: newAudit.overallScore };
      }
      return l;
    });
    this.saveLeases(updatedLeases);

    return newAudit;
  }

  calculateMallPortfolioRentTotals() {
    const leases = this.getLeases();
    let totalBaseRentAnnual = 0;
    let totalCamAnnual = 0;
    let totalTurnoverRentAnnual = 0;
    let totalOccupiedSqFt = 0;

    leases.forEach(l => {
      totalOccupiedSqFt += l.grossLeasableAreaSqFt;
      totalBaseRentAnnual += l.grossLeasableAreaSqFt * l.baseRentPerSqFtMonthly * 12;
      totalCamAnnual += l.grossLeasableAreaSqFt * l.camRatePerSqFtMonthly * 12;
      const excess = Math.max(0, l.currentYearGrossSales - l.annualTurnoverBreakpoint);
      totalTurnoverRentAnnual += (excess * l.turnoverRentPct) / 100;
    });

    return {
      totalOccupiedSqFt,
      occupancyRatePct: 94.8, // Total mall GLA = 150,000 sq ft
      totalBaseRentAnnual: Math.round(totalBaseRentAnnual),
      totalCamAnnual: Math.round(totalCamAnnual),
      totalTurnoverRentAnnual: Math.round(totalTurnoverRentAnnual),
      grossAnnualRentalYield: Math.round(totalBaseRentAnnual + totalCamAnnual + totalTurnoverRentAnnual)
    };
  }
}

export const leasingContractService = new LeasingContractService();
export default leasingContractService;
