/**
 * SmartMall Hydrological & Water Utility Telemetry Service
 * Stormwater Retention, Graywater Reclamation, Cooling Tower Makeup & Reverse Osmosis
 */

export const WATER_MONITORING_NODES = [
  {
    nodeId: 'WTR-STORMWATER-01',
    name: 'Subterranean Stormwater Retention Vault (B3)',
    category: 'Stormwater Infrastructure',
    currentVolumeGallons: 420000,
    maxCapacityGallons: 600000,
    fillLevelPct: 70.0,
    inflowGpm: 45.0,
    outflowPumpGpm: 0.0,
    siltFilterDifferentialPsi: 4.2,
    status: 'Nominal Staging'
  },
  {
    nodeId: 'WTR-GRAYWATER-RECLAIM',
    name: 'Advanced Membrane Bioreactor Graywater Plant',
    category: 'Water Recycling',
    currentVolumeGallons: 85000,
    maxCapacityGallons: 100000,
    fillLevelPct: 85.0,
    turbidityNtu: 0.45,
    chlorineResidualPpm: 1.8,
    dailyReclaimedGallons: 32400,
    status: 'Active Filtration & Disinfection'
  },
  {
    nodeId: 'WTR-COOLING-TOWER-01',
    name: 'Chilled Water Cooling Tower Basin Makeup',
    category: 'Cooling Towers',
    currentVolumeGallons: 18500,
    maxCapacityGallons: 25000,
    fillLevelPct: 74.0,
    cyclesOfConcentration: 4.8,
    biocideDosingPumpStatus: 'Armed (Daily Auto-Cycle)',
    conductivityMicrosiemens: 1450,
    status: 'Nominal Operations'
  },
  {
    nodeId: 'WTR-RO-POTABLE-01',
    name: 'High-Purity Reverse Osmosis Drinking Water Plant',
    category: 'Potable Water Distribution',
    currentVolumeGallons: 12000,
    maxCapacityGallons: 15000,
    fillLevelPct: 80.0,
    tdsPpm: 18,
    membranePressureBar: 55.2,
    fluxRateGfd: 16.4,
    status: 'Purifying / Active Dispensing'
  }
];

class MallWaterUtilityTelemetryService {
  constructor() {
    this.storageKey = 'smartmall_water_telemetry_db';
    this.init();
  }

  init() {
    if (!localStorage.getItem(this.storageKey)) {
      localStorage.setItem(this.storageKey, JSON.stringify(WATER_MONITORING_NODES));
    }
  }

  getNodes() {
    try {
      const data = localStorage.getItem(this.storageKey);
      return data ? JSON.parse(data) : WATER_MONITORING_NODES;
    } catch (e) {
      console.error('Error fetching water nodes', e);
      return WATER_MONITORING_NODES;
    }
  }

  saveNodes(nodes) {
    localStorage.setItem(this.storageKey, JSON.stringify(nodes));
  }

  triggerBackwashCycle(nodeId) {
    const nodes = this.getNodes();
    const updated = nodes.map((n) => {
      if (n.nodeId === nodeId) {
        return {
          ...n,
          siltFilterDifferentialPsi: 1.2,
          turbidityNtu: 0.15,
          status: 'Backwash Completed / Certified Clean'
        };
      }
      return n;
    });

    this.saveNodes(updated);
    return updated.find((n) => n.nodeId === nodeId);
  }

  getUtilitySummary() {
    const nodes = this.getNodes();
    const totalStored = nodes.reduce((sum, n) => sum + n.currentVolumeGallons, 0);

    return {
      totalCapacityGallons: 740000,
      totalWaterStoredGallons: totalStored,
      recycledTodayGallons: 32400,
      turbidityComplianceRatePct: 100.0
    };
  }
}

export const mallWaterUtilityTelemetryService = new MallWaterUtilityTelemetryService();
export default mallWaterUtilityTelemetryService;
