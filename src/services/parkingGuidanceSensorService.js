/**
 * SmartMall Ultrasonic Parking Guidance System (PGS) & Over-Bay Sensor Service
 * Bay Occupancy Detection, LED Light Indicators & Lane Directional Signage Matrix
 */

export const INITIAL_PARKING_BAYS = [
  { bayCode: 'B1-A01', level: 'Basement 1', aisle: 'Aisle 1A', type: 'Standard', occupied: true, vehiclePlate: 'CA-9821-XP', dwellMinutes: 48, ledColor: 'Red' },
  { bayCode: 'B1-A02', level: 'Basement 1', aisle: 'Aisle 1A', type: 'Standard', occupied: false, vehiclePlate: null, dwellMinutes: 0, ledColor: 'Green' },
  { bayCode: 'B1-A03', level: 'Basement 1', aisle: 'Aisle 1A', type: 'EV Fast Charging', occupied: true, vehiclePlate: 'EV-4410-TS', dwellMinutes: 32, ledColor: 'Amber' },
  { bayCode: 'B1-A04', level: 'Basement 1', aisle: 'Aisle 1A', type: 'ADA Wheelchair', occupied: false, vehiclePlate: null, dwellMinutes: 0, ledColor: 'Blue' },

  { bayCode: 'B1-B01', level: 'Basement 1', aisle: 'Aisle 1B', type: 'Standard', occupied: false, vehiclePlate: null, dwellMinutes: 0, ledColor: 'Green' },
  { bayCode: 'B1-B02', level: 'Basement 1', aisle: 'Aisle 1B', type: 'Standard', occupied: true, vehiclePlate: 'NY-3321-GT', dwellMinutes: 85, ledColor: 'Red' },
  { bayCode: 'B1-B03', level: 'Basement 1', aisle: 'Aisle 1B', type: 'Standard', occupied: false, vehiclePlate: null, dwellMinutes: 0, ledColor: 'Green' },

  { bayCode: 'B2-A01', level: 'Basement 2', aisle: 'Aisle 2A', type: 'Standard', occupied: true, vehiclePlate: 'TX-5510-FX', dwellMinutes: 110, ledColor: 'Red' },
  { bayCode: 'B2-A02', level: 'Basement 2', aisle: 'Aisle 2A', type: 'Standard', occupied: false, vehiclePlate: null, dwellMinutes: 0, ledColor: 'Green' },
  { bayCode: 'B2-A03', level: 'Basement 2', aisle: 'Aisle 2A', type: 'EV Fast Charging', occupied: false, vehiclePlate: null, dwellMinutes: 0, ledColor: 'Purple' }
];

class ParkingGuidanceSensorService {
  constructor() {
    this.storageKey = 'smartmall_parking_pgs_sensors_db';
    this.init();
  }

  init() {
    if (!localStorage.getItem(this.storageKey)) {
      localStorage.setItem(this.storageKey, JSON.stringify(INITIAL_PARKING_BAYS));
    }
  }

  getBays() {
    try {
      const data = localStorage.getItem(this.storageKey);
      return data ? JSON.parse(data) : INITIAL_PARKING_BAYS;
    } catch (e) {
      console.error('Error fetching parking bays', e);
      return INITIAL_PARKING_BAYS;
    }
  }

  saveBays(bays) {
    localStorage.setItem(this.storageKey, JSON.stringify(bays));
  }

  toggleBayOccupancy(bayCode) {
    const bays = this.getBays();
    const updated = bays.map((b) => {
      if (b.bayCode === bayCode) {
        const nextOccupied = !b.occupied;
        let nextLed = 'Green';
        if (nextOccupied) {
          nextLed = 'Red';
        } else {
          if (b.type === 'ADA Wheelchair') nextLed = 'Blue';
          else if (b.type === 'EV Fast Charging') nextLed = 'Purple';
          else nextLed = 'Green';
        }

        return {
          ...b,
          occupied: nextOccupied,
          dwellMinutes: nextOccupied ? 1 : 0,
          vehiclePlate: nextOccupied ? `SIM-${Math.floor(1000 + Math.random() * 9000)}` : null,
          ledColor: nextLed
        };
      }
      return b;
    });

    this.saveBays(updated);
    return updated.find((b) => b.bayCode === bayCode);
  }

  getGuidanceStats() {
    const bays = this.getBays();
    const total = bays.length;
    const occupied = bays.filter((b) => b.occupied).length;
    const vacant = total - occupied;
    const occupancyRate = Number(((occupied / total) * 100).toFixed(1));

    return {
      totalCapacity: 850,
      monitoredStalls: total,
      occupiedStalls: occupied,
      vacantStalls: vacant,
      occupancyRatePct: occupancyRate,
      evChargersAvailable: bays.filter((b) => b.type.includes('EV') && !b.occupied).length
    };
  }
}

export const parkingGuidanceSensorService = new ParkingGuidanceSensorService();
export default parkingGuidanceSensorService;
