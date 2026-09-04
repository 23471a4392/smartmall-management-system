export const initialUsers = [
  // 1. CUSTOMER ACCOUNT (customer@gmail.com)
  {
    id: "usr-customer-primary",
    name: "Alice Jenkins",
    email: "customer@gmail.com",
    password: "Customer@123",
    role: "customer",
    department: "Customer Shopper",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
    phone: "+1 (555) 345-6789",
    loyaltyPoints: 1850,
    memberSince: "2024-01-15",
    status: "active",
    addresses: [
      {
        id: "addr-001",
        title: "Home",
        name: "Alice Jenkins",
        phone: "+1 (555) 345-6789",
        street: "742 Evergreen Terrace, Apt 4B",
        city: "Metro City",
        state: "California",
        zipCode: "90210",
        country: "United States",
        isDefault: true
      }
    ]
  },
  // Backward compatibility alias for Alice
  {
    id: "usr-customer-alice",
    name: "Alice Jenkins",
    email: "customer.alice@gmail.com",
    password: "Customer@123",
    role: "customer",
    department: "Customer Shopper",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
    phone: "+1 (555) 345-6789",
    loyaltyPoints: 1850,
    memberSince: "2024-01-15",
    status: "active"
  },

  // 2. STORE SALES STAFF (store.staff@gmail.com)
  {
    id: "usr-staff-store",
    name: "John Miller",
    email: "store.staff@gmail.com",
    password: "Store@123",
    role: "store_sales",
    employeeId: "STF-STORE-101",
    department: "Store Sales Department",
    position: "Senior Retail Sales Associate",
    storeName: "Urban Fashion",
    storeId: "store-urban-fashion",
    counterNumber: "Counter 04",
    shift: "Morning Shift (09:00 - 17:00)",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
    phone: "+1 (555) 456-7890",
    status: "active",
    joinedDate: "2023-05-10"
  },
  // Backward compatibility alias for employee.john
  {
    id: "usr-employee-john",
    name: "John Miller",
    email: "employee.john@gmail.com",
    password: "Employee@123",
    role: "store_sales",
    employeeId: "EMP-2041",
    department: "Store Sales Department",
    storeName: "Urban Fashion",
    counterNumber: "Counter 04",
    position: "Senior Counter Specialist",
    shift: "Morning Shift (09:00 - 17:00)",
    openingCash: 10000,
    currentSales: 107000,
    closingCash: 117000,
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
    phone: "+1 (555) 456-7890",
    status: "active"
  },

  // 3. CASHIER / COUNTER STAFF (cashier.staff@gmail.com)
  {
    id: "usr-staff-cashier",
    name: "David Reynolds",
    email: "cashier.staff@gmail.com",
    password: "Cashier@123",
    role: "cashier",
    employeeId: "STF-CSH-202",
    department: "Cashier & Counter Department",
    position: "Head Cashier & Till Supervisor",
    storeName: "Central Mall Checkout",
    counterNumber: "Counter 01",
    shift: "Morning Shift (08:30 - 16:30)",
    openingCash: 15000,
    currentSales: 142500,
    closingCash: 157500,
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
    phone: "+1 (555) 234-5678",
    status: "active",
    joinedDate: "2022-11-15"
  },

  // 4. PARKING STAFF (parking.staff@gmail.com)
  {
    id: "usr-staff-parking",
    name: "Carlos Mendez",
    email: "parking.staff@gmail.com",
    password: "Parking@123",
    role: "parking_staff",
    employeeId: "STF-PRK-303",
    department: "Parking & Valet Operations",
    position: "Garage Marshall & Barrier Controller",
    location: "Level -1 Valet & North Gate",
    shift: "Day Shift (08:00 - 17:00)",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=200&q=80",
    phone: "+1 (555) 345-6712",
    status: "active",
    joinedDate: "2023-01-20"
  },

  // 5. FOOD COURT STAFF (foodcourt.staff@gmail.com)
  {
    id: "usr-staff-foodcourt",
    name: "Chef Marco Rossi",
    email: "foodcourt.staff@gmail.com",
    password: "Food@123",
    role: "foodcourt_staff",
    employeeId: "STF-FOD-404",
    department: "Food Court & Dining Services",
    position: "Kitchen Operations Dispatcher",
    location: "Level 3 Grand Food Court",
    restaurant: "Atrium World Kitchens",
    shift: "Split Shift (10:30 - 22:00)",
    avatar: "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=200&q=80",
    phone: "+1 (555) 567-8901",
    status: "active",
    joinedDate: "2022-08-14"
  },

  // 6. CINEMA / ENTERTAINMENT STAFF (cinema.staff@gmail.com)
  {
    id: "usr-staff-cinema",
    name: "Liam O'Connor",
    email: "cinema.staff@gmail.com",
    password: "Cinema@123",
    role: "cinema_staff",
    employeeId: "STF-CIN-505",
    department: "Cinema & Entertainment Hub",
    position: "IMAX Box Office Supervisor",
    location: "Level 3 CineMax Multiplex",
    shift: "Evening Shift (14:00 - 23:00)",
    avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=200&q=80",
    phone: "+1 (555) 678-9012",
    status: "active",
    joinedDate: "2023-04-01"
  },

  // 7. EVENT STAFF (event.staff@gmail.com)
  {
    id: "usr-staff-event",
    name: "Chloe Bennett",
    email: "event.staff@gmail.com",
    password: "Event@123",
    role: "event_staff",
    employeeId: "STF-EVT-606",
    department: "Events & Brand Activation",
    position: "Mall Gala Coordinator",
    location: "Central Grand Atrium",
    shift: "Flexible Event Schedule",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80",
    phone: "+1 (555) 789-0123",
    status: "active",
    joinedDate: "2023-02-18"
  },

  // 8. INVENTORY / WAREHOUSE STAFF (inventory.staff@gmail.com)
  {
    id: "usr-staff-inventory",
    name: "Gary Hopkins",
    email: "inventory.staff@gmail.com",
    password: "Inventory@123",
    role: "inventory_staff",
    employeeId: "STF-INV-707",
    department: "Warehouse & Inventory Logistics",
    position: "Central Warehouse Dispatcher",
    location: "Basement Logistics Hub B2",
    shift: "Early Shift (06:00 - 15:00)",
    avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=200&q=80",
    phone: "+1 (555) 890-1234",
    status: "active",
    joinedDate: "2022-03-25"
  },

  // 9. HOUSEKEEPING STAFF (housekeeping.staff@gmail.com)
  {
    id: "usr-staff-housekeeping",
    name: "Maria Santos",
    email: "housekeeping.staff@gmail.com",
    password: "House@123",
    role: "housekeeping_staff",
    employeeId: "STF-HSK-808",
    department: "Housekeeping & Facility Sanitization",
    position: "Sanitation Zone Lead",
    location: "All Atrium Floors & Restrooms",
    shift: "Morning Roster (07:00 - 15:30)",
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&q=80",
    phone: "+1 (555) 901-2345",
    status: "active",
    joinedDate: "2021-09-10"
  },

  // 10. MAINTENANCE STAFF (maintenance.staff@gmail.com)
  {
    id: "usr-staff-maintenance",
    name: "Viktor Schmidt",
    email: "maintenance.staff@gmail.com",
    password: "Maintenance@123",
    role: "maintenance_staff",
    employeeId: "STF-MNT-909",
    department: "Maintenance & Building Engineering",
    position: "HVAC & Electrical Specialist",
    location: "Central Facility Control Room",
    shift: "Full Rotation Shift",
    avatar: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=200&q=80",
    phone: "+1 (555) 012-3456",
    status: "active",
    joinedDate: "2020-06-15"
  },

  // 11. SECURITY STAFF (security.staff@gmail.com)
  {
    id: "usr-staff-security",
    name: "Officer Raymond Holt",
    email: "security.staff@gmail.com",
    password: "Security@123",
    role: "security_staff",
    employeeId: "STF-SEC-010",
    department: "Mall Security & Surveillance",
    position: "Chief Security Officer",
    location: "CCTV Control Room & Portals",
    shift: "Day Duty (08:00 - 18:00)",
    avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80",
    phone: "+1 (555) 123-4567",
    status: "active",
    joinedDate: "2019-12-01"
  },

  // 12. CUSTOMER SUPPORT STAFF (support.staff@gmail.com)
  {
    id: "usr-staff-support",
    name: "Elena Vasquez",
    email: "support.staff@gmail.com",
    password: "Support@123",
    role: "support_staff",
    employeeId: "STF-SUP-011",
    department: "Customer Service & Concierge",
    position: "Senior Concierge Lead",
    location: "Ground Floor Main Information Desk",
    shift: "Morning Shift (09:00 - 17:30)",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
    phone: "+1 (555) 234-5670",
    status: "active",
    joinedDate: "2023-07-12"
  },

  // 13. MANAGER ACCOUNT (manager@gmail.com)
  {
    id: "usr-manager-primary",
    name: "Sarah Jenkins",
    email: "manager@gmail.com",
    password: "Manager@123",
    role: "manager",
    department: "Plaza Retail & Operations",
    position: "General Mall Operations Manager",
    office: "Executive Suite 402",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80",
    phone: "+1 (555) 987-6543",
    status: "active",
    joinedDate: "2021-03-01"
  },
  // Backward compatibility alias for Sarah
  {
    id: "usr-manager-sarah",
    name: "Sarah Jenkins",
    email: "manager.sarah@gmail.com",
    password: "Manager@123",
    role: "manager",
    department: "Plaza Retail & Operations",
    position: "General Mall Operations Manager",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80",
    phone: "+1 (555) 987-6543",
    status: "active"
  },

  // 14. CEO ACCOUNT (ceo@gmail.com)
  {
    id: "usr-ceo-primary",
    name: "Robert Sterling",
    email: "ceo@gmail.com",
    password: "CEO@123",
    role: "ceo",
    department: "Executive Directorate",
    position: "Chief Executive Officer (CEO)",
    office: "Boardroom Tower Level 10",
    avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=200&q=80",
    phone: "+1 (555) 111-2222",
    status: "active",
    joinedDate: "2018-01-01"
  },
  // Backward compatibility alias for Robert
  {
    id: "usr-ceo-robert",
    name: "Robert Sterling",
    email: "ceo.robert@gmail.com",
    password: "CEO@123",
    role: "ceo",
    department: "Executive Directorate",
    position: "Chief Executive Officer (CEO)",
    avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=200&q=80",
    phone: "+1 (555) 111-2222",
    status: "active"
  }
];
