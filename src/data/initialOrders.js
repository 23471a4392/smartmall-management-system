export const initialOrders = [
  {
    id: "ORD-94821",
    orderNumber: "SM-2024-94821",
    customerId: "usr-customer-001",
    customerName: "Samantha Reed",
    customerEmail: "customer@smartmall.com",
    customerPhone: "+1 (555) 987-6543",
    items: [
      {
        id: "prod-001",
        name: "Tailored Italian Wool Blend Blazer",
        store: "Urban Fashion",
        storeId: "store-urban-fashion",
        price: 199.99,
        originalPrice: 249.99,
        quantity: 1,
        image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=800&q=80",
        selectedSize: "M (40R)",
        selectedColor: "Charcoal Slate"
      },
      {
        id: "prod-035",
        name: "Titanium Polarized Aviator Sunglasses",
        store: "Urban Fashion",
        storeId: "store-urban-fashion",
        price: 157.25,
        originalPrice: 185.00,
        quantity: 1,
        image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=800&q=80",
        selectedColor: "Gunmetal Gray"
      }
    ],
    subtotal: 357.24,
    discount: 35.72,
    couponCode: "SAVE10",
    tax: 25.72,
    deliveryFee: 0.00,
    deliveryType: "Express Delivery (2 Hours)",
    totalAmount: 347.24,
    paymentMethod: "Credit Card (Visa ending in 4242)",
    paymentStatus: "Paid",
    status: "Out for Delivery",
    createdAt: "2024-09-01T14:30:00Z",
    estimatedDelivery: "2024-09-02T16:00:00Z",
    shippingAddress: {
      name: "Samantha Reed",
      street: "742 Evergreen Terrace, Apt 4B",
      city: "Metro City",
      state: "California",
      zipCode: "90210",
      phone: "+1 (555) 987-6543"
    },
    timeline: [
      { status: "Placed", title: "Order Placed", time: "2024-09-01 14:30", note: "Order received via SmartMall App", completed: true },
      { status: "Confirmed", title: "Order Confirmed", time: "2024-09-01 14:35", note: "Payment verified by Gateway", completed: true },
      { status: "Processing", title: "Processing at Store", time: "2024-09-01 15:10", note: "Urban Fashion picked items from rack", completed: true },
      { status: "Packed", title: "Quality Checked & Packed", time: "2024-09-01 16:00", note: "Packaged in SmartMall eco-box", completed: true },
      { status: "Shipped", title: "Handed over to Courier", time: "2024-09-02 08:30", note: "SmartMall Express Courier Van #14", completed: true },
      { status: "Out for Delivery", title: "Out for Delivery", time: "2024-09-02 11:15", note: "Rider Marcus is 2.5 km away", completed: true },
      { status: "Delivered", title: "Delivered", time: null, note: "Awaiting final confirmation pin", completed: false }
    ],
    trackingInfo: {
      courier: "SmartMall Rapid Logistics",
      trackingNumber: "SML-88992011",
      driverName: "Marcus Vance",
      driverPhone: "+1 (555) 777-3322",
      currentLocation: "5th Avenue & Grand Plaza (10 mins away)"
    }
  },
  {
    id: "ORD-94820",
    orderNumber: "SM-2024-94820",
    customerId: "usr-customer-001",
    customerName: "Samantha Reed",
    customerEmail: "customer@smartmall.com",
    customerPhone: "+1 (555) 987-6543",
    items: [
      {
        id: "prod-006",
        name: "AeroPro Max Spatial ANC Wireless Headphones",
        store: "TechZone",
        storeId: "store-techzone",
        price: 297.49,
        originalPrice: 349.99,
        quantity: 1,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80",
        selectedColor: "Midnight Titanium"
      }
    ],
    subtotal: 297.49,
    discount: 50.00,
    couponCode: "SMART50",
    tax: 19.80,
    deliveryFee: 0.00,
    deliveryType: "Mall Pickup (Locker Bay A-12)",
    totalAmount: 267.29,
    paymentMethod: "UPI / Instant Pay",
    paymentStatus: "Paid",
    status: "Delivered",
    createdAt: "2024-08-28T10:15:00Z",
    estimatedDelivery: "2024-08-28T11:00:00Z",
    shippingAddress: {
      name: "Samantha Reed",
      street: "SmartMall SmartLocker Bay A-12",
      city: "Metro City",
      state: "California",
      zipCode: "90210",
      phone: "+1 (555) 987-6543"
    },
    timeline: [
      { status: "Placed", title: "Order Placed", time: "2024-08-28 10:15", note: "Order placed for Mall Pickup", completed: true },
      { status: "Confirmed", title: "Confirmed", time: "2024-08-28 10:20", note: "Store acknowledged order", completed: true },
      { status: "Processing", title: "Processing", time: "2024-08-28 10:25", note: "TechZone preparing pickup box", completed: true },
      { status: "Packed", title: "Packed", time: "2024-08-28 10:35", note: "Item placed in Locker Bay A-12", completed: true },
      { status: "Shipped", title: "Ready for Pickup", time: "2024-08-28 10:40", note: "Pickup PIN sent via SMS", completed: true },
      { status: "Delivered", title: "Delivered / Picked Up", time: "2024-08-28 11:30", note: "Customer retrieved package with OTP", completed: true }
    ],
    trackingInfo: {
      courier: "Self Mall Pickup",
      trackingNumber: "LCK-BAY-A12",
      pickupPin: "8492"
    }
  }
];

// Helper to generate a full list of 50+ realistic orders
export function getAllOrders() {
  const statuses = ["Placed", "Confirmed", "Processing", "Packed", "Shipped", "Out for Delivery", "Delivered", "Cancelled"];
  const paymentMethods = ["Credit Card (Mastercard)", "Credit Card (Visa)", "UPI / Instant Pay", "Digital Wallet", "Cash on Delivery (COD)"];
  const stores = [
    { name: "Urban Fashion", id: "store-urban-fashion" },
    { name: "TechZone", id: "store-techzone" },
    { name: "FreshMart Organic Supermarket", id: "store-freshmart" },
    { name: "Beauty Palace", id: "store-beauty-palace" },
    { name: "FootWorld Athletics & Heritage", id: "store-footworld" },
    { name: "HomeStyle Living & Design", id: "store-homestyle" }
  ];

  const generated = [];
  for (let i = 3; i <= 55; i++) {
    const status = statuses[i % statuses.length];
    const store = stores[i % stores.length];
    const baseSubtotal = parseFloat((45 + (i * 37.5) % 650).toFixed(2));
    const discount = i % 3 === 0 ? parseFloat((baseSubtotal * 0.1).toFixed(2)) : 0;
    const tax = parseFloat(((baseSubtotal - discount) * 0.08).toFixed(2));
    const delivery = i % 2 === 0 ? 0 : 9.99;
    const total = parseFloat((baseSubtotal - discount + tax + delivery).toFixed(2));

    const day = Math.max(1, 28 - (i % 26));
    const createdDate = `2024-08-${String(day).padStart(2, '0')}T${String((i * 3) % 24).padStart(2, '0')}:15:00Z`;

    generated.push({
      id: `ORD-${94800 - i}`,
      orderNumber: `SM-2024-${94800 - i}`,
      customerId: i % 4 === 0 ? "usr-customer-001" : `cust-${String((i % 30) + 1).padStart(3, '0')}`,
      customerName: i % 4 === 0 ? "Samantha Reed" : `Customer Client #${i}`,
      customerEmail: i % 4 === 0 ? "customer@smartmall.com" : `client${i}@example.com`,
      customerPhone: `+1 (555) 444-${1000 + i}`,
      items: [
        {
          id: `prod-${String((i % 35) + 1).padStart(3, '0')}`,
          name: `Curated Mall Product Edition #${i}`,
          store: store.name,
          storeId: store.id,
          price: baseSubtotal,
          originalPrice: baseSubtotal + 20,
          quantity: 1,
          image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80"
        }
      ],
      subtotal: baseSubtotal,
      discount: discount,
      couponCode: discount > 0 ? "SAVE10" : null,
      tax: tax,
      deliveryFee: delivery,
      deliveryType: delivery === 0 ? "Free Mall Delivery" : "Express Parcel Delivery",
      totalAmount: total,
      paymentMethod: paymentMethods[i % paymentMethods.length],
      paymentStatus: status === "Cancelled" ? "Refunded" : "Paid",
      status: status,
      createdAt: createdDate,
      estimatedDelivery: "2024-09-03T18:00:00Z",
      shippingAddress: {
        name: `Customer Client #${i}`,
        street: `${100 + i} Grand Plaza Boulevard, Unit ${i * 4}`,
        city: "Metro City",
        state: "California",
        zipCode: "90210",
        phone: `+1 (555) 444-${1000 + i}`
      },
      timeline: [
        { status: "Placed", title: "Order Placed", time: createdDate.slice(0, 16).replace('T', ' '), note: "Order submitted", completed: true },
        { status: "Confirmed", title: "Order Confirmed", time: createdDate.slice(0, 16).replace('T', ' '), note: "Verified", completed: status !== "Placed" },
        { status: "Processing", title: "Processing", time: null, note: "Inventory allocated", completed: ["Processing", "Packed", "Shipped", "Out for Delivery", "Delivered"].includes(status) },
        { status: "Packed", title: "Packed", time: null, note: "Box packed", completed: ["Packed", "Shipped", "Out for Delivery", "Delivered"].includes(status) },
        { status: "Shipped", title: "Shipped", time: null, note: "In transit", completed: ["Shipped", "Out for Delivery", "Delivered"].includes(status) },
        { status: "Delivered", title: "Delivered", time: null, note: "Completed", completed: status === "Delivered" }
      ],
      trackingInfo: {
        courier: "SmartMall Express",
        trackingNumber: `SML-${9000000 + i}`,
        driverName: "Alex Turner",
        driverPhone: "+1 (555) 998-1122"
      }
    });
  }

  return [...initialOrders, ...generated];
}
