/**
 * SmartMall Subterranean Logistics, Loading Docks & Freight Elevator Engine
 * Dock Bay Scheduling, Truck Ingress Passes, Pallet Fleet Telemetry & HazMat Manifests
 */

export const DOCK_BAYS = [
  { id: 'BAY-01', name: 'Loading Bay 01 - General Dry Goods & Retail', maxTruckLengthFt: 53, hydraulicLevelerStatus: 'Operational', status: 'Occupied' },
  { id: 'BAY-02', name: 'Loading Bay 02 - General Dry Goods & Retail', maxTruckLengthFt: 53, hydraulicLevelerStatus: 'Operational', status: 'Available' },
  { id: 'BAY-03', name: 'Loading Bay 03 - Cold Chain & Perishables (Reefer)', maxTruckLengthFt: 48, hydraulicLevelerStatus: 'Operational', status: 'Occupied' },
  { id: 'BAY-04', name: 'Loading Bay 04 - CineMax & Heavy Stage Rigging', maxTruckLengthFt: 53, hydraulicLevelerStatus: 'Operational', status: 'Reserved' },
  { id: 'BAY-05', name: 'Loading Bay 05 - Housekeeping & Waste Compactor', maxTruckLengthFt: 40, hydraulicLevelerStatus: 'Operational', status: 'Available' },
  { id: 'BAY-06', name: 'Loading Bay 06 - Armored Courier & Valet Logistics', maxTruckLengthFt: 30, hydraulicLevelerStatus: 'Operational', status: 'Available' }
];

export const INITIAL_DOCK_DELIVERIES = [
  {
    deliveryId: 'DEL-B2-9901',
    bayId: 'BAY-01',
    carrierName: 'FedEx Freight Direct',
    trailerNumber: 'TR-8812-FX',
    driverName: 'Thomas Miller',
    driverPhone: '+1 (555) 441-9922',
    tenantRecipient: 'Urban Fashion Co.',
    palletCount: 14,
    estimatedUnloadMinutes: 45,
    checkInTime: '13:30',
    scheduledDeparture: '14:45',
    hazmat: false,
    freightElevatorBooked: 'Freight Lift FL-01',
    status: 'Unloading at Bay'
  },
  {
    deliveryId: 'DEL-B2-9902',
    bayId: 'BAY-03',
    carrierName: 'Sysco Food Services Refrigerated',
    trailerNumber: 'SYS-4410-COLD',
    driverName: 'Hector Alvarez',
    driverPhone: '+1 (555) 778-1144',
    tenantRecipient: 'Food Court & Trattoria Restaurants',
    palletCount: 22,
    estimatedUnloadMinutes: 60,
    checkInTime: '14:00',
    scheduledDeparture: '15:15',
    hazmat: false,
    freightElevatorBooked: 'Freight Lift FL-02',
    status: 'Unloading at Bay'
  },
  {
    deliveryId: 'DEL-B2-9903',
    bayId: 'BAY-04',
    carrierName: 'IMAX Projection Spares Logistics',
    trailerNumber: 'IMX-7712',
    driverName: 'Sergei Volkov',
    driverPhone: '+1 (555) 302-8819',
    tenantRecipient: 'CineMax Multiplex Theater',
    palletCount: 4,
    estimatedUnloadMinutes: 30,
    checkInTime: 'Pending Ingress',
    scheduledDeparture: '16:00',
    hazmat: false,
    freightElevatorBooked: 'Freight Lift FL-01',
    status: 'En Route to Gate'
  }
];

export const FREIGHT_ELEVATORS = [
  {
    id: 'FL-01',
    name: 'Heavy Freight Elevator 01 (North Core)',
    capacityLbs: 10000,
    currentFloor: 'B2',
    speedFpm: 200,
    doorClearanceWidthInches: 96,
    status: 'In Service / Reserved for Urban Fashion',
    healthScore: 99
  },
  {
    id: 'FL-02',
    name: 'Perishables & Service Lift 02 (South Core)',
    capacityLbs: 8000,
    currentFloor: 'Level 3',
    speedFpm: 200,
    doorClearanceWidthInches: 84,
    status: 'In Service / Delivering to Food Court',
    healthScore: 97
  }
];

class MallLogisticsFreightService {
  constructor() {
    this.storageKeyBays = 'smartmall_dock_bays_db';
    this.storageKeyDeliveries = 'smartmall_dock_deliveries_db';
    this.storageKeyLifts = 'smartmall_freight_lifts_db';
    this.init();
  }

  init() {
    if (!localStorage.getItem(this.storageKeyBays)) {
      localStorage.setItem(this.storageKeyBays, JSON.stringify(DOCK_BAYS));
    }
    if (!localStorage.getItem(this.storageKeyDeliveries)) {
      localStorage.setItem(this.storageKeyDeliveries, JSON.stringify(INITIAL_DOCK_DELIVERIES));
    }
    if (!localStorage.getItem(this.storageKeyLifts)) {
      localStorage.setItem(this.storageKeyLifts, JSON.stringify(FREIGHT_ELEVATORS));
    }
  }

  getBays() {
    try {
      const data = localStorage.getItem(this.storageKeyBays);
      return data ? JSON.parse(data) : DOCK_BAYS;
    } catch (e) {
      console.error('Error loading bays', e);
      return DOCK_BAYS;
    }
  }

  saveBays(bays) {
    localStorage.setItem(this.storageKeyBays, JSON.stringify(bays));
  }

  getDeliveries() {
    try {
      const data = localStorage.getItem(this.storageKeyDeliveries);
      return data ? JSON.parse(data) : INITIAL_DOCK_DELIVERIES;
    } catch (e) {
      console.error('Error loading deliveries', e);
      return INITIAL_DOCK_DELIVERIES;
    }
  }

  saveDeliveries(deliveries) {
    localStorage.setItem(this.storageKeyDeliveries, JSON.stringify(deliveries));
  }

  getFreightLifts() {
    try {
      const data = localStorage.getItem(this.storageKeyLifts);
      return data ? JSON.parse(data) : FREIGHT_ELEVATORS;
    } catch (e) {
      console.error('Error loading lifts', e);
      return FREIGHT_ELEVATORS;
    }
  }

  createDeliveryGatePass({ carrierName, trailerNumber, driverName, driverPhone, tenantRecipient, palletCount, bayId = 'BAY-02' }) {
    const deliveries = this.getDeliveries();
    const newDelivery = {
      deliveryId: `DEL-B2-${Math.floor(1000 + Math.random() * 9000)}`,
      bayId,
      carrierName,
      trailerNumber,
      driverName,
      driverPhone: driverPhone || '+1 (555) 000-0000',
      tenantRecipient,
      palletCount: Number(palletCount),
      estimatedUnloadMinutes: 45,
      checkInTime: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      scheduledDeparture: 'Pending Completion',
      hazmat: false,
      freightElevatorBooked: 'Freight Lift FL-01',
      status: 'Unloading at Bay'
    };

    const updated = [newDelivery, ...deliveries];
    this.saveDeliveries(updated);
    return newDelivery;
  }

  completeUnload(deliveryId) {
    const deliveries = this.getDeliveries();
    const updated = deliveries.map((d) => {
      if (d.deliveryId === deliveryId) {
        return {
          ...d,
          status: 'Departed (Unload Complete)',
          scheduledDeparture: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
      }
      return d;
    });

    this.saveDeliveries(updated);
    return updated.find((d) => d.deliveryId === deliveryId);
  }
}

export const mallLogisticsFreightService = new MallLogisticsFreightService();
export default mallLogisticsFreightService;
