/**
 * SmartMall White-Glove Valet Key Pegboard & Vehicle Custody Engine
 * Ticket Lifecycle, Electronic Key Cabinet, 8-Point Damage Inspection & Runner Dispatch
 */

export const VALET_STATUSES = {
  RECEIVED: 'Vehicle Checked In',
  PARKED: 'Key Staged in Safe',
  RETRIEVAL_REQUESTED: 'Retrieval Requested (Runner En Route)',
  AT_CURBSIDE: 'Ready at Curbside Portal',
  COMPLETED: 'Vehicle Returned & Handed Over'
};

export const INITIAL_VALET_TICKETS = [
  {
    ticketNumber: 'VLT-8841',
    customerName: 'Victoria Harrison',
    phone: '+1 (555) 234-9988',
    vehicleModel: 'Porsche Taycan GTS (Carmine Red)',
    licensePlate: 'CA-9941-GTS',
    keyPegNumber: 'PEG-B1-04',
    bayAssigned: 'Basement 1 Valet Bay 12',
    checkInTime: '13:40',
    estimatedRetrievalTime: '16:30',
    assignedRunner: 'Runner Leo Vance',
    inspectionNotes: 'Front lower bumper minor clearcoat scuff pre-existing',
    inspectionChecklist: { frontBumper: 'scuffed', leftFender: 'clean', rightFender: 'clean', rearBumper: 'clean' },
    status: VALET_STATUSES.PARKED,
    fee: 25.0
  },
  {
    ticketNumber: 'VLT-8842',
    customerName: 'Marcus Vance',
    phone: '+1 (555) 891-2244',
    vehicleModel: 'Mercedes-Maybach S680 (Two-Tone Obsidian/Silver)',
    licensePlate: 'NV-4481-MB',
    keyPegNumber: 'PEG-B1-05',
    bayAssigned: 'Basement 1 VIP Valet Bay 01',
    checkInTime: '14:10',
    estimatedRetrievalTime: '17:00',
    assignedRunner: 'Senior Valet Michael Croft',
    inspectionNotes: 'Pristine condition. Verified with customer walk-around.',
    inspectionChecklist: { frontBumper: 'clean', leftFender: 'clean', rightFender: 'clean', rearBumper: 'clean' },
    status: VALET_STATUSES.PARKED,
    fee: 35.0
  },
  {
    ticketNumber: 'VLT-8843',
    customerName: 'Claire Dupont',
    phone: '+1 (555) 601-3312',
    vehicleModel: 'BMW M8 Gran Coupe (Frozen Black)',
    licensePlate: 'OR-1192-M8',
    keyPegNumber: 'PEG-B1-06',
    bayAssigned: 'Basement 1 Valet Bay 18',
    checkInTime: '14:25',
    estimatedRetrievalTime: '15:15',
    assignedRunner: 'Runner Julian Scott',
    inspectionNotes: 'Right rear alloy wheel minor curb mark.',
    inspectionChecklist: { frontBumper: 'clean', leftFender: 'clean', rightFender: 'clean', rearBumper: 'clean' },
    status: VALET_STATUSES.RETRIEVAL_REQUESTED,
    fee: 25.0
  }
];

class ValetParkingService {
  constructor() {
    this.storageKey = 'smartmall_valet_tickets_db';
    this.init();
  }

  init() {
    if (!localStorage.getItem(this.storageKey)) {
      localStorage.setItem(this.storageKey, JSON.stringify(INITIAL_VALET_TICKETS));
    }
  }

  getValetTickets() {
    try {
      const data = localStorage.getItem(this.storageKey);
      return data ? JSON.parse(data) : INITIAL_VALET_TICKETS;
    } catch (e) {
      console.error('Error fetching valet tickets', e);
      return INITIAL_VALET_TICKETS;
    }
  }

  saveValetTickets(tickets) {
    localStorage.setItem(this.storageKey, JSON.stringify(tickets));
  }

  intakeVehicle({ customerName, phone, vehicleModel, licensePlate, inspectionNotes = '' }) {
    const tickets = this.getValetTickets();
    const newNumber = `VLT-${Math.floor(8000 + Math.random() * 1999)}`;
    const newPeg = `PEG-B1-${Math.floor(10 + Math.random() * 89)}`;
    const newBay = `Basement 1 Valet Bay ${Math.floor(10 + Math.random() * 40)}`;

    const newTicket = {
      ticketNumber: newNumber,
      customerName,
      phone: phone || '+1 (555) 000-0000',
      vehicleModel,
      licensePlate: licensePlate.toUpperCase(),
      keyPegNumber: newPeg,
      bayAssigned: newBay,
      checkInTime: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      estimatedRetrievalTime: 'On Demand',
      assignedRunner: 'Runner Auto-Assigned',
      inspectionNotes: inspectionNotes || 'Intake walk-around complete. Zero major structural defects.',
      inspectionChecklist: { frontBumper: 'clean', leftFender: 'clean', rightFender: 'clean', rearBumper: 'clean' },
      status: VALET_STATUSES.PARKED,
      fee: 25.0
    };

    const updated = [newTicket, ...tickets];
    this.saveValetTickets(updated);
    return newTicket;
  }

  requestRetrieval(ticketNumber) {
    const tickets = this.getValetTickets();
    const updated = tickets.map((t) => {
      if (t.ticketNumber === ticketNumber) {
        return {
          ...t,
          status: VALET_STATUSES.RETRIEVAL_REQUESTED,
          estimatedRetrievalTime: '4 Minutes (Runner Dispatched)'
        };
      }
      return t;
    });

    this.saveValetTickets(updated);
    return updated.find((t) => t.ticketNumber === ticketNumber);
  }

  markAtCurbside(ticketNumber) {
    const tickets = this.getValetTickets();
    const updated = tickets.map((t) => {
      if (t.ticketNumber === ticketNumber) {
        return {
          ...t,
          status: VALET_STATUSES.AT_CURBSIDE
        };
      }
      return t;
    });

    this.saveValetTickets(updated);
    return updated.find((t) => t.ticketNumber === ticketNumber);
  }

  completeHandover(ticketNumber) {
    const tickets = this.getValetTickets();
    const updated = tickets.map((t) => {
      if (t.ticketNumber === ticketNumber) {
        return {
          ...t,
          status: VALET_STATUSES.COMPLETED
        };
      }
      return t;
    });

    this.saveValetTickets(updated);
    return updated.find((t) => t.ticketNumber === ticketNumber);
  }
}

export const valetParkingService = new ValetParkingService();
export default valetParkingService;
