/**
 * SmartMall Spatial Footfall, Dwell-Time & Multi-Floor Heatmap Analytics Engine
 * Optical Turnstiles, Wi-Fi Probe Telemetry, BLE Beacons & Corridor Conversion Ratios
 */

export const MALL_FLOORS = [
  { id: 'L1', name: 'Level 1 - Grand Promenade & Luxury Atrium', totalAreaSqMeters: 14500, entranceGates: ['Gate 1 North', 'Gate 2 South', 'Valet Portal'] },
  { id: 'L2', name: 'Level 2 - High Street Fashion & Electronics', totalAreaSqMeters: 13800, entranceGates: ['Skybridge Walkway', 'Central Escalator Hub'] },
  { id: 'L3', name: 'Level 3 - Food Court, CineMax & Family Arena', totalAreaSqMeters: 14200, entranceGates: ['Terrace Escalator', 'Express Cinema Elevator'] },
  { id: 'B1', name: 'Basement 1 - Valet Parking & EV Supercharger Hub', totalAreaSqMeters: 16000, entranceGates: ['Vehicular Ramp North', 'Vehicular Ramp South'] },
  { id: 'B2', name: 'Basement 2 - Underground Parking & Logistics Bay', totalAreaSqMeters: 15500, entranceGates: ['Loading Dock Gates', 'Service Lifts'] }
];

export const INITIAL_HEATMAP_NODES = [
  // Level 1 Nodes
  { id: 'HN-L1-01', floor: 'L1', zone: 'Grand Central Atrium Stage', x: 50, y: 50, currentDensityPct: 88, shopperCount: 420, avgDwellMinutes: 28, status: 'Peak Flow' },
  { id: 'HN-L1-02', floor: 'L1', zone: 'North Entrance Gate Turnstiles', x: 20, y: 30, currentDensityPct: 74, shopperCount: 310, avgDwellMinutes: 6, status: 'Active Ingress' },
  { id: 'HN-L1-03', floor: 'L1', zone: 'Luxury Fashion Corridor East', x: 80, y: 35, currentDensityPct: 62, shopperCount: 185, avgDwellMinutes: 34, status: 'Optimal' },
  { id: 'HN-L1-04', floor: 'L1', zone: 'South Entrance Concierge Desk', x: 50, y: 85, currentDensityPct: 68, shopperCount: 240, avgDwellMinutes: 12, status: 'Active Ingress' },
  { id: 'HN-L1-05', floor: 'L1', zone: 'West Boutique Arcades', x: 20, y: 70, currentDensityPct: 45, shopperCount: 130, avgDwellMinutes: 22, status: 'Nominal' },

  // Level 2 Nodes
  { id: 'HN-L2-01', floor: 'L2', zone: 'Central Escalator Landing L2', x: 50, y: 50, currentDensityPct: 82, shopperCount: 360, avgDwellMinutes: 8, status: 'Peak Flow' },
  { id: 'HN-L2-02', floor: 'L2', zone: 'TechHub Mega-Store Forecourt', x: 30, y: 35, currentDensityPct: 79, shopperCount: 290, avgDwellMinutes: 42, status: 'High Engagement' },
  { id: 'HN-L2-03', floor: 'L2', zone: 'Youth & Athleisure Pavilion', x: 75, y: 40, currentDensityPct: 58, shopperCount: 210, avgDwellMinutes: 26, status: 'Nominal' },
  { id: 'HN-L2-04', floor: 'L2', zone: 'Beauty & Wellness Concourse', x: 70, y: 75, currentDensityPct: 64, shopperCount: 230, avgDwellMinutes: 38, status: 'Optimal' },
  { id: 'HN-L2-05', floor: 'L2', zone: 'Skybridge Glass Overlook', x: 25, y: 80, currentDensityPct: 40, shopperCount: 110, avgDwellMinutes: 15, status: 'Nominal' },

  // Level 3 Nodes
  { id: 'HN-L3-01', floor: 'L3', zone: 'Food Court Central Seating Oasis', x: 45, y: 50, currentDensityPct: 94, shopperCount: 680, avgDwellMinutes: 48, status: 'Congested / Peak Dining' },
  { id: 'HN-L3-02', floor: 'L3', zone: 'CineMax Box Office & Concessions', x: 80, y: 30, currentDensityPct: 85, shopperCount: 410, avgDwellMinutes: 35, status: 'Peak Flow' },
  { id: 'HN-L3-03', floor: 'L3', zone: 'VR Arena & Bowling Entrance', x: 80, y: 75, currentDensityPct: 70, shopperCount: 260, avgDwellMinutes: 65, status: 'High Dwell' },
  { id: 'HN-L3-04', floor: 'L3', zone: 'Gourmet Trattoria Outdoor Terrace', x: 20, y: 40, currentDensityPct: 76, shopperCount: 280, avgDwellMinutes: 72, status: 'Optimal' }
];

export const HOURLY_FOOTFALL_DISTRIBUTION = [
  { hour: '10:00 AM', visitors: 1420, conversionPct: 18.4 },
  { hour: '11:00 AM', visitors: 2840, conversionPct: 22.1 },
  { hour: '12:00 PM', visitors: 4950, conversionPct: 34.8 }, // Lunch peak
  { hour: '01:00 PM', visitors: 5820, conversionPct: 38.2 },
  { hour: '02:00 PM', visitors: 4210, conversionPct: 29.5 },
  { hour: '03:00 PM', visitors: 3950, conversionPct: 31.0 },
  { hour: '04:00 PM', visitors: 4800, conversionPct: 36.4 },
  { hour: '05:00 PM', visitors: 6450, conversionPct: 42.8 }, // Evening commute
  { hour: '06:00 PM', visitors: 7890, conversionPct: 48.5 }, // Peak shopping
  { hour: '07:00 PM', visitors: 8420, conversionPct: 51.2 }, // Dinner & cinema
  { hour: '08:00 PM', visitors: 7100, conversionPct: 44.0 },
  { hour: '09:00 PM', visitors: 4150, conversionPct: 32.5 }
];

class FootfallAnalyticsService {
  constructor() {
    this.storageKeyNodes = 'smartmall_footfall_nodes_db';
    this.init();
  }

  init() {
    if (!localStorage.getItem(this.storageKeyNodes)) {
      localStorage.setItem(this.storageKeyNodes, JSON.stringify(INITIAL_HEATMAP_NODES));
    }
  }

  getHeatmapNodes(floor = 'L1') {
    try {
      const data = localStorage.getItem(this.storageKeyNodes);
      const allNodes = data ? JSON.parse(data) : INITIAL_HEATMAP_NODES;
      return allNodes.filter(n => n.floor === floor);
    } catch (e) {
      console.error('Error loading heatmap nodes', e);
      return INITIAL_HEATMAP_NODES.filter(n => n.floor === floor);
    }
  }

  saveHeatmapNodes(nodes) {
    localStorage.setItem(this.storageKeyNodes, JSON.stringify(nodes));
  }

  simulateLiveFootfallTick() {
    const data = localStorage.getItem(this.storageKeyNodes);
    const nodes = data ? JSON.parse(data) : INITIAL_HEATMAP_NODES;

    const updated = nodes.map(n => {
      const delta = Math.floor(Math.random() * 21) - 10;
      const newCount = Math.max(20, n.shopperCount + delta);
      const density = Math.min(100, Math.max(10, Math.round((newCount / 500) * 100)));

      let status = 'Nominal';
      if (density >= 85) status = 'Congested / Peak Flow';
      else if (density >= 65) status = 'Optimal Flow';

      return {
        ...n,
        shopperCount: newCount,
        currentDensityPct: density,
        status
      };
    });

    this.saveHeatmapNodes(updated);
    return updated;
  }

  calculateMallOccupancyMetrics() {
    const data = localStorage.getItem(this.storageKeyNodes);
    const nodes = data ? JSON.parse(data) : INITIAL_HEATMAP_NODES;

    const currentTotalInside = nodes.reduce((sum, n) => sum + n.shopperCount, 0);
    const maxSafeCapacity = 8500;
    const capacityUtilizationPct = Number(((currentTotalInside / maxSafeCapacity) * 100).toFixed(1));

    return {
      currentShoppersInside: currentTotalInside,
      maxSafeCapacity,
      capacityUtilizationPct,
      peakHourToday: '07:00 PM (8,420 Shoppers)',
      avgMallDwellTimeMinutes: 76.4,
      totalFootfallRecordedToday: 62000,
      turnstileIngressRatePerMin: 142
    };
  }

  exportFootfallReportCSV(floor = 'L1') {
    const nodes = this.getHeatmapNodes(floor);
    const headers = 'Node ID,Floor,Zone,Density %,Shopper Count,Avg Dwell Minutes,Status\n';
    const rows = nodes.map(n =>
      `${n.id},${n.floor},"${n.zone}",${n.currentDensityPct}%,${n.shopperCount},${n.avgDwellMinutes}m,${n.status}`
    ).join('\n');

    return headers + rows;
  }
}

export const footfallAnalyticsService = new FootfallAnalyticsService();
export default footfallAnalyticsService;
