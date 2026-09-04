/**
 * SmartMall Commercial Tenant Fit-Out, Contractor Badges & Permits Service
 * Hoarding Permits, Hot-Work Fire Safety, Noise Curfew Windows & Architectural Approvals
 */

export const FITOUT_STATUSES = {
  DRAWINGS_REVIEW: 'Architectural Drawings in Review',
  PERMITS_APPROVED: 'Permits Approved / Hoarding Staged',
  CONSTRUCTION_ACTIVE: 'Active Construction Underway',
  FINAL_INSPECTION: 'Final Life-Safety Inspection',
  COMPLETED: 'Handover / Store Opened'
};

export const INITIAL_FITOUT_PROJECTS = [
  {
    projectId: 'FIT-2024-01',
    tenantName: 'Balenciaga Flagship Galleria',
    unitNumber: 'Unit 108 (Level 1 North)',
    generalContractor: 'Turner Retail Construction International',
    superintendent: 'James Gallagher',
    superintendentPhone: '+1 (555) 741-8899',
    contractorBadgesIssued: 18,
    hoardingPermitNumber: 'HRD-L1-8812',
    hotWorkPermitActive: true,
    noiseVarianceWindow: '23:00 - 07:30 (After Mall Hours)',
    targetOpeningDate: '2024-12-01',
    progressPct: 65,
    status: FITOUT_STATUSES.CONSTRUCTION_ACTIVE,
    fitOutDepositHeld: 50000.0
  },
  {
    projectId: 'FIT-2024-02',
    tenantName: 'Apple Store Experience Hub',
    unitNumber: 'Unit 204 (Level 2 Central)',
    generalContractor: 'DPR Construction Commercial',
    superintendent: 'Sarah Jenkins',
    superintendentPhone: '+1 (555) 902-1144',
    contractorBadgesIssued: 32,
    hoardingPermitNumber: 'HRD-L2-4410',
    hotWorkPermitActive: false,
    noiseVarianceWindow: '23:00 - 08:00 (After Mall Hours)',
    targetOpeningDate: '2024-11-15',
    progressPct: 88,
    status: FITOUT_STATUSES.FINAL_INSPECTION,
    fitOutDepositHeld: 75000.0
  }
];

class TenantFitOutProjectService {
  constructor() {
    this.storageKey = 'smartmall_tenant_fitouts_db';
    this.init();
  }

  init() {
    if (!localStorage.getItem(this.storageKey)) {
      localStorage.setItem(this.storageKey, JSON.stringify(INITIAL_FITOUT_PROJECTS));
    }
  }

  getProjects() {
    try {
      const data = localStorage.getItem(this.storageKey);
      return data ? JSON.parse(data) : INITIAL_FITOUT_PROJECTS;
    } catch (e) {
      console.error('Error loading fit-out projects', e);
      return INITIAL_FITOUT_PROJECTS;
    }
  }

  saveProjects(projects) {
    localStorage.setItem(this.storageKey, JSON.stringify(projects));
  }

  createProject({ tenantName, unitNumber, generalContractor, superintendent, superintendentPhone, targetOpeningDate, fitOutDeposit = 50000 }) {
    const projects = this.getProjects();
    const newProject = {
      projectId: `FIT-${new Date().getFullYear()}-${Math.floor(10 + Math.random() * 89)}`,
      tenantName,
      unitNumber,
      generalContractor,
      superintendent,
      superintendentPhone: superintendentPhone || '+1 (555) 000-0000',
      contractorBadgesIssued: 10,
      hoardingPermitNumber: `HRD-${Math.floor(1000 + Math.random() * 9000)}`,
      hotWorkPermitActive: false,
      noiseVarianceWindow: '23:00 - 07:30 (Night Shift)',
      targetOpeningDate: targetOpeningDate || '2025-01-15',
      progressPct: 15,
      status: FITOUT_STATUSES.PERMITS_APPROVED,
      fitOutDepositHeld: Number(fitOutDeposit)
    };

    const updated = [newProject, ...projects];
    this.saveProjects(updated);
    return newProject;
  }

  toggleHotWorkPermit(projectId, active) {
    const projects = this.getProjects();
    const updated = projects.map((p) => {
      if (p.projectId === projectId) {
        return { ...p, hotWorkPermitActive: active };
      }
      return p;
    });

    this.saveProjects(updated);
    return updated.find((p) => p.projectId === projectId);
  }

  updateProgress(projectId, progressPct) {
    const projects = this.getProjects();
    const updated = projects.map((p) => {
      if (p.projectId === projectId) {
        return {
          ...p,
          progressPct: Number(progressPct),
          status: Number(progressPct) >= 100 ? FITOUT_STATUSES.COMPLETED : Number(progressPct) >= 85 ? FITOUT_STATUSES.FINAL_INSPECTION : FITOUT_STATUSES.CONSTRUCTION_ACTIVE
        };
      }
      return p;
    });

    this.saveProjects(updated);
    return updated.find((p) => p.projectId === projectId);
  }
}

export const tenantFitOutProjectService = new TenantFitOutProjectService();
export default tenantFitOutProjectService;
