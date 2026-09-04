/**
 * SmartMall Automated License Plate Recognition (ALPR) & EV Station Service
 * Optical Recognition, Automatic Barrier Gate Actuators & EV Load Telemetry
 */

export const INITIAL_ALPR_LOGS = [
  {
    id: 'ALPR-9801',
    plateNumber: 'CA-8492-TX',
    gate: 'North Main Entrance Gate 1',
    direction: 'Entry',
    timestamp: new Date(Date.now() - 35 * 60000).toLocaleTimeString(),
    confidencePct: 99.4,
    vehicleMake: 'Tesla Model S Plaid (Black)',
    assignedBay: 'EV-04',
    accessType: 'Visitor / EV Reserved',
    barrierTriggerStatus: 'Auto-Raised',
    feeEstimated: 12.0
  },
  {
    id: 'ALPR-9802',
    plateNumber: 'NV-3921-KL',
    gate: 'South Entrance Gate 3',
    direction: 'Entry',
    timestamp: new Date(Date.now() - 55 * 60000).toLocaleTimeString(),
    confidencePct: 98.8,
    vehicleMake: 'Mercedes-Benz S580 (Silver)',
    assignedBay: 'VIP-02',
    accessType: 'VIP Mall Club Member',
    barrierTriggerStatus: 'Auto-Raised',
    feeEstimated: 0.0 // Complimentary for VIP
  },
  {
    id: 'ALPR-9803',
    plateNumber: 'OR-7182-ZM',
    gate: 'North Main Exit Gate 2',
    direction: 'Exit',
    timestamp: new Date(Date.now() - 12 * 60000).toLocaleTimeString(),
    confidencePct: 99.1,
    vehicleMake: 'BMW X5 xDrive (White)',
    assignedBay: 'A-14',
    accessType: 'Standard Shopper',
    barrierTriggerStatus: 'Payment Validated & Raised',
    feeEstimated: 9.0
  },
  {
    id: 'ALPR-9804',
    plateNumber: 'WA-5541-PQ',
    gate: 'North Main Entrance Gate 1',
    direction: 'Entry',
    timestamp: new Date(Date.now() - 8 * 60000).toLocaleTimeString(),
    confidencePct: 97.5,
    vehicleMake: 'Porsche Taycan 4S (Blue)',
    assignedBay: 'EV-02',
    accessType: 'Visitor / EV Fast Charging',
    barrierTriggerStatus: 'Auto-Raised',
    feeEstimated: 15.0
  }
];

export const INITIAL_EV_CHARGERS = [
  {
    chargerId: 'EV-STATION-01',
    bayId: 'EV-01',
    connectorType: 'CCS Combo / NACS',
    powerRatingKw: 150,
    currentOutputKw: 138.4,
    voltageV: 480,
    currentAmps: 288.3,
    activeVehiclePlate: 'CA-8492-TX',
    batterySocPct: 78,
    kwhDeliveredSession: 44.2,
    sessionDurationMins: 24,
    status: 'Fast Charging'
  },
  {
    chargerId: 'EV-STATION-02',
    bayId: 'EV-02',
    connectorType: 'CCS Combo / NACS',
    powerRatingKw: 150,
    currentOutputKw: 112.0,
    voltageV: 480,
    currentAmps: 233.3,
    activeVehiclePlate: 'WA-5541-PQ',
    batterySocPct: 54,
    kwhDeliveredSession: 18.5,
    sessionDurationMins: 11,
    status: 'Fast Charging'
  },
  {
    chargerId: 'EV-STATION-03',
    bayId: 'EV-03',
    connectorType: 'Level 2 J1772',
    powerRatingKw: 22,
    currentOutputKw: 0,
    voltageV: 240,
    currentAmps: 0,
    activeVehiclePlate: 'None',
    batterySocPct: 0,
    kwhDeliveredSession: 0,
    sessionDurationMins: 0,
    status: 'Available & Ready'
  },
  {
    chargerId: 'EV-STATION-04',
    bayId: 'EV-04',
    connectorType: 'CCS Combo / NACS',
    powerRatingKw: 150,
    currentOutputKw: 0,
    voltageV: 480,
    currentAmps: 0,
    activeVehiclePlate: 'Reserved',
    batterySocPct: 0,
    kwhDeliveredSession: 0,
    sessionDurationMins: 0,
    status: 'Reserved for VIP'
  }
];

class ALPRParkingService {
  constructor() {
    this.storageKeyLogs = 'smartmall_alpr_logs_db';
    this.storageKeyEv = 'smartmall_ev_chargers_db';
    this.init();
  }

  init() {
    if (!localStorage.getItem(this.storageKeyLogs)) {
      localStorage.setItem(this.storageKeyLogs, JSON.stringify(INITIAL_ALPR_LOGS));
    }
    if (!localStorage.getItem(this.storageKeyEv)) {
      localStorage.setItem(this.storageKeyEv, JSON.stringify(INITIAL_EV_CHARGERS));
    }
  }

  getALPRLogs() {
    try {
      const data = localStorage.getItem(this.storageKeyLogs);
      return data ? JSON.parse(data) : INITIAL_ALPR_LOGS;
    } catch (e) {
      console.error('Error loading ALPR logs', e);
      return INITIAL_ALPR_LOGS;
    }
  }

  saveALPRLogs(logs) {
    localStorage.setItem(this.storageKeyLogs, JSON.stringify(logs));
  }

  getEVChargers() {
    try {
      const data = localStorage.getItem(this.storageKeyEv);
      return data ? JSON.parse(data) : INITIAL_EV_CHARGERS;
    } catch (e) {
      console.error('Error loading EV chargers', e);
      return INITIAL_EV_CHARGERS;
    }
  }

  saveEVChargers(chargers) {
    localStorage.setItem(this.storageKeyEv, JSON.stringify(chargers));
  }

  simulateVehicleGateScan(plateNumber, gate = 'North Main Entrance Gate 1', direction = 'Entry') {
    const logs = this.getALPRLogs();
    const newLog = {
      id: `ALPR-${Math.floor(1000 + Math.random() * 9000)}`,
      plateNumber: plateNumber.toUpperCase(),
      gate,
      direction,
      timestamp: new Date().toLocaleTimeString(),
      confidencePct: Number((98.5 + Math.random() * 1.4).toFixed(1)),
      vehicleMake: 'Detected Passenger Car',
      assignedBay: `B-${Math.floor(1 + Math.random() * 30)}`,
      accessType: 'Visitor Parking',
      barrierTriggerStatus: 'Manual/Auto Override Raised',
      feeEstimated: direction === 'Exit' ? 8.0 : 0.0
    };

    const updated = [newLog, ...logs];
    this.saveALPRLogs(updated);
    return newLog;
  }

  toggleBarrierGateOverride(gateName, raise = true) {
    return {
      gate: gateName,
      status: raise ? 'BARRIER_RAISED' : 'BARRIER_LOWERED',
      actuatorPressureBar: 4.8,
      timestamp: new Date().toLocaleTimeString()
    };
  }
}

export const alprParkingService = new ALPRParkingService();
export default alprParkingService;
