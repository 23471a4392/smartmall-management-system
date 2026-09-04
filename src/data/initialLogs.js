export const initialAuditLogs = [
  {
    id: "log-001",
    timestamp: "2024-09-02T08:45:12Z",
    user: "Admin (Chief Executive)",
    role: "admin",
    action: "UPDATE_WEBSITE_SETTINGS",
    details: "Adjusted standard mall sales tax rate from 7.5% to 8.0%",
    ipAddress: "192.168.1.100",
    status: "success"
  },
  {
    id: "log-002",
    timestamp: "2024-09-02T07:30:20Z",
    user: "Elena Rostova (TechZone)",
    role: "vendor",
    action: "PRODUCT_STOCK_UPDATE",
    details: "Restocked 20 units for AeroPro Max ANC Headphones (SKU-AP-09)",
    ipAddress: "192.168.2.45",
    status: "success"
  },
  {
    id: "log-003",
    timestamp: "2024-09-01T19:12:05Z",
    user: "Admin (Chief Executive)",
    role: "admin",
    action: "VENDOR_APPROVAL",
    details: "Approved vendor onboarding application for 'Zen Health & Wellness Pharmacy'",
    ipAddress: "192.168.1.100",
    status: "success"
  },
  {
    id: "log-004",
    timestamp: "2024-09-01T14:35:10Z",
    user: "Samantha Reed",
    role: "customer",
    action: "ORDER_PLACED",
    details: "Placed order #SM-2024-94821 with Express Delivery ($347.24)",
    ipAddress: "172.56.21.90",
    status: "success"
  },
  {
    id: "log-005",
    timestamp: "2024-09-01T11:00:00Z",
    user: "System Daemon",
    role: "system",
    action: "PARKING_SENSOR_CALIBRATION",
    details: "Synchronized ultrasonic parking bay occupancy across Zone A, B, C, D (200 slots active)",
    ipAddress: "127.0.0.1",
    status: "success"
  }
];

export const initialWebsiteSettings = {
  mallName: "SmartMall Metropolitan Plaza",
  mallTagline: "Where Premier Luxury, Tech & Living Converge",
  contactEmail: "concierge@smartmall.com",
  contactPhone: "+1 (555) 800-MALL (6255)",
  address: "1000 Grand Boulevard, Metro City, CA 90210",
  openingHours: "Monday - Sunday: 10:00 AM - 10:00 PM",
  currency: "USD",
  currencySymbol: "$",
  taxRatePercentage: 8.0,
  standardDeliveryFee: 4.99,
  expressDeliveryFee: 9.99,
  freeDeliveryThreshold: 75.00,
  enableCustomerRegistration: true,
  enableVendorRegistration: true,
  maintenanceMode: false,
  allowCashOnDelivery: true,
  allowPickupAtLockers: true,
  socialMedia: {
    instagram: "https://instagram.com/smartmall_official",
    twitter: "https://twitter.com/smartmall",
    facebook: "https://facebook.com/smartmall",
    youtube: "https://youtube.com/@smartmall"
  },
  announcementBanner: {
    enabled: true,
    text: "✨ GRAND AUTUMN SHOPPING FESTIVAL: Enjoy up to 50% OFF across 100+ stores & Free Valet Parking this weekend! Use code SMART50",
    badge: "Special Event",
    linkText: "Explore Offers",
    linkUrl: "/offers"
  }
};
