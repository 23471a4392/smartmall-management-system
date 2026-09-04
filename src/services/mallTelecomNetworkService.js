/**
 * SmartMall Indoor 5G DAS & Wi-Fi 6E Enterprise Telecom Network Service
 * Small-Cell In-Building Cellular Radios, Fiber Uplinks & Captive Portal Telemetry
 */

export const TELECOM_CELL_NODES = [
  {
    nodeId: 'DAS-L1-ATRIUM',
    name: 'Grand Central Atrium 5G Ultra-Wideband Cell',
    carrierBands: 'Verizon n77 (3.7 GHz) + AT&T C-Band + T-Mobile n41',
    connectedDevices: 1840,
    txPowerDbm: 24.0,
    snrDb: 28.5,
    downlinkMbps: 840,
    uplinkMbps: 115,
    status: 'Nominal High-Density Broadcast'
  },
  {
    nodeId: 'DAS-L2-GALLERIA',
    name: 'Level 2 Luxury Galleria & Skybridge DAS Node',
    carrierBands: 'Multi-Operator Neutral Host DAS',
    connectedDevices: 920,
    txPowerDbm: 21.0,
    snrDb: 31.0,
    downlinkMbps: 720,
    uplinkMbps: 95,
    status: 'Nominal High-Density Broadcast'
  },
  {
    nodeId: 'DAS-L3-CINE-FOOD',
    name: 'Level 3 Food Court & CineMax Multiplex Node',
    carrierBands: 'Multi-Operator Neutral Host DAS',
    connectedDevices: 2150,
    txPowerDbm: 24.0,
    snrDb: 26.8,
    downlinkMbps: 680,
    uplinkMbps: 88,
    status: 'Nominal High-Density Broadcast'
  },
  {
    nodeId: 'DAS-B1-PARKING',
    name: 'Basement 1 & Subterranean Valet Radiating Cable',
    carrierBands: 'Coaxial Leaky Feeder (Emergency & Cellular 700/800 MHz)',
    connectedDevices: 410,
    txPowerDbm: 27.0,
    snrDb: 24.0,
    downlinkMbps: 350,
    uplinkMbps: 45,
    status: 'Nominal / FirstNet Public Safety Active'
  }
];

export const FIBER_CIRCUITS = [
  {
    circuitId: 'CIR-PRIMARY-10G',
    provider: 'Lumen Technologies Dark Fiber Ring',
    bandwidthGbps: 10,
    currentUtilizationPct: 42.5,
    latencyMs: 1.8,
    packetLossPct: 0.0,
    status: 'Active Route (Primary Ring)'
  },
  {
    circuitId: 'CIR-SECONDARY-10G',
    provider: 'Zayo Group Diverse Fiber Path (South Ingress)',
    bandwidthGbps: 10,
    currentUtilizationPct: 0.5,
    latencyMs: 2.1,
    packetLossPct: 0.0,
    status: 'Standby Route (Hot-Spare Failover)'
  }
];

class MallTelecomNetworkService {
  constructor() {
    this.storageKeyNodes = 'smartmall_telecom_nodes_db';
    this.storageKeyCircuits = 'smartmall_telecom_circuits_db';
    this.init();
  }

  init() {
    if (!localStorage.getItem(this.storageKeyNodes)) {
      localStorage.setItem(this.storageKeyNodes, JSON.stringify(TELECOM_CELL_NODES));
    }
    if (!localStorage.getItem(this.storageKeyCircuits)) {
      localStorage.setItem(this.storageKeyCircuits, JSON.stringify(FIBER_CIRCUITS));
    }
  }

  getNodes() {
    try {
      const data = localStorage.getItem(this.storageKeyNodes);
      return data ? JSON.parse(data) : TELECOM_CELL_NODES;
    } catch (e) {
      console.error('Error loading nodes', e);
      return TELECOM_CELL_NODES;
    }
  }

  getCircuits() {
    try {
      const data = localStorage.getItem(this.storageKeyCircuits);
      return data ? JSON.parse(data) : FIBER_CIRCUITS;
    } catch (e) {
      console.error('Error loading circuits', e);
      return FIBER_CIRCUITS;
    }
  }

  simulateFailover() {
    const circuits = this.getCircuits();
    const updated = circuits.map((c) => {
      if (c.circuitId === 'CIR-SECONDARY-10G') {
        return { ...c, status: 'Active Route (Failover Engaged)', currentUtilizationPct: 44.0 };
      }
      if (c.circuitId === 'CIR-PRIMARY-10G') {
        return { ...c, status: 'Under Maintenance / BGP Diverted' };
      }
      return c;
    });

    localStorage.setItem(this.storageKeyCircuits, JSON.stringify(updated));
    return updated;
  }

  resetCircuits() {
    localStorage.setItem(this.storageKeyCircuits, JSON.stringify(FIBER_CIRCUITS));
    return FIBER_CIRCUITS;
  }
}

export const mallTelecomNetworkService = new MallTelecomNetworkService();
export default mallTelecomNetworkService;
