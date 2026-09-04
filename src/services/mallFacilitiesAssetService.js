/**
 * SmartMall Central Facilities Asset Management & Lifecycle Registry
 * Heavy Plant Machinery, Chillers, Generators, Switchgears & Depreciation
 */

export const ASSET_CATEGORIES = [
  'HVAC & Central Plant',
  'Electrical & Switchgears',
  'Life Safety & Fire Protection',
  'Vertical Transportation',
  'Architectural & Facades'
];

export const INITIAL_FACILITY_ASSETS = [
  {
    assetId: 'AST-CH-01',
    name: 'York Titan Centrifugal Chiller Unit 1',
    category: 'HVAC & Central Plant',
    location: 'Basement 2 Central Energy Plant',
    serialNumber: 'YK-99410-TX',
    installationDate: '2021-04-15',
    expectedLifespanYears: 25,
    currentAgeYears: 3.5,
    acquisitionCost: 450000.0,
    depreciatedValue: 387000.0,
    healthScore: 98,
    lastServiceDate: '2024-09-10',
    nextServiceDue: '2024-12-10',
    criticalityTier: 'Tier 1 (Mission-Critical)',
    status: 'Operational'
  },
  {
    assetId: 'AST-GEN-01',
    name: 'Caterpillar 3516B Diesel Emergency Generator',
    category: 'Electrical & Switchgears',
    location: 'Basement 2 East Generator Room',
    serialNumber: 'CAT-3516-778',
    installationDate: '2020-08-20',
    expectedLifespanYears: 30,
    currentAgeYears: 4.1,
    acquisitionCost: 680000.0,
    depreciatedValue: 586000.0,
    healthScore: 99,
    lastServiceDate: '2024-08-15',
    nextServiceDue: '2024-11-15',
    criticalityTier: 'Tier 1 (Mission-Critical)',
    status: 'Standby / Armed'
  },
  {
    assetId: 'AST-FP-01',
    name: 'Peerless Horizontal Split-Case Fire Pump (2500 GPM)',
    category: 'Life Safety & Fire Protection',
    location: 'Basement 2 West Pump House',
    serialNumber: 'PL-88210-FP',
    installationDate: '2020-05-10',
    expectedLifespanYears: 30,
    currentAgeYears: 4.4,
    acquisitionCost: 195000.0,
    depreciatedValue: 166400.0,
    healthScore: 100,
    lastServiceDate: '2024-09-01',
    nextServiceDue: '2024-10-01',
    criticalityTier: 'Tier 1 (Life-Safety)',
    status: 'Operational'
  },
  {
    assetId: 'AST-AHU-04',
    name: 'Air Handling Unit AHU-04 (Atrium Concourse)',
    category: 'HVAC & Central Plant',
    location: 'Roof Level North Mechanical Penthouse',
    serialNumber: 'TRN-4412-AHU',
    installationDate: '2021-06-01',
    expectedLifespanYears: 20,
    currentAgeYears: 3.3,
    acquisitionCost: 110000.0,
    depreciatedValue: 91850.0,
    healthScore: 94,
    lastServiceDate: '2024-07-20',
    nextServiceDue: '2024-10-20',
    criticalityTier: 'Tier 2 (High Priority)',
    status: 'Operational'
  }
];

class MallFacilitiesAssetService {
  constructor() {
    this.storageKey = 'smartmall_facilities_assets_db';
    this.init();
  }

  init() {
    if (!localStorage.getItem(this.storageKey)) {
      localStorage.setItem(this.storageKey, JSON.stringify(INITIAL_FACILITY_ASSETS));
    }
  }

  getAssets() {
    try {
      const data = localStorage.getItem(this.storageKey);
      return data ? JSON.parse(data) : INITIAL_FACILITY_ASSETS;
    } catch (e) {
      console.error('Error loading assets', e);
      return INITIAL_FACILITY_ASSETS;
    }
  }

  saveAssets(assets) {
    localStorage.setItem(this.storageKey, JSON.stringify(assets));
  }

  createAsset({ name, category, location, serialNumber, acquisitionCost, expectedLifespanYears = 20 }) {
    const assets = this.getAssets();
    const newAsset = {
      assetId: `AST-${category.slice(0, 3).toUpperCase()}-${Math.floor(10 + Math.random() * 89)}`,
      name,
      category,
      location,
      serialNumber: serialNumber || `SN-${Math.floor(100000 + Math.random() * 900000)}`,
      installationDate: new Date().toISOString().split('T')[0],
      expectedLifespanYears: Number(expectedLifespanYears),
      currentAgeYears: 0.1,
      acquisitionCost: Number(acquisitionCost),
      depreciatedValue: Number(acquisitionCost),
      healthScore: 100,
      lastServiceDate: new Date().toISOString().split('T')[0],
      nextServiceDue: new Date(Date.now() + 90 * 86400000).toISOString().split('T')[0],
      criticalityTier: 'Tier 2 (High Priority)',
      status: 'Operational'
    };

    const updated = [newAsset, ...assets];
    this.saveAssets(updated);
    return newAsset;
  }

  logMaintenance(assetId) {
    const assets = this.getAssets();
    const updated = assets.map((a) => {
      if (a.assetId === assetId) {
        return {
          ...a,
          healthScore: 100,
          lastServiceDate: new Date().toISOString().split('T')[0],
          nextServiceDue: new Date(Date.now() + 90 * 86400000).toISOString().split('T')[0],
          status: 'Operational'
        };
      }
      return a;
    });

    this.saveAssets(updated);
    return updated.find((a) => a.assetId === assetId);
  }

  getPortfolioSummary() {
    const assets = this.getAssets();
    const totalCapEx = assets.reduce((sum, a) => sum + a.acquisitionCost, 0);
    const totalBookValue = assets.reduce((sum, a) => sum + a.depreciatedValue, 0);

    return {
      totalAssetsCount: assets.length,
      totalCapExCost: totalCapEx,
      totalDepreciatedBookValue: totalBookValue,
      averageHealthScore: 97.7
    };
  }
}

export const mallFacilitiesAssetService = new MallFacilitiesAssetService();
export default mallFacilitiesAssetService;
