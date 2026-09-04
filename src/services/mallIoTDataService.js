/**
 * SmartMall IoT & Building Management System (BMS) Data Engine
 * Enterprise Telemetry, Energy Load Balancing, Sensor Calibration & Diagnostics
 */

export const SENSOR_TYPES = {
  TEMPERATURE: 'temperature',
  HUMIDITY: 'humidity',
  AQI: 'air_quality_index',
  CHILLER_FLOW: 'chiller_flow_rate',
  VIBRATION: 'vibration_frequency',
  CURRENT_LOAD: 'electrical_current_amperes',
  VOLTAGE: 'electrical_voltage',
  WATER_LEAK: 'water_leakage_detector',
  DOOR_CONTACT: 'magnetic_door_contact',
  SMOKE_OPTICAL: 'optical_smoke_density',
  ELEVATOR_LOAD: 'elevator_cabin_strain'
};

export const SENSOR_STATUSES = {
  OPTIMAL: 'Optimal',
  NOMINAL: 'Nominal',
  WARNING: 'Warning',
  CRITICAL: 'Critical',
  OFFLINE: 'Offline',
  CALIBRATING: 'Calibrating'
};

export const ZONES = [
  { id: 'zone-l1-atrium', name: 'Level 1 - Grand Central Atrium', floor: 'L1', squareMeters: 4500 },
  { id: 'zone-l1-north', name: 'Level 1 - North Luxury Promenade', floor: 'L1', squareMeters: 3200 },
  { id: 'zone-l1-south', name: 'Level 1 - South Entrance & Transit Hub', floor: 'L1', squareMeters: 2800 },
  { id: 'zone-l2-fashion', name: 'Level 2 - High Street Fashion Galleria', floor: 'L2', squareMeters: 5100 },
  { id: 'zone-l2-beauty', name: 'Level 2 - Beauty & Lifestyle Concourse', floor: 'L2', squareMeters: 3400 },
  { id: 'zone-l3-food', name: 'Level 3 - Gourmet Food Court & Terrace', floor: 'L3', squareMeters: 4200 },
  { id: 'zone-l3-cinema', name: 'Level 3 - CineMax Multiplex & Entertainment', floor: 'L3', squareMeters: 4800 },
  { id: 'zone-b1-parking', name: 'Basement 1 - Premium Valet & EV Hub', floor: 'B1', squareMeters: 6200 },
  { id: 'zone-b2-logistics', name: 'Basement 2 - Logistics Loading Dock & Vault', floor: 'B2', squareMeters: 5500 }
];

export const INITIAL_ENERGY_NODES = [
  {
    id: 'chiller-01',
    name: 'Primary Centrifugal Chiller Plant A',
    zone: 'Roof Mechanical Penthouse',
    capacityTons: 1200,
    currentLoadKw: 845.6,
    flowRateGpm: 2400,
    chilledWaterSupplyTempF: 44.2,
    chilledWaterReturnTempF: 54.8,
    copEfficiency: 5.82,
    status: 'Running',
    healthScore: 97
  },
  {
    id: 'chiller-02',
    name: 'Variable Speed Magnetic Chiller Plant B',
    zone: 'Roof Mechanical Penthouse',
    capacityTons: 1200,
    currentLoadKw: 620.4,
    flowRateGpm: 1850,
    chilledWaterSupplyTempF: 44.0,
    chilledWaterReturnTempF: 53.6,
    copEfficiency: 6.14,
    status: 'Running',
    healthScore: 99
  },
  {
    id: 'chiller-03',
    name: 'Auxiliary Turbocor Chiller Plant C',
    zone: 'Roof Mechanical Penthouse',
    capacityTons: 800,
    currentLoadKw: 0,
    flowRateGpm: 0,
    chilledWaterSupplyTempF: 45.0,
    chilledWaterReturnTempF: 45.0,
    copEfficiency: 0,
    status: 'Standby',
    healthScore: 100
  },
  {
    id: 'solar-rooftop-01',
    name: 'Bifacial Monocrystalline Solar Array 1',
    zone: 'Rooftop West Wing',
    capacityKwPeak: 650,
    currentOutputKw: 482.3,
    efficiencyPct: 21.8,
    irradianceWm2: 840,
    inverterHealth: 'Optimal',
    status: 'Generating',
    todaysGenerationKwh: 3140
  },
  {
    id: 'solar-rooftop-02',
    name: 'Bifacial Monocrystalline Solar Array 2',
    zone: 'Rooftop East Wing',
    capacityKwPeak: 550,
    currentOutputKw: 410.7,
    efficiencyPct: 21.4,
    irradianceWm2: 835,
    inverterHealth: 'Optimal',
    status: 'Generating',
    todaysGenerationKwh: 2680
  },
  {
    id: 'generator-01',
    name: 'Emergency Diesel Generator Unit Alpha (Cummins 2500kVA)',
    zone: 'Basement 2 Utility Bunker',
    capacityKva: 2500,
    fuelTankLevelPct: 94.5,
    batteryVoltage: 27.4,
    oilPressurePsi: 58.2,
    coolantTempF: 110.0,
    status: 'Auto Standby',
    lastTestDate: '2024-10-15',
    testResult: 'Passed (100% Load Transfer in 8.4s)'
  },
  {
    id: 'generator-02',
    name: 'Emergency Diesel Generator Unit Bravo (Caterpillar 2000kVA)',
    zone: 'Basement 2 Utility Bunker',
    capacityKva: 2000,
    fuelTankLevelPct: 92.0,
    batteryVoltage: 27.1,
    oilPressurePsi: 56.4,
    coolantTempF: 108.5,
    status: 'Auto Standby',
    lastTestDate: '2024-10-12',
    testResult: 'Passed (100% Load Transfer in 9.1s)'
  }
];

export const INITIAL_IOT_SENSORS = [
  {
    id: 'SNS-AQI-01',
    name: 'Atrium Air Quality & PM2.5 Monitor',
    zoneId: 'zone-l1-atrium',
    zoneName: 'Level 1 - Grand Central Atrium',
    type: SENSOR_TYPES.AQI,
    unit: 'AQI Index',
    reading: 28,
    optimalRange: '0 - 50 AQI (Good)',
    co2Ppm: 480,
    pm25Ugm3: 6.8,
    pm10Ugm3: 11.2,
    vocPpb: 120,
    status: SENSOR_STATUSES.OPTIMAL,
    lastCalibrated: '2024-09-10',
    batteryPct: 100, // Wired PoE
    telemetryTimestamp: new Date().toLocaleTimeString()
  },
  {
    id: 'SNS-AQI-02',
    name: 'Food Court Fresh Air Intake Monitor',
    zoneId: 'zone-l3-food',
    zoneName: 'Level 3 - Gourmet Food Court',
    type: SENSOR_TYPES.AQI,
    unit: 'AQI Index',
    reading: 42,
    optimalRange: '0 - 50 AQI (Good)',
    co2Ppm: 650,
    pm25Ugm3: 10.4,
    pm10Ugm3: 18.0,
    vocPpb: 210,
    status: SENSOR_STATUSES.OPTIMAL,
    lastCalibrated: '2024-09-12',
    batteryPct: 100,
    telemetryTimestamp: new Date().toLocaleTimeString()
  },
  {
    id: 'SNS-VIB-ESC-01',
    name: 'Atrium North Escalator Main Drive Gearbox Vibration',
    zoneId: 'zone-l1-north',
    zoneName: 'Level 1 - North Promenade',
    type: SENSOR_TYPES.VIBRATION,
    unit: 'mm/s RMS',
    reading: 1.42,
    optimalRange: '< 2.80 mm/s',
    bearingTempF: 118.4,
    motorLoadPct: 62.4,
    stepChainTensionN: 4800,
    status: SENSOR_STATUSES.OPTIMAL,
    lastCalibrated: '2024-08-20',
    batteryPct: 98,
    telemetryTimestamp: new Date().toLocaleTimeString()
  },
  {
    id: 'SNS-VIB-ESC-02',
    name: 'Cinema South Escalator Handrail Drive Vibration',
    zoneId: 'zone-l3-cinema',
    zoneName: 'Level 3 - Cinema',
    type: SENSOR_TYPES.VIBRATION,
    unit: 'mm/s RMS',
    reading: 2.95,
    optimalRange: '< 2.80 mm/s',
    bearingTempF: 132.8,
    motorLoadPct: 78.1,
    stepChainTensionN: 5120,
    status: SENSOR_STATUSES.WARNING,
    lastCalibrated: '2024-07-14',
    batteryPct: 92,
    telemetryTimestamp: new Date().toLocaleTimeString()
  },
  {
    id: 'SNS-ELV-LOAD-01',
    name: 'Glass Scenic Elevator 1 (Elevator Shaft A) Load Sensor',
    zoneId: 'zone-l1-atrium',
    zoneName: 'Level 1 - Atrium',
    type: SENSOR_TYPES.ELEVATOR_LOAD,
    unit: 'kg Load',
    reading: 680,
    capacityKg: 1600,
    passengerCountEstimated: 9,
    doorCycleCountToday: 412,
    guideShoeWearPct: 14,
    status: SENSOR_STATUSES.OPTIMAL,
    lastCalibrated: '2024-09-01',
    batteryPct: 100,
    telemetryTimestamp: new Date().toLocaleTimeString()
  },
  {
    id: 'SNS-WTR-B2-01',
    name: 'Basement 2 Chiller Plant Room Sump Leak Detector',
    zoneId: 'zone-b2-logistics',
    zoneName: 'Basement 2 - Logistics Bunker',
    type: SENSOR_TYPES.WATER_LEAK,
    unit: 'Resistivity Ohm',
    reading: 998000,
    optimalRange: '> 500,000 Ohm (Dry)',
    moisturePct: 0.0,
    sumpPumpStatus: 'Idle (Dry Pit)',
    status: SENSOR_STATUSES.OPTIMAL,
    lastCalibrated: '2024-08-01',
    batteryPct: 96,
    telemetryTimestamp: new Date().toLocaleTimeString()
  },
  {
    id: 'SNS-FIRE-DR-L1',
    name: 'Main Atrium Level 1 Fire Compartment Rolling Shutter',
    zoneId: 'zone-l1-atrium',
    zoneName: 'Level 1 - Atrium',
    type: SENSOR_TYPES.DOOR_CONTACT,
    unit: 'Status Flag',
    reading: 1, // 1 = Securely Open, 0 = Tripped/Closed
    batteryBackupVolts: 24.2,
    releaseMechanismHealth: 'Armed & Ready',
    smokeDetectorCoupled: 'Normal',
    status: SENSOR_STATUSES.OPTIMAL,
    lastCalibrated: '2024-10-01',
    batteryPct: 100,
    telemetryTimestamp: new Date().toLocaleTimeString()
  },
  {
    id: 'SNS-PWR-MAIN-01',
    name: 'Main Substation Incoming 11kV Feeder Transformer 1',
    zoneId: 'zone-b2-logistics',
    zoneName: 'Basement 2 Substation',
    type: SENSOR_TYPES.CURRENT_LOAD,
    unit: 'Amperes (A)',
    reading: 1420.5,
    voltagePhaseA: 402.1,
    voltagePhaseB: 401.8,
    voltagePhaseC: 402.5,
    powerFactor: 0.982,
    frequencyHz: 60.02,
    totalPowerKw: 988.4,
    status: SENSOR_STATUSES.OPTIMAL,
    lastCalibrated: '2024-06-15',
    batteryPct: 100,
    telemetryTimestamp: new Date().toLocaleTimeString()
  },
  {
    id: 'SNS-RST-L2-01',
    name: 'Level 2 Executive Restroom Smart Dispenser Telemetry',
    zoneId: 'zone-l2-fashion',
    zoneName: 'Level 2 - High Street Fashion',
    type: 'dispenser_telemetry',
    unit: 'Liquid / Paper %',
    soapLevelPct: 78,
    paperTowelPct: 64,
    odorNeutralizerPct: 82,
    footfallSinceLastSanitized: 68,
    restroomCleanlinessScore: 98,
    status: SENSOR_STATUSES.OPTIMAL,
    lastCalibrated: '2024-10-20',
    batteryPct: 91,
    telemetryTimestamp: new Date().toLocaleTimeString()
  },
  {
    id: 'SNS-EV-PWR-B1',
    name: 'Basement 1 EV DC Fast Charging Sub-Panel 480V',
    zoneId: 'zone-b1-parking',
    zoneName: 'Basement 1 - Valet EV Hub',
    type: SENSOR_TYPES.CURRENT_LOAD,
    unit: 'kW Demand',
    reading: 384.2,
    activeChargers: 6,
    totalChargers: 8,
    temperatureC: 38.4,
    status: SENSOR_STATUSES.NOMINAL,
    lastCalibrated: '2024-09-25',
    batteryPct: 100,
    telemetryTimestamp: new Date().toLocaleTimeString()
  }
];

export const INITIAL_EMERGENCY_ZONES = [
  {
    id: 'em-zone-01',
    name: 'Level 1 Public Concourse & Atrium',
    sprinklerPressurePsi: 142,
    fireStrobesActive: false,
    smokeExhaustFansRunning: false,
    emergencyExitDoorsUnlocked: true,
    paAnnouncementChannel: 'Ch 1 - L1 Concourse',
    evacuationStatus: 'Standby / Normal Operations'
  },
  {
    id: 'em-zone-02',
    name: 'Level 2 Fashion Retail Corridors',
    sprinklerPressurePsi: 138,
    fireStrobesActive: false,
    smokeExhaustFansRunning: false,
    emergencyExitDoorsUnlocked: true,
    paAnnouncementChannel: 'Ch 2 - L2 Retail',
    evacuationStatus: 'Standby / Normal Operations'
  },
  {
    id: 'em-zone-03',
    name: 'Level 3 Food Court & CineMax Auditoriums',
    sprinklerPressurePsi: 140,
    fireStrobesActive: false,
    smokeExhaustFansRunning: false,
    emergencyExitDoorsUnlocked: true,
    paAnnouncementChannel: 'Ch 3 - L3 Cinema & Dining',
    evacuationStatus: 'Standby / Normal Operations'
  },
  {
    id: 'em-zone-04',
    name: 'Basement 1 & 2 Parking & Logistics Bunker',
    sprinklerPressurePsi: 155,
    fireStrobesActive: false,
    smokeExhaustFansRunning: false,
    emergencyExitDoorsUnlocked: true,
    paAnnouncementChannel: 'Ch 4 - Basement Parking',
    evacuationStatus: 'Standby / Normal Operations'
  }
];

class MallIoTDataService {
  constructor() {
    this.storageKeySensors = 'smartmall_iot_sensors_db';
    this.storageKeyEnergy = 'smartmall_iot_energy_db';
    this.storageKeyEmergency = 'smartmall_iot_emergency_db';
    this.init();
  }

  init() {
    if (!localStorage.getItem(this.storageKeySensors)) {
      localStorage.setItem(this.storageKeySensors, JSON.stringify(INITIAL_IOT_SENSORS));
    }
    if (!localStorage.getItem(this.storageKeyEnergy)) {
      localStorage.setItem(this.storageKeyEnergy, JSON.stringify(INITIAL_ENERGY_NODES));
    }
    if (!localStorage.getItem(this.storageKeyEmergency)) {
      localStorage.setItem(this.storageKeyEmergency, JSON.stringify(INITIAL_EMERGENCY_ZONES));
    }
  }

  getSensors() {
    try {
      const data = localStorage.getItem(this.storageKeySensors);
      return data ? JSON.parse(data) : INITIAL_IOT_SENSORS;
    } catch (e) {
      console.error('Error loading IoT sensors', e);
      return INITIAL_IOT_SENSORS;
    }
  }

  saveSensors(sensors) {
    localStorage.setItem(this.storageKeySensors, JSON.stringify(sensors));
  }

  getEnergyNodes() {
    try {
      const data = localStorage.getItem(this.storageKeyEnergy);
      return data ? JSON.parse(data) : INITIAL_ENERGY_NODES;
    } catch (e) {
      console.error('Error loading energy nodes', e);
      return INITIAL_ENERGY_NODES;
    }
  }

  saveEnergyNodes(nodes) {
    localStorage.setItem(this.storageKeyEnergy, JSON.stringify(nodes));
  }

  getEmergencyZones() {
    try {
      const data = localStorage.getItem(this.storageKeyEmergency);
      return data ? JSON.parse(data) : INITIAL_EMERGENCY_ZONES;
    } catch (e) {
      console.error('Error loading emergency zones', e);
      return INITIAL_EMERGENCY_ZONES;
    }
  }

  saveEmergencyZones(zones) {
    localStorage.setItem(this.storageKeyEmergency, JSON.stringify(zones));
  }

  recalibrateSensor(sensorId) {
    const sensors = this.getSensors();
    const updated = sensors.map(s => {
      if (s.id === sensorId) {
        return {
          ...s,
          status: SENSOR_STATUSES.OPTIMAL,
          lastCalibrated: new Date().toISOString().split('T')[0],
          telemetryTimestamp: new Date().toLocaleTimeString(),
          reading: s.type === SENSOR_TYPES.VIBRATION ? 1.35 : s.reading
        };
      }
      return s;
    });
    this.saveSensors(updated);
    return updated;
  }

  triggerSensorDiagnostics(sensorId) {
    const sensors = this.getSensors();
    const sensor = sensors.find(s => s.id === sensorId);
    if (!sensor) return null;

    const report = {
      sensorId: sensor.id,
      name: sensor.name,
      timestamp: new Date().toISOString(),
      firmwareVersion: 'v4.18.2-LTS',
      signalStrengthDbm: -62,
      latencyMs: 14,
      packetLossPct: 0.0,
      analogLoopbackTest: 'PASS',
      crcChecksumTest: 'PASS',
      operatingVoltage: 3.32,
      diagnosticVerdict: 'Sensor transceiver and optical pickup are operating within factory calibration limits.'
    };
    return report;
  }

  adjustChillerSetpoint(chillerId, targetTempF) {
    const nodes = this.getEnergyNodes();
    const updated = nodes.map(n => {
      if (n.id === chillerId) {
        return {
          ...n,
          chilledWaterSupplyTempF: targetTempF,
          copEfficiency: Number((5.5 + Math.random() * 0.8).toFixed(2))
        };
      }
      return n;
    });
    this.saveEnergyNodes(updated);
    return updated;
  }

  executeEmergencyGeneratorTest(genId) {
    const nodes = this.getEnergyNodes();
    const updated = nodes.map(n => {
      if (n.id === genId) {
        return {
          ...n,
          status: 'Auto Standby (Certified)',
          lastTestDate: new Date().toISOString().split('T')[0],
          testResult: `Passed (Automatic Transfer Test completed at ${new Date().toLocaleTimeString()} - 100% Load nominal)`
        };
      }
      return n;
    });
    this.saveEnergyNodes(updated);
    return updated;
  }

  toggleEvacuationStrobes(zoneId, activate = true) {
    const zones = this.getEmergencyZones();
    const updated = zones.map(z => {
      if (z.id === zoneId || zoneId === 'all') {
        return {
          ...z,
          fireStrobesActive: activate,
          smokeExhaustFansRunning: activate,
          evacuationStatus: activate ? 'ACTIVE EVACUATION SEQUENCE DISPATCHED' : 'Standby / Normal Operations'
        };
      }
      return z;
    });
    this.saveEmergencyZones(updated);
    return updated;
  }

  broadcastPublicAddress(message, targetZoneId = 'all') {
    const broadcastRecord = {
      id: `PA-${Date.now()}`,
      message,
      targetZoneId,
      timestamp: new Date().toLocaleTimeString(),
      status: 'Transmitted over High-Output Ceiling Array',
      durationSeconds: 15,
      operator: 'Command Center Dispatcher 01'
    };
    return broadcastRecord;
  }

  calculateMallEnergyTotals() {
    const nodes = this.getEnergyNodes();
    const chillersLoad = nodes.filter(n => n.id.startsWith('chiller')).reduce((sum, c) => sum + (c.currentLoadKw || 0), 0);
    const solarGen = nodes.filter(n => n.id.startsWith('solar')).reduce((sum, s) => sum + (s.currentOutputKw || 0), 0);
    const netGridDemand = Math.max(0, chillersLoad + 1450 - solarGen);

    return {
      totalHvacDemandKw: Number(chillersLoad.toFixed(1)),
      totalSolarGenerationKw: Number(solarGen.toFixed(1)),
      netGridDemandKw: Number(netGridDemand.toFixed(1)),
      solarOffsetPct: Number(((solarGen / (chillersLoad + 1450)) * 100).toFixed(1)),
      carbonSavedKgToday: Number((solarGen * 0.42 * 8).toFixed(0)),
      dailyUtilityCostSaved: Number((solarGen * 0.14 * 8).toFixed(2))
    };
  }
}

export const mallIoTDataService = new MallIoTDataService();
export default mallIoTDataService;
