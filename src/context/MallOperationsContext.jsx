import React, { createContext, useContext, useState, useEffect } from 'react';

const MallOperationsContext = createContext();

export function MallOperationsProvider({ children }) {
  // 1. Transactions State
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem('smartmall_transactions_db');
    if (saved) return JSON.parse(saved);

    const now = new Date();
    return [
      {
        id: 'TXN-9841',
        transactionNumber: 'TXN-9841',
        customer: 'Sophia Chen',
        customerEmail: 'sophia.c@example.com',
        products: ['Silk Evening Gown', 'Leather Belt'],
        quantity: 2,
        totalAmount: 25000,
        paymentMethod: 'Cash',
        transactionDate: new Date(now - 45 * 60000).toISOString(),
        counterNumber: 'Counter 01',
        employee: 'David Reynolds',
        employeeId: 'usr-staff-cashier',
        store: 'Urban Fashion',
        paymentStatus: 'Completed'
      },
      {
        id: 'TXN-9842',
        transactionNumber: 'TXN-9842',
        customer: 'David Reynolds',
        customerEmail: 'david.r@example.com',
        products: ['Wireless ANC Headphones', 'Smart Fitness Band'],
        quantity: 2,
        totalAmount: 42500,
        paymentMethod: 'UPI',
        transactionDate: new Date(now - 110 * 60000).toISOString(),
        counterNumber: 'Counter 01',
        employee: 'David Reynolds',
        employeeId: 'usr-staff-cashier',
        store: 'Apex Electronics',
        paymentStatus: 'Completed'
      },
      {
        id: 'TXN-9843',
        transactionNumber: 'TXN-9843',
        customer: 'Elena Rostova',
        customerEmail: 'elena.rostova@example.com',
        products: ['Designer Handbag', 'Cashmere Scarf'],
        quantity: 2,
        totalAmount: 31000,
        paymentMethod: 'Credit Card',
        transactionDate: new Date(now - 190 * 60000).toISOString(),
        counterNumber: 'Counter 04',
        employee: 'John Miller',
        employeeId: 'usr-staff-store',
        store: 'Urban Fashion',
        paymentStatus: 'Completed'
      },
      {
        id: 'TXN-9844',
        transactionNumber: 'TXN-9844',
        customer: 'Liam Watson',
        customerEmail: 'liam.w@example.com',
        products: ['Organic Coffee Beans (1kg)', 'Artisan Dark Chocolates'],
        quantity: 3,
        totalAmount: 8500,
        paymentMethod: 'Wallet',
        transactionDate: new Date(now - 280 * 60000).toISOString(),
        counterNumber: 'Counter 04',
        employee: 'John Miller',
        employeeId: 'usr-staff-store',
        store: 'FreshMart Organic',
        paymentStatus: 'Completed'
      }
    ];
  });

  // 2. Department Notifications State (targeted by role)
  const [departmentNotifications, setDepartmentNotifications] = useState(() => {
    const saved = localStorage.getItem('smartmall_dept_notifications_db');
    if (saved) return JSON.parse(saved);

    const now = new Date();
    return [
      {
        id: 'NOTIF-001',
        targetRole: 'parking_staff',
        title: 'New Parking Reservation',
        message: 'Bay A-12 reserved for Tesla Model 3 (CA-88-MALL)',
        module: 'Parking',
        customerName: 'Alice Jenkins',
        referenceId: 'A-12',
        date: now.toISOString().slice(0, 10),
        time: '5 mins ago',
        timestamp: new Date(now - 5 * 60000).toISOString(),
        priority: 'Medium',
        isRead: false,
        link: '/staff/parking',
        type: 'booking'
      },
      {
        id: 'NOTIF-002',
        targetRole: 'store_sales',
        title: 'Customer Order Received',
        message: 'Order #ORD-9842 has been placed for Urban Fashion',
        module: 'Store Sales',
        customerName: 'Sophia Chen',
        referenceId: 'ORD-9842',
        date: now.toISOString().slice(0, 10),
        time: '12 mins ago',
        timestamp: new Date(now - 12 * 60000).toISOString(),
        priority: 'High',
        isRead: false,
        link: '/staff/store',
        type: 'order'
      },
      {
        id: 'NOTIF-003',
        targetRole: 'cashier',
        title: 'POS Settlement Notification',
        message: 'Counter 01 cash register float approved by Manager',
        module: 'Cashier & Till',
        customerName: 'Store System',
        referenceId: 'POS-FLOAT-01',
        date: now.toISOString().slice(0, 10),
        time: '25 mins ago',
        timestamp: new Date(now - 25 * 60000).toISOString(),
        priority: 'Low',
        isRead: false,
        link: '/staff/cashier',
        type: 'payment'
      },
      {
        id: 'NOTIF-004',
        targetRole: 'foodcourt_staff',
        title: 'Table 12 New Food Order',
        message: '2x Gourmet Burgers & Truffle Fries ordered at Atrium Kitchen',
        module: 'Food Court',
        customerName: 'Marcus Vance',
        referenceId: 'FOOD-101',
        date: now.toISOString().slice(0, 10),
        time: '8 mins ago',
        timestamp: new Date(now - 8 * 60000).toISOString(),
        priority: 'High',
        isRead: false,
        link: '/staff/foodcourt',
        type: 'order'
      },
      {
        id: 'NOTIF-005',
        targetRole: 'cinema_staff',
        title: 'IMAX Seat Booking',
        message: 'Seats E12, E13 booked for Oppenheimer 7:30 PM show',
        module: 'Cinema & IMAX',
        customerName: 'David Reynolds',
        referenceId: 'MOV-301',
        date: now.toISOString().slice(0, 10),
        time: '15 mins ago',
        timestamp: new Date(now - 15 * 60000).toISOString(),
        priority: 'Medium',
        isRead: false,
        link: '/staff/cinema',
        type: 'booking'
      },
      {
        id: 'NOTIF-006',
        targetRole: 'event_staff',
        title: 'New Event Registration',
        message: 'Alice Jenkins registered for Autumn Runway Gala',
        module: 'Event Galas',
        customerName: 'Alice Jenkins',
        referenceId: 'EVT-801',
        date: now.toISOString().slice(0, 10),
        time: '30 mins ago',
        timestamp: new Date(now - 30 * 60000).toISOString(),
        priority: 'Low',
        isRead: false,
        link: '/staff/event',
        type: 'registration'
      },
      {
        id: 'NOTIF-007',
        targetRole: 'inventory_staff',
        title: 'Low Stock Alert',
        message: 'Silk Evening Gown stock level is critically low (3 remaining)',
        module: 'Inventory',
        customerName: 'Warehouse System',
        referenceId: 'UF-DRS-01',
        date: now.toISOString().slice(0, 10),
        time: '45 mins ago',
        timestamp: new Date(now - 45 * 60000).toISOString(),
        priority: 'High',
        isRead: false,
        link: '/staff/inventory',
        type: 'service'
      },
      {
        id: 'NOTIF-008',
        targetRole: 'housekeeping_staff',
        title: 'Zone Sanitization Required',
        message: 'Level 2 Restroom Area scheduled for hourly hygiene check',
        module: 'Housekeeping',
        customerName: 'Facility Sensor',
        referenceId: 'HSK-102',
        date: now.toISOString().slice(0, 10),
        time: '10 mins ago',
        timestamp: new Date(now - 10 * 60000).toISOString(),
        priority: 'Medium',
        isRead: false,
        link: '/staff/housekeeping',
        type: 'service'
      },
      {
        id: 'NOTIF-009',
        targetRole: 'maintenance_staff',
        title: 'HVAC Sensor Alert',
        message: 'North Wing Escalator 2 routine maintenance due today',
        module: 'Engineering',
        customerName: 'Building Management',
        referenceId: 'MNT-401',
        date: now.toISOString().slice(0, 10),
        time: '1 hour ago',
        timestamp: new Date(now - 60 * 60000).toISOString(),
        priority: 'High',
        isRead: false,
        link: '/staff/maintenance',
        type: 'service'
      },
      {
        id: 'NOTIF-010',
        targetRole: 'security_staff',
        title: 'Visitor Gate Telemetry',
        message: 'North Entrance pedestrian footfall peak reached: 3,200/hr',
        module: 'Security Desk',
        customerName: 'Turnstile Counter',
        referenceId: 'GATE-01',
        date: now.toISOString().slice(0, 10),
        time: '20 mins ago',
        timestamp: new Date(now - 20 * 60000).toISOString(),
        priority: 'Medium',
        isRead: false,
        link: '/staff/security',
        type: 'service'
      },
      {
        id: 'NOTIF-011',
        targetRole: 'support_staff',
        title: 'Customer Inquiry Ticket',
        message: 'Inquiry #TCK-104: Valet ticket validation request logged',
        module: 'Customer Support',
        customerName: 'Elena Rostova',
        referenceId: 'TCK-104',
        date: now.toISOString().slice(0, 10),
        time: '18 mins ago',
        timestamp: new Date(now - 18 * 60000).toISOString(),
        priority: 'Medium',
        isRead: false,
        link: '/staff/support',
        type: 'complaint'
      },
      {
        id: 'NOTIF-012',
        targetRole: 'manager',
        title: 'Operations Summary',
        message: 'All 11 staff departments are clocked-in and active on shift',
        module: 'Operations Oversight',
        customerName: 'Directorate Desk',
        referenceId: 'OPS-SYNC-01',
        date: now.toISOString().slice(0, 10),
        time: '2 hours ago',
        timestamp: new Date(now - 120 * 60000).toISOString(),
        priority: 'Low',
        isRead: false,
        link: '/manager',
        type: 'service'
      }
    ];
  });

  // 3. Store Sales Orders State
  const [storeOrders, setStoreOrders] = useState(() => {
    const saved = localStorage.getItem('smartmall_store_orders_db');
    if (saved) return JSON.parse(saved);

    return [
      {
        id: 'ORD-STORE-801',
        customer: 'Sophia Chen',
        customerEmail: 'sophia.c@example.com',
        store: 'Urban Fashion',
        items: [
          { name: 'Silk Evening Gown', sku: 'UF-DRS-01', price: 18500, quantity: 1 },
          { name: 'Leather Belt', sku: 'UF-ACC-04', price: 6500, quantity: 1 }
        ],
        total: 25000,
        status: 'Processing',
        date: 'Today, 10:15 AM'
      },
      {
        id: 'ORD-STORE-802',
        customer: 'Michael Chang',
        customerEmail: 'michael.c@example.com',
        store: 'Urban Fashion',
        items: [
          { name: 'Classic Blazer', sku: 'UF-BLZ-02', price: 22000, quantity: 1 }
        ],
        total: 22000,
        status: 'Completed',
        date: 'Today, 09:30 AM'
      },
      {
        id: 'ORD-STORE-803',
        customer: 'Elena Rostova',
        customerEmail: 'elena.rostova@example.com',
        store: 'Urban Fashion',
        items: [
          { name: 'Designer Handbag', sku: 'UF-BAG-09', price: 31000, quantity: 1 }
        ],
        total: 31000,
        status: 'Pending',
        date: 'Just now'
      }
    ];
  });

  // 4. Cashier Refunds & Counter Closings State
  const [cashierRefunds, setCashierRefunds] = useState(() => {
    const saved = localStorage.getItem('smartmall_refunds_db');
    if (saved) return JSON.parse(saved);

    return [
      {
        id: 'REF-201',
        txnId: 'TXN-9820',
        customer: 'Arthur Pendelton',
        amount: 3500,
        paymentMethod: 'Cash',
        reason: 'Customer size exchange refund difference',
        status: 'Processed',
        date: 'Today, 11:20 AM'
      }
    ];
  });

  // 5. Parking Slots State
  const [parkingSlots, setParkingSlots] = useState(() => {
    const saved = localStorage.getItem('smartmall_parking_slots_db');
    if (saved) return JSON.parse(saved);

    return [
      { id: 'SLOT-A01', slotNumber: 'A-01', floor: 'Level -1', zone: 'Zone A (VIP)', vehicleNumber: 'CA-88-MALL', vehicleType: 'Car', customer: 'Alice Jenkins', status: 'Occupied', entryTime: '09:30 AM', fee: 15 },
      { id: 'SLOT-A02', slotNumber: 'A-02', floor: 'Level -1', zone: 'Zone A (VIP)', vehicleNumber: 'NY-42-EXEC', vehicleType: 'SUV', customer: 'Robert Sterling', status: 'Occupied', entryTime: '10:00 AM', fee: 20 },
      { id: 'SLOT-A03', slotNumber: 'A-03', floor: 'Level -1', zone: 'Zone A (VIP)', vehicleNumber: '', vehicleType: 'EV', customer: '', status: 'Available', entryTime: '', fee: 15 },
      { id: 'SLOT-B01', slotNumber: 'B-01', floor: 'Level -2', zone: 'Zone B (North)', vehicleNumber: 'TX-99-BEEF', vehicleType: 'Car', customer: 'Marcus Vance', status: 'Occupied', entryTime: '11:15 AM', fee: 10 },
      { id: 'SLOT-B02', slotNumber: 'B-02', floor: 'Level -2', zone: 'Zone B (North)', vehicleNumber: '', vehicleType: 'Car', customer: '', status: 'Available', entryTime: '', fee: 10 },
      { id: 'SLOT-B03', slotNumber: 'B-03', floor: 'Level -2', zone: 'Zone B (North)', vehicleNumber: '', vehicleType: 'Bike', customer: '', status: 'Available', entryTime: '', fee: 5 },
      { id: 'SLOT-C01', slotNumber: 'C-01', floor: 'Level -3', zone: 'Zone C (EV Hub)', vehicleNumber: 'WA-77-ELEC', vehicleType: 'EV', customer: 'David Reynolds', status: 'Occupied', entryTime: '10:45 AM', fee: 25 },
      { id: 'SLOT-C02', slotNumber: 'C-02', floor: 'Level -3', zone: 'Zone C (EV Hub)', vehicleNumber: '', vehicleType: 'EV', customer: '', status: 'Available', entryTime: '', fee: 25 }
    ];
  });

  // 5b. Customer Parking Reservations
  const [parkingReservations, setParkingReservations] = useState(() => {
    const saved = localStorage.getItem('smartmall_parking_reservations_db');
    if (saved) return JSON.parse(saved);

    return [
      {
        id: 'RES-PRK-101',
        slotNumber: 'A-12',
        floor: 'Level -1',
        zone: 'Zone A (VIP & Valet)',
        vehicleType: 'Car',
        vehicleNumber: 'CA-88-MALL',
        customer: 'Alice Jenkins',
        entryTime: '10:00 AM',
        exitTime: '01:00 PM',
        duration: '3 Hours',
        fee: 15,
        status: 'Active'
      }
    ];
  });

  // 6. Food Court Kitchen Orders State
  const [foodOrders, setFoodOrders] = useState(() => {
    const saved = localStorage.getItem('smartmall_food_orders_db');
    if (saved) return JSON.parse(saved);

    return [
      {
        id: 'FOOD-101',
        orderId: 'FOOD-101',
        customer: 'Alice Jenkins',
        restaurant: 'Bella Italia',
        items: [
          { name: 'Wood-fired Truffle Pizza', qty: 1, price: 18 },
          { name: 'San Pellegrino Sparkling', qty: 2, price: 4 }
        ],
        tableNumber: 'Table 12 (Atrium View)',
        orderType: 'Dine-In',
        total: 26,
        status: 'Preparing',
        orderTime: '12:15 PM'
      },
      {
        id: 'FOOD-102',
        orderId: 'FOOD-102',
        customer: 'Michael Chang',
        restaurant: 'Sakura Sushi Lounge',
        items: [
          { name: 'Dragon Roll Platter', qty: 1, price: 28 },
          { name: 'Miso Soup', qty: 2, price: 5 }
        ],
        tableNumber: 'Table 04 (Express Counter)',
        orderType: 'Takeaway',
        total: 38,
        status: 'Pending',
        orderTime: '12:30 PM'
      }
    ];
  });

  // 7. Cinema Box Office State
  const [cinemaBookings, setCinemaBookings] = useState(() => {
    const saved = localStorage.getItem('smartmall_cinema_bookings_db');
    if (saved) return JSON.parse(saved);

    return [
      {
        id: 'MOV-301',
        movieTitle: 'Dune: Part Two (IMAX 70mm)',
        screen: 'Screen 1 — IMAX Laser',
        date: 'Today',
        time: '07:30 PM',
        seats: ['E12', 'E13'],
        customer: 'David Reynolds',
        ticketPrice: 22,
        amount: 44,
        status: 'Confirmed'
      },
      {
        id: 'MOV-302',
        movieTitle: 'Interstellar (10th Anniversary Re-Release)',
        screen: 'Screen 2 — Dolby Cinema',
        date: 'Tomorrow',
        time: '04:15 PM',
        seats: ['F08', 'F09', 'F10'],
        customer: 'Elena Rostova',
        ticketPrice: 20,
        amount: 60,
        status: 'Confirmed'
      }
    ];
  });

  // 8. Event Management RSVPs State
  const [registeredEvents, setRegisteredEvents] = useState(() => {
    const saved = localStorage.getItem('smartmall_registered_events_db');
    if (saved) return JSON.parse(saved);

    return ['evt-01', 'evt-02'];
  });

  // 9. Housekeeping Cleaning Tasks State
  const [housekeepingTasks, setHousekeepingTasks] = useState(() => {
    const saved = localStorage.getItem('smartmall_housekeeping_tasks_db');
    if (saved) return JSON.parse(saved);

    return [
      { id: 'HSK-101', area: 'Level 1 Atrium East', task: 'Floor sweeping & buffer polish sweep', priority: 'Medium', assignedStaff: 'Maria Santos', startTime: '10:00 AM', completionTime: '10:45 AM', status: 'Completed' },
      { id: 'HSK-102', area: 'Level 2 Restroom Area', task: 'Sanitization and soap/towel dispenser refill', priority: 'High', assignedStaff: 'Maria Santos', startTime: '11:00 AM', completionTime: null, status: 'In Progress' },
      { id: 'HSK-103', area: 'Level 3 Food Court Bins', task: 'Waste disposal and recycling sorter clearance', priority: 'Medium', assignedStaff: 'Maria Santos', startTime: null, completionTime: null, status: 'Pending' }
    ];
  });

  // 10. Maintenance Work Orders State
  const [maintenanceIssues, setMaintenanceIssues] = useState(() => {
    const saved = localStorage.getItem('smartmall_maintenance_issues_db');
    if (saved) return JSON.parse(saved);

    return [
      { id: 'MNT-401', location: 'North Wing Escalator 2', issueType: 'Escalator', description: 'Handrail belt tracking vibration sensor tripped', priority: 'High', assignedStaff: 'Viktor Schmidt', status: 'In Progress', resolution: 'Replacing lower tension drive wheel' },
      { id: 'MNT-402', location: 'Central Atrium Chiller #3', issueType: 'HVAC', description: 'Refrigerant pressure variance on loop B', priority: 'Medium', assignedStaff: 'Viktor Schmidt', status: 'Pending', resolution: '' },
      { id: 'MNT-403', location: 'Elevator 4 Glass Shaft', issueType: 'Elevator', description: 'Door optical safety curtain sensitivity realignment', priority: 'Low', assignedStaff: 'Viktor Schmidt', status: 'Resolved', resolution: 'Recalibrated infrared beam array' }
    ];
  });

  // 11. Security Incidents & Lost Property State
  const [securityIncidents, setSecurityIncidents] = useState(() => {
    const saved = localStorage.getItem('smartmall_security_incidents_db');
    if (saved) return JSON.parse(saved);

    return [
      { id: 'SEC-501', location: 'Level 1 West Corridor', date: '2024-09-02', time: '11:30 AM', incidentType: 'Suspicious Unattended Bag', priority: 'High', description: 'Leather knapsack reported near bank ATM kiosk. Guard inspected and safely routed to Lost & Found.', status: 'Resolved' },
      { id: 'SEC-502', location: 'Underground Level -1 Gate', date: '2024-09-02', time: '01:15 PM', incidentType: 'Parking Barrier Override', priority: 'Medium', description: 'Tailgating vehicle detected by ultrasonic camera sensor. Ticket issued at booth.', status: 'Active' }
    ];
  });

  const [lostAndFoundItems, setLostAndFoundItems] = useState(() => {
    const saved = localStorage.getItem('smartmall_lost_found_db');
    if (saved) return JSON.parse(saved);

    return [
      { id: 'LF-701', item: 'Car Key Fob (Porsche)', location: 'Level 3 Food Court Table 08', date: '2024-09-02', status: 'Logged with Security Desk', claimant: '' },
      { id: 'LF-702', item: 'Prescription Ray-Ban Sunglasses', location: 'Cinema Restroom Vestibule', date: '2024-09-01', status: 'Claimed by Owner', claimant: 'James Wilson' }
    ];
  });

  // 12. Customer Support & Concierge Tickets
  const [supportTickets, setSupportTickets] = useState(() => {
    const saved = localStorage.getItem('smartmall_support_tickets_db');
    if (saved) return JSON.parse(saved);

    return [
      { id: 'TCK-101', customer: 'Alice Jenkins', requestType: 'Valet Parking Validation', description: 'Need receipt barcode scanned for complimentary 3-hour VIP tier waiver', priority: 'Low', assignedStaff: 'Elena Vasquez', status: 'Resolved', resolution: 'Applied loyalty discount code #VIP-PARK' },
      { id: 'TCK-102', customer: 'David Reynolds', requestType: 'SmartLocker PIN Retrieval', description: 'Did not receive SMS OTP for Atrium West Locker Bay #4', priority: 'High', assignedStaff: 'Elena Vasquez', status: 'In Progress', resolution: 'Resending encrypted passcode to mobile' },
      { id: 'TCK-103', customer: 'Mrs. Cynthia Cole', requestType: 'Wheelchair Assistance', description: 'Requesting companion motorized wheelchair escort at North Entrance Gate 1', priority: 'High', assignedStaff: 'Elena Vasquez', status: 'Open', resolution: '' }
    ];
  });

  // Save changes to localStorage
  useEffect(() => {
    localStorage.setItem('smartmall_transactions_db', JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem('smartmall_dept_notifications_db', JSON.stringify(departmentNotifications));
  }, [departmentNotifications]);

  useEffect(() => {
    localStorage.setItem('smartmall_store_orders_db', JSON.stringify(storeOrders));
  }, [storeOrders]);

  useEffect(() => {
    localStorage.setItem('smartmall_refunds_db', JSON.stringify(cashierRefunds));
  }, [cashierRefunds]);

  useEffect(() => {
    localStorage.setItem('smartmall_parking_slots_db', JSON.stringify(parkingSlots));
  }, [parkingSlots]);

  useEffect(() => {
    localStorage.setItem('smartmall_parking_reservations_db', JSON.stringify(parkingReservations));
  }, [parkingReservations]);

  useEffect(() => {
    localStorage.setItem('smartmall_food_orders_db', JSON.stringify(foodOrders));
  }, [foodOrders]);

  useEffect(() => {
    localStorage.setItem('smartmall_cinema_bookings_db', JSON.stringify(cinemaBookings));
  }, [cinemaBookings]);

  useEffect(() => {
    localStorage.setItem('smartmall_registered_events_db', JSON.stringify(registeredEvents));
  }, [registeredEvents]);

  useEffect(() => {
    localStorage.setItem('smartmall_housekeeping_tasks_db', JSON.stringify(housekeepingTasks));
  }, [housekeepingTasks]);

  useEffect(() => {
    localStorage.setItem('smartmall_maintenance_issues_db', JSON.stringify(maintenanceIssues));
  }, [maintenanceIssues]);

  useEffect(() => {
    localStorage.setItem('smartmall_security_incidents_db', JSON.stringify(securityIncidents));
  }, [securityIncidents]);

  useEffect(() => {
    localStorage.setItem('smartmall_lost_found_db', JSON.stringify(lostAndFoundItems));
  }, [lostAndFoundItems]);

  useEffect(() => {
    localStorage.setItem('smartmall_support_tickets_db', JSON.stringify(supportTickets));
  }, [supportTickets]);

  // -------------------------------------------------------------
  // CENTRAL REAL-TIME NOTIFICATION DISPATCHER & MANAGEMENT SYSTEM
  // -------------------------------------------------------------

  /**
   * Dispatches a notification to the specified department role or customer.
   * Supports both object syntax and legacy positional parameters.
   */
  const sendDepartmentNotification = (param1, param2, param3, param4) => {
    let notifObj = {};
    if (typeof param1 === 'object' && param1 !== null) {
      notifObj = param1;
    } else {
      notifObj = {
        targetRole: param1,
        title: param2,
        message: param3,
        priority: param4 || 'Medium'
      };
    }

    const now = new Date();
    const newNotif = {
      id: notifObj.id || `NOTIF-${Date.now()}-${Math.floor(100 + Math.random() * 900)}`,
      targetRole: notifObj.targetRole || 'all',
      title: notifObj.title || 'Operational Notification',
      message: notifObj.message || '',
      module: notifObj.module || 'Operations',
      customerName: notifObj.customerName || 'Customer',
      referenceId: notifObj.referenceId || `REF-${Math.floor(1000 + Math.random() * 9000)}`,
      date: now.toISOString().slice(0, 10),
      time: now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      timestamp: now.toISOString(),
      priority: notifObj.priority || 'Medium',
      isRead: false,
      link: notifObj.link || '',
      type: notifObj.type || 'action'
    };

    setDepartmentNotifications(prev => [newNotif, ...prev]);

    // Manager Monitoring Bridge:
    // Important events, high priorities, cancellations, refunds, escalations, low inventory automatically copy to Manager
    const isManagerTargeted =
      newNotif.priority === 'High' ||
      newNotif.priority === 'Urgent' ||
      newNotif.type === 'cancellation' ||
      newNotif.type === 'refund' ||
      newNotif.type === 'complaint' ||
      newNotif.module === 'Security Desk';

    if (isManagerTargeted && newNotif.targetRole !== 'manager') {
      const mgrNotif = {
        ...newNotif,
        id: `MGR-${newNotif.id}`,
        targetRole: 'manager',
        title: `[${newNotif.module}] ${newNotif.title}`,
        isRead: false
      };
      setDepartmentNotifications(prev => [mgrNotif, ...prev]);
    }

    return newNotif;
  };

  const markDepartmentNotificationAsRead = (id) => {
    setDepartmentNotifications(prev =>
      prev.map(n => (n.id === id ? { ...n, isRead: true } : n))
    );
  };

  const markAllDepartmentNotificationsAsRead = (roleFilter) => {
    setDepartmentNotifications(prev =>
      prev.map(n => (!roleFilter || n.targetRole === roleFilter || roleFilter === 'all' || n.targetRole === 'all' ? { ...n, isRead: true } : n))
    );
  };

  const deleteDepartmentNotification = (id) => {
    setDepartmentNotifications(prev => prev.filter(n => n.id !== id));
  };

  const clearDepartmentNotifications = (roleFilter) => {
    if (!roleFilter || roleFilter === 'all') {
      setDepartmentNotifications([]);
    } else {
      setDepartmentNotifications(prev => prev.filter(n => n.targetRole !== roleFilter));
    }
  };

  // -------------------------------------------------------------
  // CONNECTED DOMAIN ACTION HANDLERS
  // -------------------------------------------------------------

  // 1. Record Transaction (Bridges Customer Checkout -> Store Sales -> Cashier -> Manager -> Customer)
  const recordTransaction = (txnData) => {
    const newTxn = {
      id: `TXN-${Math.floor(1000 + Math.random() * 9000)}`,
      transactionNumber: `TXN-${Math.floor(1000 + Math.random() * 9000)}`,
      customer: txnData.customer || 'Alice Jenkins',
      customerEmail: txnData.customerEmail || 'shopper@smartmall.com',
      products: txnData.products || ['Merchandise Item'],
      quantity: txnData.quantity || 1,
      totalAmount: txnData.totalAmount || 0,
      paymentMethod: txnData.paymentMethod || 'Credit Card',
      transactionDate: new Date().toISOString(),
      counterNumber: txnData.counterNumber || 'Counter 01',
      employee: txnData.employee || 'Store Staff',
      employeeId: txnData.employeeId || 'usr-staff-store',
      store: txnData.store || 'Urban Fashion',
      paymentStatus: 'Completed'
    };

    setTransactions(prev => [newTxn, ...prev]);

    // Create corresponding order in Store Orders for Store Sales Staff
    const newStoreOrder = {
      id: `ORD-STORE-${Math.floor(100 + Math.random() * 900)}`,
      customer: newTxn.customer,
      customerEmail: newTxn.customerEmail,
      store: newTxn.store,
      items: (txnData.products || ['Merchandise']).map(p => ({
        name: typeof p === 'string' ? p : p.name,
        price: Math.round(newTxn.totalAmount / (txnData.quantity || 1)),
        quantity: 1
      })),
      total: newTxn.totalAmount,
      status: 'Pending',
      date: 'Just now'
    };
    setStoreOrders(prev => [newStoreOrder, ...prev]);

    // 1. Notify Store Sales Staff immediately
    sendDepartmentNotification({
      targetRole: 'store_sales',
      title: 'New Store Product Order',
      message: `Order #${newStoreOrder.id} placed by ${newTxn.customer} for ${newTxn.store} (${newTxn.quantity} items)`,
      module: 'Store Sales',
      customerName: newTxn.customer,
      referenceId: newStoreOrder.id,
      priority: 'High',
      link: '/staff/store',
      type: 'order'
    });

    // 2. Notify Cashier Staff immediately
    sendDepartmentNotification({
      targetRole: 'cashier',
      title: 'POS Payment Settled',
      message: `Payment of $${newTxn.totalAmount} via ${newTxn.paymentMethod} verified for ${newTxn.store}`,
      module: 'Cashier & Till',
      customerName: newTxn.customer,
      referenceId: newTxn.transactionNumber,
      priority: 'Medium',
      link: '/staff/cashier',
      type: 'payment'
    });

    // 3. Notify Customer with confirmation
    sendDepartmentNotification({
      targetRole: 'customer',
      title: 'Order Confirmed & Receipt Ready',
      message: `Your purchase of $${newTxn.totalAmount} at ${newTxn.store} is confirmed. Packing in progress!`,
      module: 'Store Sales',
      customerName: newTxn.customer,
      referenceId: newTxn.transactionNumber,
      priority: 'Medium',
      link: '/customer/orders',
      type: 'order'
    });

    return newTxn;
  };

  // 2. Store Sales Staff Actions & Order Status Changes
  const processStoreOrder = (orderId) => {
    let orderCust = 'Customer';
    setStoreOrders(prev => prev.map(o => {
      if (o.id === orderId) {
        orderCust = o.customer;
        return { ...o, status: 'Processing' };
      }
      return o;
    }));

    // Customer status change notification
    sendDepartmentNotification({
      targetRole: 'customer',
      title: 'Order Processing',
      message: `Store staff is currently picking and packing your order #${orderId}`,
      module: 'Store Sales',
      customerName: orderCust,
      referenceId: orderId,
      priority: 'Medium',
      link: '/customer/orders',
      type: 'status_change'
    });
  };

  const completeStoreOrder = (orderId) => {
    let orderCust = 'Customer';
    setStoreOrders(prev => prev.map(o => {
      if (o.id === orderId) {
        orderCust = o.customer;
        return { ...o, status: 'Completed' };
      }
      return o;
    }));

    // Customer status change notification
    sendDepartmentNotification({
      targetRole: 'customer',
      title: 'Order Ready for Pickup / Dispatched',
      message: `Your store order #${orderId} is packed and ready for delivery/pickup!`,
      module: 'Store Sales',
      customerName: orderCust,
      referenceId: orderId,
      priority: 'High',
      link: '/customer/orders',
      type: 'status_change'
    });
  };

  // Customer Cancels Order
  const reportOrderCancellation = (orderNumber, customerName, totalAmount, reason = 'Customer request') => {
    sendDepartmentNotification({
      targetRole: 'store_sales',
      title: 'Order Cancelled by Customer',
      message: `Order #${orderNumber} was cancelled by ${customerName}. Cease packing.`,
      module: 'Store Sales',
      customerName,
      referenceId: orderNumber,
      priority: 'High',
      link: '/staff/store',
      type: 'cancellation'
    });

    sendDepartmentNotification({
      targetRole: 'cashier',
      title: 'Refund Due for Cancelled Order',
      message: `Refund of $${totalAmount} pending authorization for order #${orderNumber}`,
      module: 'Cashier & Till',
      customerName,
      referenceId: orderNumber,
      priority: 'High',
      link: '/staff/cashier',
      type: 'refund'
    });

    sendDepartmentNotification({
      targetRole: 'customer',
      title: 'Cancellation Confirmed',
      message: `Order #${orderNumber} has been cancelled. Refund processing initiated.`,
      module: 'Store Sales',
      customerName,
      referenceId: orderNumber,
      priority: 'Medium',
      link: '/customer/orders',
      type: 'cancellation'
    });
  };

  // 3. Cashier Staff Actions
  const processRefund = (refundData) => {
    const newRef = {
      id: `REF-${Math.floor(100 + Math.random() * 900)}`,
      txnId: refundData.txnId || 'TXN-9841',
      customer: refundData.customer || 'Alice Jenkins',
      amount: refundData.amount || 0,
      paymentMethod: refundData.paymentMethod || 'Cash',
      reason: refundData.reason || 'Customer requested return',
      status: 'Processed',
      date: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setCashierRefunds(prev => [newRef, ...prev]);

    // Customer notification
    sendDepartmentNotification({
      targetRole: 'customer',
      title: 'Refund Successfully Credited',
      message: `A refund of $${newRef.amount} for ${newRef.txnId} has been credited via ${newRef.paymentMethod}.`,
      module: 'Cashier & Till',
      customerName: newRef.customer,
      referenceId: newRef.id,
      priority: 'High',
      link: '/customer/orders',
      type: 'refund'
    });

    return newRef;
  };

  // 4. Parking Reservation Actions
  const reserveParkingSlot = (reservationData) => {
    const newRes = {
      id: `RES-PRK-${Math.floor(1000 + Math.random() * 9000)}`,
      slotNumber: reservationData.slotNumber || 'A-15',
      floor: reservationData.floor || 'Level -1',
      zone: reservationData.zone || 'Zone A (VIP)',
      vehicleType: reservationData.vehicleType || 'Car',
      vehicleNumber: (reservationData.vehicleNumber || 'CA-9821').toUpperCase(),
      customer: reservationData.customer || 'Alice Jenkins',
      entryTime: reservationData.entryTime || new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      exitTime: reservationData.exitTime || 'Later Today',
      duration: reservationData.duration || '3 Hours',
      fee: reservationData.fee || 15,
      status: 'Active'
    };

    setParkingReservations(prev => [newRes, ...prev]);

    // Mark slot occupied
    setParkingSlots(prev => prev.map(s => {
      if (s.slotNumber === newRes.slotNumber) {
        return {
          ...s,
          status: 'Occupied',
          vehicleNumber: newRes.vehicleNumber,
          vehicleType: newRes.vehicleType,
          customer: newRes.customer,
          entryTime: newRes.entryTime,
          fee: newRes.fee
        };
      }
      return s;
    }));

    // Parking Staff receives notification immediately
    sendDepartmentNotification({
      targetRole: 'parking_staff',
      title: 'New Parking Booking',
      message: `Bay ${newRes.slotNumber} reserved for ${newRes.customer} (Vehicle: ${newRes.vehicleNumber})`,
      module: 'Parking',
      customerName: newRes.customer,
      referenceId: newRes.slotNumber,
      priority: 'High',
      link: '/staff/parking',
      type: 'booking'
    });

    // Customer receives confirmation immediately
    sendDepartmentNotification({
      targetRole: 'customer',
      title: 'Parking Reservation Confirmed',
      message: `Bay ${newRes.slotNumber} reserved for ${newRes.duration}. Digital barrier pass active.`,
      module: 'Parking',
      customerName: newRes.customer,
      referenceId: newRes.slotNumber,
      priority: 'Medium',
      link: '/customer/parking',
      type: 'booking'
    });

    return newRes;
  };

  const cancelParkingReservation = (id) => {
    let slotToRelease = '';
    let customerName = 'Customer';
    setParkingReservations(prev => prev.map(r => {
      if (r.id === id) {
        slotToRelease = r.slotNumber;
        customerName = r.customer;
        return { ...r, status: 'Cancelled' };
      }
      return r;
    }));

    if (slotToRelease) {
      releaseParkingSlot(slotToRelease);
    }

    sendDepartmentNotification({
      targetRole: 'parking_staff',
      title: 'Parking Reservation Cancelled',
      message: `Reservation for bay ${slotToRelease} was cancelled by ${customerName}. Bay released.`,
      module: 'Parking',
      customerName,
      referenceId: slotToRelease,
      priority: 'Medium',
      link: '/staff/parking',
      type: 'cancellation'
    });
  };

  const assignParkingSlot = (slotData) => {
    setParkingSlots(prev => prev.map(s => {
      if (s.slotNumber === slotData.slotNumber) {
        return {
          ...s,
          status: 'Occupied',
          vehicleNumber: slotData.vehicleNumber.toUpperCase(),
          vehicleType: slotData.vehicleType || 'Car',
          customer: slotData.customer || 'Shopper',
          entryTime: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          fee: slotData.fee || 15
        };
      }
      return s;
    }));

    sendDepartmentNotification({
      targetRole: 'parking_staff',
      title: 'Vehicle Parked & Bay Occupied',
      message: `Bay ${slotData.slotNumber} assigned to ${slotData.vehicleNumber}`,
      module: 'Parking',
      customerName: slotData.customer || 'Customer',
      referenceId: slotData.slotNumber,
      priority: 'Low',
      link: '/staff/parking',
      type: 'booking'
    });
  };

  const releaseParkingSlot = (slotNumber) => {
    setParkingSlots(prev => prev.map(s => {
      if (s.slotNumber === slotNumber) {
        return {
          ...s,
          status: 'Available',
          vehicleNumber: '',
          customer: '',
          entryTime: ''
        };
      }
      return s;
    }));

    sendDepartmentNotification({
      targetRole: 'parking_staff',
      title: 'Bay Released & Open',
      message: `Slot ${slotNumber} is now vacant and ready for new parking reservations`,
      module: 'Parking',
      referenceId: slotNumber,
      priority: 'Low',
      link: '/staff/parking',
      type: 'cancellation'
    });
  };

  // 5. Food Court Actions
  const placeFoodOrder = (orderData) => {
    const newOrder = {
      id: `FOOD-${Math.floor(100 + Math.random() * 900)}`,
      orderId: `FOOD-${Math.floor(100 + Math.random() * 900)}`,
      restaurant: orderData.restaurant || 'Atrium World Kitchens',
      items: orderData.items || [],
      tableNumber: orderData.tableNumber || 'Table 12',
      orderType: orderData.orderType || 'Dine-In',
      total: orderData.total || 25,
      status: 'Pending',
      orderTime: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setFoodOrders(prev => [newOrder, ...prev]);

    // Food court staff receives notification immediately
    sendDepartmentNotification({
      targetRole: 'foodcourt_staff',
      title: 'New Food Court Order Received',
      message: `Order #${newOrder.orderId} received for ${newOrder.tableNumber} (${newOrder.restaurant})`,
      module: 'Food Court',
      customerName: orderData.customer || 'Alice Jenkins',
      referenceId: newOrder.orderId,
      priority: 'High',
      link: '/staff/foodcourt',
      type: 'order'
    });

    // Customer receives notification immediately
    sendDepartmentNotification({
      targetRole: 'customer',
      title: 'Food Order Sent to Kitchen',
      message: `Order #${newOrder.orderId} at ${newOrder.restaurant} received by chef. Preparing soon!`,
      module: 'Food Court',
      customerName: orderData.customer || 'Alice Jenkins',
      referenceId: newOrder.orderId,
      priority: 'Medium',
      link: '/customer/food-court',
      type: 'order'
    });

    return newOrder;
  };

  const updateFoodOrderStatus = (orderId, nextStatus) => {
    let restaurantName = 'Restaurant';
    setFoodOrders(prev => prev.map(f => {
      if (f.id === orderId || f.orderId === orderId) {
        restaurantName = f.restaurant;
        return { ...f, status: nextStatus };
      }
      return f;
    }));

    const statusMessages = {
      Preparing: `Chef is cooking your dishes at ${restaurantName}.`,
      Ready: `Your food order #${orderId} is READY for table service or pickup!`,
      Completed: `Food order #${orderId} served. Enjoy your meal!`
    };

    // Customer receives status notification immediately
    sendDepartmentNotification({
      targetRole: 'customer',
      title: `Food Order ${nextStatus}`,
      message: statusMessages[nextStatus] || `Order #${orderId} moved to ${nextStatus}`,
      module: 'Food Court',
      customerName: 'Customer',
      referenceId: orderId,
      priority: nextStatus === 'Ready' ? 'High' : 'Medium',
      link: '/customer/food-court',
      type: 'status_change'
    });
  };

  // 6. Cinema Staff Actions
  const bookMovieTicket = (bookingData) => {
    const newBooking = {
      id: `MOV-${Math.floor(100 + Math.random() * 900)}`,
      movieTitle: bookingData.movieTitle,
      screen: bookingData.screen || 'Screen 1 IMAX',
      date: bookingData.date || 'Today',
      time: bookingData.time || '07:30 PM',
      seats: bookingData.seats || ['E12', 'E13'],
      customer: bookingData.customer || 'Alice Jenkins',
      ticketPrice: 22,
      amount: (bookingData.seats || ['E12']).length * 22,
      status: 'Confirmed'
    };
    setCinemaBookings(prev => [newBooking, ...prev]);

    // Cinema staff receives notification immediately
    sendDepartmentNotification({
      targetRole: 'cinema_staff',
      title: 'New Movie Ticket Booking',
      message: `Seats ${newBooking.seats.join(', ')} booked for "${newBooking.movieTitle}" (${newBooking.screen})`,
      module: 'Cinema & IMAX',
      customerName: newBooking.customer,
      referenceId: newBooking.id,
      priority: 'High',
      link: '/staff/cinema',
      type: 'booking'
    });

    // Customer receives confirmation immediately
    sendDepartmentNotification({
      targetRole: 'customer',
      title: 'IMAX Cinema Pass Issued',
      message: `Seats ${newBooking.seats.join(', ')} confirmed for "${newBooking.movieTitle}". QR pass generated.`,
      module: 'Cinema & IMAX',
      customerName: newBooking.customer,
      referenceId: newBooking.id,
      priority: 'Medium',
      link: '/customer/entertainment',
      type: 'booking'
    });

    return newBooking;
  };

  const cancelMovieTicket = (bookingId) => {
    let movieTitle = '';
    let seats = [];
    setCinemaBookings(prev => prev.map(b => {
      if (b.id === bookingId) {
        movieTitle = b.movieTitle;
        seats = b.seats;
        return { ...b, status: 'Cancelled' };
      }
      return b;
    }));

    sendDepartmentNotification({
      targetRole: 'cinema_staff',
      title: 'Cinema Booking Cancelled',
      message: `Seats ${seats.join(', ')} for "${movieTitle}" cancelled by customer. Seats released.`,
      module: 'Cinema & IMAX',
      customerName: 'Customer',
      referenceId: bookingId,
      priority: 'Medium',
      link: '/staff/cinema',
      type: 'cancellation'
    });

    sendDepartmentNotification({
      targetRole: 'cashier',
      title: 'Box Office Refund Due',
      message: `Movie ticket cancellation #${bookingId} requires box office refund processing.`,
      module: 'Cashier & Till',
      customerName: 'Customer',
      referenceId: bookingId,
      priority: 'Medium',
      link: '/staff/cashier',
      type: 'refund'
    });

    sendDepartmentNotification({
      targetRole: 'customer',
      title: 'Movie Ticket Cancelled',
      message: `Your booking for "${movieTitle}" has been cancelled. Refund processing initiated.`,
      module: 'Cinema & IMAX',
      customerName: 'Customer',
      referenceId: bookingId,
      priority: 'Low',
      link: '/customer/entertainment',
      type: 'cancellation'
    });
  };

  // 7. Event Staff Actions
  const registerForEvent = (eventId, customerName = 'Alice Jenkins') => {
    if (!registeredEvents.includes(eventId)) {
      setRegisteredEvents(prev => [...prev, eventId]);
    }

    sendDepartmentNotification({
      targetRole: 'event_staff',
      title: 'New Event Registration / RSVP',
      message: `${customerName} registered for event pass #${eventId}`,
      module: 'Event Galas',
      customerName,
      referenceId: `EVT-${eventId}`,
      priority: 'High',
      link: '/staff/event',
      type: 'registration'
    });

    sendDepartmentNotification({
      targetRole: 'customer',
      title: 'Event Pass Confirmed',
      message: `Your VIP pass for event #${eventId} is registered. Show your digital badge at Atrium Entry.`,
      module: 'Event Galas',
      customerName,
      referenceId: `EVT-${eventId}`,
      priority: 'Medium',
      link: '/customer/events',
      type: 'registration'
    });
  };

  const cancelEventRegistration = (eventId, customerName = 'Alice Jenkins') => {
    setRegisteredEvents(prev => prev.filter(id => id !== eventId));

    sendDepartmentNotification({
      targetRole: 'event_staff',
      title: 'Event RSVP Cancelled',
      message: `${customerName} cancelled registration for event pass #${eventId}`,
      module: 'Event Galas',
      customerName,
      referenceId: `EVT-${eventId}`,
      priority: 'Low',
      link: '/staff/event',
      type: 'cancellation'
    });

    sendDepartmentNotification({
      targetRole: 'customer',
      title: 'Event Pass Cancelled',
      message: `Your registration for event pass #${eventId} has been cancelled.`,
      module: 'Event Galas',
      customerName,
      referenceId: `EVT-${eventId}`,
      priority: 'Low',
      link: '/customer/events',
      type: 'cancellation'
    });
  };

  // 8. Housekeeping Staff Actions
  const startHousekeepingTask = (taskId) => {
    setHousekeepingTasks(prev => prev.map(t => t.id === taskId ? { ...t, status: 'In Progress', startTime: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) } : t));
  };

  const completeHousekeepingTask = (taskId) => {
    setHousekeepingTasks(prev => prev.map(t => t.id === taskId ? { ...t, status: 'Completed', completionTime: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) } : t));
    sendDepartmentNotification({
      targetRole: 'manager',
      title: 'Sanitization Completed',
      message: `Hygiene task #${taskId} finished by Housekeeping Staff`,
      module: 'Housekeeping',
      referenceId: taskId,
      priority: 'Low',
      link: '/manager',
      type: 'service'
    });
  };

  const reportHousekeepingIssue = (area, task, priority = 'Medium') => {
    const newTask = {
      id: `HSK-${Math.floor(100 + Math.random() * 900)}`,
      area,
      task,
      priority,
      assignedStaff: 'Maria Santos',
      startTime: null,
      completionTime: null,
      status: 'Pending'
    };
    setHousekeepingTasks(prev => [newTask, ...prev]);

    sendDepartmentNotification({
      targetRole: 'housekeeping_staff',
      title: 'Urgent Sanitization Sweep Required',
      message: `Sanitization needed at ${area}: "${task}"`,
      module: 'Housekeeping',
      customerName: 'Patron Report',
      referenceId: newTask.id,
      priority,
      link: '/staff/housekeeping',
      type: 'service'
    });
  };

  // 9. Maintenance Staff Actions
  const acceptMaintenanceIssue = (issueId) => {
    setMaintenanceIssues(prev => prev.map(m => m.id === issueId ? { ...m, status: 'In Progress' } : m));
  };

  const resolveMaintenanceIssue = (issueId, resolutionNotes) => {
    setMaintenanceIssues(prev => prev.map(m => m.id === issueId ? { ...m, status: 'Resolved', resolution: resolutionNotes || 'Repaired and verified operational' } : m));
    sendDepartmentNotification({
      targetRole: 'manager',
      title: 'Maintenance Issue Repaired',
      message: `Ticket #${issueId} resolved by Engineering Staff: "${resolutionNotes || 'Operational'}"`,
      module: 'Engineering',
      referenceId: issueId,
      priority: 'Medium',
      link: '/manager',
      type: 'service'
    });
  };

  const reportMaintenanceIssue = (location, issueType, description, priority = 'Medium') => {
    const newIssue = {
      id: `MNT-${Math.floor(100 + Math.random() * 900)}`,
      location,
      issueType,
      description,
      priority,
      assignedStaff: 'Viktor Schmidt',
      status: 'Pending',
      resolution: ''
    };
    setMaintenanceIssues(prev => [newIssue, ...prev]);

    sendDepartmentNotification({
      targetRole: 'maintenance_staff',
      title: 'New Maintenance Work Order',
      message: `${issueType} issue reported at ${location}: "${description}"`,
      module: 'Engineering',
      customerName: 'Work Order Dispatched',
      referenceId: newIssue.id,
      priority,
      link: '/staff/maintenance',
      type: 'service'
    });
  };

  // 10. Security Staff Actions
  const reportSecurityIncident = (incidentData) => {
    const newInc = {
      id: `SEC-${Math.floor(100 + Math.random() * 900)}`,
      location: incidentData.location,
      date: new Date().toISOString().slice(0, 10),
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      incidentType: incidentData.incidentType,
      priority: incidentData.priority || 'High',
      description: incidentData.description,
      status: 'Active'
    };
    setSecurityIncidents(prev => [newInc, ...prev]);

    sendDepartmentNotification({
      targetRole: 'security_staff',
      title: 'Security Incident Dispatched',
      message: `${newInc.incidentType} at ${newInc.location}: "${newInc.description}"`,
      module: 'Security Desk',
      customerName: 'Incident Report',
      referenceId: newInc.id,
      priority: 'High',
      link: '/staff/security',
      type: 'security'
    });

    return newInc;
  };

  const resolveSecurityIncident = (incidentId) => {
    setSecurityIncidents(prev => prev.map(s => s.id === incidentId ? { ...s, status: 'Resolved' } : s));
  };

  const recordLostItem = (itemData) => {
    const newItem = {
      id: `LF-${Math.floor(100 + Math.random() * 900)}`,
      item: itemData.item,
      location: itemData.location,
      date: new Date().toISOString().slice(0, 10),
      status: 'Logged with Security Desk',
      claimant: ''
    };
    setLostAndFoundItems(prev => [newItem, ...prev]);

    sendDepartmentNotification({
      targetRole: 'support_staff',
      title: 'Lost Property Registered',
      message: `${newItem.item} found at ${newItem.location} turned in to Security Desk`,
      module: 'Customer Support',
      customerName: 'Security Desk',
      referenceId: newItem.id,
      priority: 'Medium',
      link: '/staff/support',
      type: 'service'
    });

    return newItem;
  };

  // 11. Customer Support & Concierge Tickets
  const createSupportTicket = (ticketData) => {
    const newTicket = {
      id: `TCK-${Math.floor(100 + Math.random() * 900)}`,
      customer: ticketData.customer || 'Alice Jenkins',
      requestType: ticketData.requestType || 'General Service',
      description: ticketData.description || 'Customer inquiry',
      priority: ticketData.priority || 'Medium',
      assignedStaff: 'Elena Vasquez',
      status: 'Open',
      resolution: ''
    };
    setSupportTickets(prev => [newTicket, ...prev]);

    sendDepartmentNotification({
      targetRole: 'support_staff',
      title: 'New Customer Support Ticket',
      message: `${newTicket.requestType} from ${newTicket.customer}: "${newTicket.description.slice(0, 60)}..."`,
      module: 'Customer Support',
      customerName: newTicket.customer,
      referenceId: newTicket.id,
      priority: newTicket.priority,
      link: '/staff/support',
      type: 'complaint'
    });

    sendDepartmentNotification({
      targetRole: 'customer',
      title: 'Support Ticket Registered',
      message: `Ticket #${newTicket.id} (${newTicket.requestType}) received. Concierge team is on it!`,
      module: 'Customer Support',
      customerName: newTicket.customer,
      referenceId: newTicket.id,
      priority: 'Medium',
      link: '/customer/mall-services',
      type: 'service'
    });

    return newTicket;
  };

  const respondSupportTicket = (ticketId, reply) => {
    let custName = 'Customer';
    setSupportTickets(prev => prev.map(t => {
      if (t.id === ticketId) {
        custName = t.customer;
        return { ...t, status: 'In Progress', resolution: reply };
      }
      return t;
    }));

    sendDepartmentNotification({
      targetRole: 'customer',
      title: 'Support Ticket Response',
      message: `Concierge Elena replied to ticket #${ticketId}: "${reply.slice(0, 60)}..."`,
      module: 'Customer Support',
      customerName: custName,
      referenceId: ticketId,
      priority: 'Medium',
      link: '/customer/mall-services',
      type: 'status_change'
    });
  };

  const resolveSupportTicket = (ticketId, resolution) => {
    let custName = 'Customer';
    setSupportTickets(prev => prev.map(t => {
      if (t.id === ticketId) {
        custName = t.customer;
        return { ...t, status: 'Resolved', resolution: resolution || 'Inquiry resolved' };
      }
      return t;
    }));

    sendDepartmentNotification({
      targetRole: 'customer',
      title: 'Support Ticket Resolved',
      message: `Your ticket #${ticketId} has been resolved: "${resolution || 'Issue concluded successfully.'}"`,
      module: 'Customer Support',
      customerName: custName,
      referenceId: ticketId,
      priority: 'Medium',
      link: '/customer/mall-services',
      type: 'status_change'
    });
  };

  const escalateSupportTicket = (ticketId) => {
    setSupportTickets(prev => prev.map(t => t.id === ticketId ? { ...t, status: 'Escalated' } : t));
    sendDepartmentNotification({
      targetRole: 'manager',
      title: 'Customer Complaint Escalated',
      message: `Ticket #${ticketId} requires urgent management intervention`,
      module: 'Customer Support',
      customerName: 'Customer',
      referenceId: ticketId,
      priority: 'High',
      link: '/manager',
      type: 'complaint'
    });
  };

  // 12. Store Floor & Concierge Assistance Request
  const requestStoreAssistance = (storeName, floor, customerName = 'Alice Jenkins', details = 'Fitting room assistance') => {
    sendDepartmentNotification({
      targetRole: 'store_sales',
      title: 'Customer In-Store Assistance Request',
      message: `${customerName} requested floor assistance at ${storeName} (${floor}): "${details}"`,
      module: 'Store Sales',
      customerName,
      referenceId: storeName,
      priority: 'High',
      link: '/staff/store',
      type: 'service'
    });

    sendDepartmentNotification({
      targetRole: 'support_staff',
      title: 'Floor Concierge Alert',
      message: `Shopper assist requested at ${storeName} on ${floor}`,
      module: 'Customer Support',
      customerName,
      referenceId: storeName,
      priority: 'Medium',
      link: '/staff/support',
      type: 'service'
    });
  };

  return (
    <MallOperationsContext.Provider
      value={{
        // 1. Transactions & Ledger
        transactions,
        recordTransaction,

        // 2. Department Notifications & Management
        departmentNotifications,
        sendDepartmentNotification,
        markDepartmentNotificationAsRead,
        markAllDepartmentNotificationsAsRead,
        deleteDepartmentNotification,
        clearDepartmentNotifications,

        // 3. Store Sales
        storeOrders,
        processStoreOrder,
        completeStoreOrder,
        reportOrderCancellation,
        requestStoreAssistance,

        // 4. Cashier
        cashierRefunds,
        processRefund,

        // 5. Parking Staff
        parkingSlots,
        parkingReservations,
        reserveParkingSlot,
        cancelParkingReservation,
        assignParkingSlot,
        releaseParkingSlot,

        // 6. Food Court
        foodOrders,
        placeFoodOrder,
        updateFoodOrderStatus,

        // 7. Cinema
        cinemaBookings,
        bookMovieTicket,
        cancelMovieTicket,

        // 8. Events
        registeredEvents,
        registerForEvent,
        cancelEventRegistration,

        // 9. Housekeeping
        housekeepingTasks,
        startHousekeepingTask,
        completeHousekeepingTask,
        reportHousekeepingIssue,

        // 10. Maintenance
        maintenanceIssues,
        acceptMaintenanceIssue,
        resolveMaintenanceIssue,
        reportMaintenanceIssue,

        // 11. Security
        securityIncidents,
        lostAndFoundItems,
        reportSecurityIncident,
        resolveSecurityIncident,
        recordLostItem,

        // 12. Support
        supportTickets,
        createSupportTicket,
        respondSupportTicket,
        resolveSupportTicket,
        escalateSupportTicket
      }}
    >
      {children}
    </MallOperationsContext.Provider>
  );
}

export const useMallOperations = () => useContext(MallOperationsContext);
