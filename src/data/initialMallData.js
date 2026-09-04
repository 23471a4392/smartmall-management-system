export const initialFloorsData = [
  {
    floorId: "floor-ground",
    floorNumber: 0,
    name: "Ground Floor — Grand Atrium & Luxury Boulevard",
    subtitle: "High Fashion, Fine Jewellery, Luxury Cosmetics & Organic Supermarket",
    color: "#0c8fe9",
    totalStores: 18,
    occupiedSlots: 16,
    amenities: [
      { name: "Main Concierge & Info Desk", location: "Central Atrium", icon: "Info" },
      { name: "Bank ATMs & Forex Exchange", location: "North Entrance", icon: "CreditCard" },
      { name: "Executive Valet Drop-off", location: "Grand Gate A", icon: "Car" },
      { name: "Restrooms & Powder Rooms", location: "East Wing", icon: "Sparkles" },
      { name: "Baby Care Lounge", location: "West Wing", icon: "Heart" },
      { name: "Smart Lockers Bay A", location: "Lobby Near Lift 2", icon: "Package" }
    ],
    stores: [
      { slot: "G-101", name: "FreshMart Organic Supermarket", category: "Gourmet & Grocery", x: 15, y: 30, width: 22, height: 40, color: "#10b981", id: "store-freshmart" },
      { slot: "G-102", name: "Urban Fashion", category: "Fashion & Apparel", x: 40, y: 25, width: 18, height: 35, color: "#6366f1", id: "store-urban-fashion" },
      { slot: "G-108", name: "StyleHub", category: "Fashion & Apparel", x: 60, y: 25, width: 15, height: 35, color: "#ec4899", id: "store-stylehub" },
      { slot: "G-115", name: "Jewel House Haute Joaillerie", category: "Fine Jewellery", x: 78, y: 30, width: 16, height: 38, color: "#f59e0b", id: "store-jewel-house" },
      { slot: "G-122", name: "Zen Health & Wellness Pharmacy", category: "Health & Wellness", x: 40, y: 65, width: 20, height: 28, color: "#14b8a6", id: "store-zen-wellness" },
      { slot: "G-128", name: "Atrium Artisan Cafe", category: "Food & Cafes", x: 63, y: 65, width: 18, height: 28, color: "#8b5cf6", id: "store-cafe" }
    ]
  },
  {
    floorId: "floor-first",
    floorNumber: 1,
    name: "First Floor — Tech Hub & Lifestyle Pavilion",
    subtitle: "Consumer Electronics, Athletic Footwear, Beauty & Smart Gadgets",
    color: "#8b5cf6",
    totalStores: 22,
    occupiedSlots: 20,
    amenities: [
      { name: "Apple & Android Service Bar", location: "Tech Corridor", icon: "Wrench" },
      { name: "Footwear Custom Sizing Lab", location: "FootWorld Wing", icon: "Footprints" },
      { name: "High-Speed Elevators & Escalators", location: "Central Core", icon: "ArrowUpCircle" },
      { name: "Restrooms (Accessible)", location: "West Wing", icon: "Sparkles" },
      { name: "Smart Lockers Bay B", location: "Near Elevator 3", icon: "Package" }
    ],
    stores: [
      { slot: "F-205", name: "TechZone", category: "Electronics & Gadgets", x: 15, y: 25, width: 25, height: 42, color: "#0ea5e9", id: "store-techzone" },
      { slot: "F-212", name: "FootWorld Athletics & Heritage", category: "Footwear & Shoes", x: 43, y: 25, width: 22, height: 42, color: "#f97316", id: "store-footworld" },
      { slot: "F-218", name: "Beauty Palace", category: "Beauty & Personal Care", x: 68, y: 25, width: 24, height: 42, color: "#d946ef", id: "store-beauty-palace" },
      { slot: "F-225", name: "Smart Electronics", category: "Electronics & Gadgets", x: 25, y: 70, width: 22, height: 25, color: "#0284c7", id: "store-smart-electronics" },
      { slot: "F-230", name: "Optics & Sun Studio", category: "Accessories", x: 50, y: 70, width: 20, height: 25, color: "#10b981", id: "store-optics" }
    ]
  },
  {
    floorId: "floor-second",
    floorNumber: 2,
    name: "Second Floor — Home, Sports & Living Gallery",
    subtitle: "Nordic Furniture, Ergonomic Workspaces, Gym Tech & Outdoor Gear",
    color: "#f59e0b",
    totalStores: 16,
    occupiedSlots: 15,
    amenities: [
      { name: "Interior Design Consultation Studio", location: "HomeStyle Suite", icon: "Home" },
      { name: "Sports Equipment Test Zone", location: "Sports Arena Turf", icon: "Dumbbell" },
      { name: "Lounge & Charging Stations", location: "Mezzanine South", icon: "Zap" },
      { name: "Restrooms & Drinking Stations", location: "East Wing", icon: "Sparkles" }
    ],
    stores: [
      { slot: "S-301", name: "HomeStyle Living & Design", category: "Home & Furniture", x: 15, y: 25, width: 35, height: 50, color: "#d97706", id: "store-homestyle" },
      { slot: "S-308", name: "Sports Arena Performance Hub", category: "Sports & Fitness", x: 53, y: 25, width: 35, height: 50, color: "#ef4444", id: "store-sports-arena" },
      { slot: "S-315", name: "Living Green Plant Nursery", category: "Home Decor", x: 30, y: 78, width: 40, height: 18, color: "#059669", id: "store-plants" }
    ]
  },
  {
    floorId: "floor-third",
    floorNumber: 3,
    name: "Third Floor — Grand Food Court, IMAX Cinema & Entertainment",
    subtitle: "Global Dining, CineMax IMAX Multiplex, Reading Lounge & Kids Wonderland",
    color: "#ef4444",
    totalStores: 24,
    occupiedSlots: 24,
    amenities: [
      { name: "500-Seat Common Dining Hall", location: "Central Food Court", icon: "Utensils" },
      { name: "CineMax VIP Box Office", location: "North Multiplex", icon: "Film" },
      { name: "Kids Soft Play Zone", location: "Toy Kingdom Annex", icon: "Gamepad2" },
      { name: "Quiet Reading Terrace", location: "BookWorld Upper Deck", icon: "BookOpen" },
      { name: "Family Restrooms & Baby Stations", location: "West Wing", icon: "Sparkles" }
    ],
    stores: [
      { slot: "FC-01", name: "Grand Italian Trattoria & Bistro", category: "Food & Restaurants", x: 12, y: 20, width: 22, height: 35, color: "#dc2626", id: "store-gourmet-bistro" },
      { slot: "T-402", name: "BookWorld & Reading Lounge", category: "Books & Stationery", x: 37, y: 20, width: 20, height: 35, color: "#475569", id: "store-bookworld" },
      { slot: "T-410", name: "Kids Planet & Toy Kingdom", category: "Toys & Gaming", x: 60, y: 20, width: 28, height: 35, color: "#f43f5e", id: "store-kids-planet" },
      { slot: "T-450", name: "CineMax Luxury Multiplex & IMAX", category: "Entertainment", x: 15, y: 60, width: 70, height: 35, color: "#7c3aed", id: "store-cinemax" }
    ]
  }
];

// Live Parking Management Data
export const initialParkingZones = [
  {
    zoneId: "zone-a",
    name: "Zone A — Premium Valet & VIP Covered",
    floor: "Level B1 (Direct Atrium Lift Access)",
    totalSpots: 60,
    availableSpots: 14,
    occupiedSpots: 42,
    reservedSpots: 4,
    hourlyRate: 8.00,
    features: ["Dedicated Valet", "Covered & Air-Conditioned", "24/7 CCTV", "Direct Lift to Ground Floor"],
    slots: Array.from({ length: 60 }, (_, i) => ({
      slotId: `A-${String(i + 1).padStart(2, '0')}`,
      type: i < 6 ? "vip" : i < 12 ? "ev" : "regular",
      status: i % 4 === 0 ? "available" : i % 7 === 0 ? "reserved" : "occupied",
      bookedPlate: i % 4 !== 0 ? `CA-8${i}29` : null
    }))
  },
  {
    zoneId: "zone-b",
    name: "Zone B — East Wing General Parking",
    floor: "Level B1 & B2 (East Entrance)",
    totalSpots: 120,
    availableSpots: 45,
    occupiedSpots: 70,
    reservedSpots: 5,
    hourlyRate: 4.00,
    features: ["Automated License Plate Recognition", "Wayfinding LED Sensors", "Handicap Accessible"],
    slots: Array.from({ length: 120 }, (_, i) => ({
      slotId: `B-${String(i + 1).padStart(3, '0')}`,
      type: i < 10 ? "accessible" : "regular",
      status: i % 3 === 0 ? "available" : "occupied",
      bookedPlate: i % 3 !== 0 ? `NY-5${i}10` : null
    }))
  },
  {
    zoneId: "zone-c",
    name: "Zone C — West Wing Shoppers Hub",
    floor: "Level B2 (West Entrance)",
    totalSpots: 100,
    availableSpots: 38,
    occupiedSpots: 58,
    reservedSpots: 4,
    hourlyRate: 4.00,
    features: ["Wide Bay Family Parking", "Near FreshMart Supermarket Escalator"],
    slots: Array.from({ length: 100 }, (_, i) => ({
      slotId: `C-${String(i + 1).padStart(3, '0')}`,
      type: "regular",
      status: i % 2 === 0 ? "occupied" : "available",
      bookedPlate: i % 2 === 0 ? `TX-3${i}44` : null
    }))
  },
  {
    zoneId: "zone-d",
    name: "Zone D — Eco Green & Ultra-Fast EV Superchargers",
    floor: "Level B1 (Green Energy Zone)",
    totalSpots: 40,
    availableSpots: 12,
    occupiedSpots: 25,
    reservedSpots: 3,
    hourlyRate: 5.00,
    features: ["350kW DC Ultra-Fast EV Chargers (CCS / NACS)", "100% Solar-Powered Grid", "Free 30m Charging for Mall Patrons"],
    slots: Array.from({ length: 40 }, (_, i) => ({
      slotId: `D-EV-${String(i + 1).padStart(2, '0')}`,
      type: "ev",
      chargingPower: "350kW High Speed",
      status: i % 3 === 0 ? "available" : i % 5 === 0 ? "reserved" : "occupied",
      bookedPlate: i % 3 !== 0 ? `EV-${i}099` : null
    }))
  }
];

// Food Court & Dining Data
export const initialFoodCourtEateries = [
  {
    id: "fc-01",
    name: "Grand Italian Trattoria & Pizzeria",
    cuisine: "Authentic Italian & Wood-Fired",
    rating: 4.9,
    reviews: 410,
    slot: "FC-01",
    image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=600&q=80",
    openingHours: "11:00 AM - 11:00 PM",
    priceRange: "$$",
    popularDish: "Wood-Fired Truffle Margherita D.O.C.",
    description: "Hand-stretched cold fermented dough baked in wood ovens with imported Italian mozzarella and San Marzano tomatoes.",
    menu: [
      { id: "m-01", name: "Truffle Margherita D.O.C. Pizza", price: 18.00, isVeg: true, tags: ["Best Seller", "Woodfired"] },
      { id: "m-02", name: "Handmade Porcini Tagliatelle", price: 24.50, isVeg: true, tags: ["Chef Special"] },
      { id: "m-03", name: "Artisanal Burrata & Heirloom Salad", price: 16.00, isVeg: true, tags: ["Fresh"] },
      { id: "m-04", name: "Classic Espresso Tiramisu", price: 9.50, isVeg: true, tags: ["Dessert"] }
    ]
  },
  {
    id: "fc-02",
    name: "Kyoto Ramen & Robata Bar",
    cuisine: "Japanese Ramen & Skewers",
    rating: 4.8,
    reviews: 350,
    slot: "FC-02",
    image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=600&q=80",
    openingHours: "11:30 AM - 10:30 PM",
    priceRange: "$$",
    popularDish: "24-Hour Tonkotsu Black Garlic Ramen",
    description: "Rich collagen-rich pork broth simmered for 24 hours, served with house-made springy noodles and flame-torched chashu.",
    menu: [
      { id: "m-05", name: "Black Garlic Tonkotsu Ramen", price: 17.50, isVeg: false, tags: ["Popular"] },
      { id: "m-06", name: "Spicy Miso Sesame Ramen", price: 16.50, isVeg: false, tags: ["Spicy"] },
      { id: "m-07", name: "Crispy Wagyu Gyoza (6 pcs)", price: 11.00, isVeg: false, tags: ["Appetizer"] },
      { id: "m-08", name: "Matcha Soft Serve Swirl", price: 6.00, isVeg: true, tags: ["Dessert"] }
    ]
  },
  {
    id: "fc-03",
    name: "Burger & Craft Grill Co.",
    cuisine: "Gourmet Angus Smash Burgers",
    rating: 4.7,
    reviews: 280,
    slot: "FC-03",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80",
    openingHours: "10:30 AM - 10:30 PM",
    priceRange: "$$",
    popularDish: "Double Truffle Smash Burger & Rosemary Fries",
    description: "100% Certified Black Angus beef smashed crispy on chrome flat-tops with aged cheddar on toasted brioche.",
    menu: [
      { id: "m-09", name: "Double Truffle Angus Smash", price: 15.00, isVeg: false, tags: ["Best Seller"] },
      { id: "m-10", name: "Crispy Buttermilk Hot Chicken", price: 14.00, isVeg: false, tags: ["Spicy"] },
      { id: "m-11", name: "Rosemary Sea Salt Waffle Fries", price: 6.50, isVeg: true, tags: ["Side"] },
      { id: "m-12", name: "Salted Caramel Thick Milkshake", price: 7.50, isVeg: true, tags: ["Beverage"] }
    ]
  },
  {
    id: "fc-04",
    name: "Taco Libre Cantina",
    cuisine: "Authentic Mexican Street Tacos",
    rating: 4.8,
    reviews: 215,
    slot: "FC-04",
    image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=600&q=80",
    openingHours: "11:00 AM - 10:00 PM",
    priceRange: "$",
    popularDish: "Slow-Braised Birria Beef Quesatacos",
    description: "Warm heirloom corn tortillas dipped in chili broth, loaded with melted Oaxaca cheese and tender slow-braised short rib.",
    menu: [
      { id: "m-13", name: "Birria Quesatacos with Consomé", price: 15.50, isVeg: false, tags: ["Award Winning"] },
      { id: "m-14", name: "Carne Asada Citrus Tacos (3 pcs)", price: 14.00, isVeg: false, tags: ["Traditional"] },
      { id: "m-15", name: "Fresh Guacamole & Tortilla Chips", price: 8.50, isVeg: true, tags: ["Dip"] },
      { id: "m-16", name: "Churros with Dulce de Leche", price: 7.00, isVeg: true, tags: ["Dessert"] }
    ]
  }
];

// CineMax Entertainment & Movies
export const initialMoviesList = [
  {
    id: "mov-01",
    title: "Interstellar Odyssey: Beyond The Horizon",
    genre: "Sci-Fi / Space Adventure",
    duration: "2h 45m",
    rating: 9.4,
    ageRating: "PG-13",
    poster: "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=600&q=80",
    formats: ["IMAX 4K Laser", "Dolby Atmos 3D", "VIP Recliner"],
    description: "A crew of deep-space explorers journeys through an uncharted interstellar wormhole in search of humanity's future sanctuary.",
    showtimes: [
      { time: "11:30 AM", screen: "Screen 1 (IMAX)", price: 19.50, availableSeats: 32 },
      { time: "02:45 PM", screen: "Screen 1 (IMAX)", price: 19.50, availableSeats: 18 },
      { time: "06:15 PM", screen: "Screen 1 (IMAX)", price: 22.00, availableSeats: 6 },
      { time: "09:30 PM", screen: "Screen 1 (IMAX)", price: 22.00, availableSeats: 24 }
    ]
  },
  {
    id: "mov-02",
    title: "Cybernetic Genesis: 2099",
    genre: "Action / Cyberpunk Thriller",
    duration: "2h 18m",
    rating: 8.9,
    ageRating: "R",
    poster: "https://images.unsplash.com/photo-1578632767115-351597cf2477?auto=format&fit=crop&w=600&q=80",
    formats: ["Dolby Cinema", "4DX Motion", "Digital 4K"],
    description: "In a neon-drenched metropolis, an operative with advanced neural augmentations uncovers a global AI syndicate conspiracy.",
    showtimes: [
      { time: "01:00 PM", screen: "Screen 2 (Dolby)", price: 16.50, availableSeats: 45 },
      { time: "04:30 PM", screen: "Screen 2 (Dolby)", price: 16.50, availableSeats: 30 },
      { time: "08:00 PM", screen: "Screen 2 (Dolby)", price: 18.50, availableSeats: 12 },
      { time: "10:45 PM", screen: "Screen 2 (Dolby)", price: 18.50, availableSeats: 50 }
    ]
  },
  {
    id: "mov-03",
    title: "The Royal Symphony & Lost Kingdom",
    genre: "Fantasy / Family Animation",
    duration: "1h 52m",
    rating: 9.1,
    ageRating: "G",
    poster: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=600&q=80",
    formats: ["RealD 3D", "Standard 4K", "Family Screen"],
    description: "A whimsical animated tale of a young maestro and mystical forest creatures on an epic musical quest.",
    showtimes: [
      { time: "10:15 AM", screen: "Screen 3 (Family)", price: 12.00, availableSeats: 60 },
      { time: "12:45 PM", screen: "Screen 3 (Family)", price: 14.00, availableSeats: 40 },
      { time: "03:30 PM", screen: "Screen 3 (Family)", price: 14.00, availableSeats: 25 },
      { time: "06:00 PM", screen: "Screen 3 (Family)", price: 15.00, availableSeats: 35 }
    ]
  }
];

// Mall Events & Activities
export const initialEventsList = [
  {
    id: "evt-01",
    title: "SmartMall Autumn Fashion Gala & Runway Walk",
    date: "October 14, 2024",
    time: "06:00 PM - 09:30 PM",
    location: "Ground Floor Grand Atrium",
    floor: "Ground Floor",
    category: "Fashion & Lifestyle",
    image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=800&q=80",
    description: "Witness international top models presenting the Autumn-Winter couture lines from Urban Fashion, StyleHub, and Jewel House with live jazz orchestral accompaniment.",
    organizer: "SmartMall Luxury Events Team",
    price: "Free Admission (RSVP Required)",
    seatsAvailable: 150,
    registeredAttendees: 98,
    isFeatured: true
  },
  {
    id: "evt-02",
    title: "Next-Gen AI & Robotics Interactive Expo",
    date: "October 20, 2024",
    time: "11:00 AM - 07:00 PM",
    location: "First Floor TechZone Arena",
    floor: "First Floor",
    category: "Technology",
    image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=800&q=80",
    description: "Hands-on demonstrations with humanoid robotics, virtual reality gaming rigs, drone piloting simulation cages, and keynote talks from AI researchers.",
    organizer: "TechZone & Smart Electronics",
    price: "Free Admission",
    seatsAvailable: 300,
    registeredAttendees: 245,
    isFeatured: true
  },
  {
    id: "evt-03",
    title: "Gourmet Artisan Food & Wine Tasting Masterclass",
    date: "November 05, 2024",
    time: "05:00 PM - 08:30 PM",
    location: "Third Floor Grand Trattoria Mezzanine",
    floor: "Third Floor",
    category: "Dining & Culinary",
    image: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=800&q=80",
    description: "Guided tasting by Master Sommelier paired with imported 24-month Parmigiano, truffle carpaccio, and Tuscan extra virgin olive oils.",
    organizer: "Chef Matteo Rossi & FreshMart",
    price: "$45 per Person (Includes 5 Wine Tastings)",
    seatsAvailable: 40,
    registeredAttendees: 36,
    isFeatured: false
  },
  {
    id: "evt-04",
    title: "Kids STEM Robotic LEGO Championship 2024",
    date: "November 12, 2024",
    time: "10:00 AM - 04:00 PM",
    location: "Third Floor Toy Kingdom Arena",
    floor: "Third Floor",
    category: "Kids & Family",
    image: "https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?auto=format&fit=crop&w=800&q=80",
    description: "Annual junior robotics competition where teams of kids aged 7-14 design, code, and battle automated LEGO obstacle bots for gold trophies and scholarships.",
    organizer: "Kids Planet & CosmoBlocks",
    price: "Free Participation",
    seatsAvailable: 80,
    registeredAttendees: 72,
    isFeatured: false
  }
];
