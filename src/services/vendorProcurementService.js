/**
 * SmartMall Vendor Procurement, Purchase Orders & Supplier Management Engine
 * PO Lifecycle, Competitive RFP Bidding, Vendor SLAs & Material Receipts
 */

export const PO_STATUSES = {
  DRAFT: 'Draft',
  PENDING_APPROVAL: 'Pending Approval',
  APPROVED: 'Approved & Issued',
  FULFILLED: 'Goods Received',
  INVOICED: 'Invoiced & Paid',
  CANCELLED: 'Cancelled'
};

export const INITIAL_PURCHASE_ORDERS = [
  {
    id: 'PO-2024-9101',
    vendorName: 'Schindler Elevator & Escalator Spares Ltd.',
    category: 'Engineering & Mechanical Parts',
    poDate: '2024-10-12',
    deliveryDueDate: '2024-10-25',
    items: [
      { name: 'Escalator Step Chain Guide Roller Bearing Kit', quantity: 24, unitPrice: 285.0 },
      { name: 'High-Torque Drive Motor Brake Lining Assembly', quantity: 4, unitPrice: 1250.0 }
    ],
    totalAmount: 11840.0,
    requestedBy: 'Robert Vance (Chief Engineer)',
    approvedBy: 'Mall Operations General Manager',
    status: PO_STATUSES.APPROVED,
    priority: 'High'
  },
  {
    id: 'PO-2024-9102',
    vendorName: 'Ecolab Commercial Sanitization Solutions',
    category: 'Housekeeping Consumables',
    poDate: '2024-10-14',
    deliveryDueDate: '2024-10-20',
    items: [
      { name: 'Hospital-Grade Floor Disinfectant Concentrate (55 Gal Drum)', quantity: 8, unitPrice: 620.0 },
      { name: 'Touchless Sensor Soap Refill Cartridges (Case of 12)', quantity: 40, unitPrice: 145.0 },
      { name: 'Microfiber Electrostatic Floor Mop Replacement Heads', quantity: 100, unitPrice: 18.5 }
    ],
    totalAmount: 12610.0,
    requestedBy: 'Maria Gomez (Executive Housekeeper)',
    approvedBy: 'Mall Operations General Manager',
    status: PO_STATUSES.FULFILLED,
    priority: 'Medium'
  },
  {
    id: 'PO-2024-9103',
    vendorName: 'Unilumin LED Architectural Digital Displays',
    category: 'Atrium AV & Digital Signage',
    poDate: '2024-10-16',
    deliveryDueDate: '2024-11-05',
    items: [
      { name: 'P2.5 Ultra-HD Curved LED Display Replacement Cabinets', quantity: 6, unitPrice: 3400.0 },
      { name: 'Novastar 4K Video Processor & Sending Card Unit', quantity: 2, unitPrice: 4800.0 }
    ],
    totalAmount: 30000.0,
    requestedBy: 'David Kim (Head of IT & Digital Experience)',
    approvedBy: 'Chief Executive Officer (CEO)',
    status: PO_STATUSES.PENDING_APPROVAL,
    priority: 'Urgent'
  },
  {
    id: 'PO-2024-9104',
    vendorName: 'G4S Tactical Security Uniforms & Body Armor',
    category: 'Security & Safety Gear',
    poDate: '2024-10-08',
    deliveryDueDate: '2024-10-18',
    items: [
      { name: 'Level IIIA Concealable Ballistic Vest with Carrier', quantity: 15, unitPrice: 580.0 },
      { name: 'Motorola Digital Encrypted Radio Headsets with PTT', quantity: 25, unitPrice: 220.0 }
    ],
    totalAmount: 14200.0,
    requestedBy: 'Captain Arthur Vance (Chief of Security)',
    approvedBy: 'Mall Operations General Manager',
    status: PO_STATUSES.INVOICED,
    priority: 'Medium'
  }
];

export const INITIAL_VENDORS = [
  {
    id: 'VND-01',
    name: 'Schindler Elevator & Escalator Spares Ltd.',
    serviceCategory: 'Vertical Transport & Engineering',
    contactPerson: 'Klaus Hoffman',
    email: 'commercial@schindler.com',
    phone: '+1 (555) 388-1000',
    ratingScore: 98,
    onTimeDeliveryPct: 99.2,
    activeContractsCount: 2,
    status: 'Preferred Partner'
  },
  {
    id: 'VND-02',
    name: 'Ecolab Commercial Sanitization Solutions',
    serviceCategory: 'Housekeeping & Chemical Hygiene',
    contactPerson: 'Patricia Miller',
    email: 'orders@ecolab.com',
    phone: '+1 (555) 742-9900',
    ratingScore: 96,
    onTimeDeliveryPct: 97.8,
    activeContractsCount: 1,
    status: 'Certified Supplier'
  },
  {
    id: 'VND-03',
    name: 'Unilumin LED Architectural Digital Displays',
    serviceCategory: 'Digital Media & AV Hardware',
    contactPerson: 'Li Wei',
    email: 'projects@unilumin.com',
    phone: '+1 (555) 912-4400',
    ratingScore: 92,
    onTimeDeliveryPct: 94.0,
    activeContractsCount: 1,
    status: 'Vetted Contractor'
  },
  {
    id: 'VND-04',
    name: 'G4S Tactical Security Uniforms & Body Armor',
    serviceCategory: 'Security Gear & Comm Systems',
    contactPerson: 'James Sterling',
    email: 'contracts@g4s.com',
    phone: '+1 (555) 601-8800',
    ratingScore: 97,
    onTimeDeliveryPct: 98.5,
    activeContractsCount: 3,
    status: 'Preferred Partner'
  }
];

class VendorProcurementService {
  constructor() {
    this.storageKeyPos = 'smartmall_procurement_pos_db';
    this.storageKeyVendors = 'smartmall_procurement_vendors_db';
    this.init();
  }

  init() {
    if (!localStorage.getItem(this.storageKeyPos)) {
      localStorage.setItem(this.storageKeyPos, JSON.stringify(INITIAL_PURCHASE_ORDERS));
    }
    if (!localStorage.getItem(this.storageKeyVendors)) {
      localStorage.setItem(this.storageKeyVendors, JSON.stringify(INITIAL_VENDORS));
    }
  }

  getPurchaseOrders() {
    try {
      const data = localStorage.getItem(this.storageKeyPos);
      return data ? JSON.parse(data) : INITIAL_PURCHASE_ORDERS;
    } catch (e) {
      console.error('Error fetching POs', e);
      return INITIAL_PURCHASE_ORDERS;
    }
  }

  savePurchaseOrders(pos) {
    localStorage.setItem(this.storageKeyPos, JSON.stringify(pos));
  }

  getVendors() {
    try {
      const data = localStorage.getItem(this.storageKeyVendors);
      return data ? JSON.parse(data) : INITIAL_VENDORS;
    } catch (e) {
      console.error('Error fetching vendors', e);
      return INITIAL_VENDORS;
    }
  }

  saveVendors(vendors) {
    localStorage.setItem(this.storageKeyVendors, JSON.stringify(vendors));
  }

  createPurchaseOrder({ vendorName, category, items, priority = 'Medium', requestedBy }) {
    const pos = this.getPurchaseOrders();
    const totalAmount = items.reduce((sum, item) => sum + item.quantity * item.unitPrice, 0);

    const newPO = {
      id: `PO-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`,
      vendorName,
      category,
      poDate: new Date().toISOString().split('T')[0],
      deliveryDueDate: new Date(Date.now() + 14 * 86400000).toISOString().split('T')[0],
      items,
      totalAmount,
      requestedBy: requestedBy || 'Facility Operations',
      approvedBy: totalAmount > 25000 ? 'Pending CEO Approval' : 'Mall Operations General Manager',
      status: totalAmount > 25000 ? PO_STATUSES.PENDING_APPROVAL : PO_STATUSES.APPROVED,
      priority
    };

    const updated = [newPO, ...pos];
    this.savePurchaseOrders(updated);
    return newPO;
  }

  updatePOStatus(poId, newStatus) {
    const pos = this.getPurchaseOrders();
    const updated = pos.map(p => {
      if (p.id === poId) {
        return { ...p, status: newStatus };
      }
      return p;
    });
    this.savePurchaseOrders(updated);
    return updated;
  }

  calculateProcurementTotals() {
    const pos = this.getPurchaseOrders();
    const totalCommitted = pos.reduce((sum, p) => sum + p.totalAmount, 0);
    const pendingApproval = pos.filter(p => p.status === PO_STATUSES.PENDING_APPROVAL).length;
    const fulfilled = pos.filter(p => p.status === PO_STATUSES.FULFILLED || p.status === PO_STATUSES.INVOICED).length;

    return {
      totalOrdersCount: pos.length,
      totalCommittedValue: Number(totalCommitted.toFixed(2)),
      pendingApprovalCount: pendingApproval,
      fulfilledCount: fulfilled,
      averageFulfillmentDays: 8.4
    };
  }
}

export const vendorProcurementService = new VendorProcurementService();
export default vendorProcurementService;
