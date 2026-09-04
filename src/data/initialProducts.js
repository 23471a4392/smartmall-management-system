export const initialProducts = [
  // FASHION & APPAREL (1-10)
  {
    id: "prod-001",
    name: "Tailored Italian Wool Blend Blazer",
    slug: "tailored-italian-wool-blend-blazer",
    category: "Fashion & Apparel",
    categoryId: "cat-fashion",
    subcategory: "Men's Wear",
    store: "Urban Fashion",
    storeId: "store-urban-fashion",
    brand: "Vance & Co.",
    price: 249.99,
    discountPercentage: 20,
    finalPrice: 199.99,
    stock: 45,
    rating: 4.8,
    reviewCount: 38,
    isAvailable: true,
    isFeatured: true,
    isTrending: true,
    isNewArrival: false,
    isFlashDeal: true,
    description: "Crafted from a refined virgin wool blend, this single-breasted blazer delivers sharp modern tailoring with notched lapels and horn-effect buttons.",
    images: [
      "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1490578474895-699cd4e2cf59?auto=format&fit=crop&w=800&q=80"
    ],
    tags: ["Blazer", "Wool", "Formal", "Italian"],
    specifications: {
      "Material": "70% Virgin Wool, 30% Silk-Touch Polyester",
      "Fit": "Slim Contemporary",
      "Lining": "100% Cupro Silk",
      "Closure": "Dual Horn Button",
      "Care": "Dry Clean Only",
      "Origin": "Made in Italy"
    }
  },
  {
    id: "prod-002",
    name: "Silk Charmeuse Pleated Midi Dress",
    slug: "silk-charmeuse-pleated-midi-dress",
    category: "Fashion & Apparel",
    categoryId: "cat-fashion",
    subcategory: "Women's Wear",
    store: "StyleHub",
    storeId: "store-stylehub",
    brand: "Aura Privé",
    price: 189.00,
    discountPercentage: 15,
    finalPrice: 160.65,
    stock: 28,
    rating: 4.9,
    reviewCount: 52,
    isAvailable: true,
    isFeatured: true,
    isTrending: true,
    isNewArrival: true,
    isFlashDeal: false,
    description: "Flowing silk charmeuse midi dress featuring an asymmetrical accordion pleated skirt, cinched waist belt, and elegant blouson sleeves.",
    images: [
      "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=800&q=80"
    ],
    tags: ["Silk", "Midi Dress", "Evening", "Pleated"],
    specifications: {
      "Material": "100% Mulberry Silk",
      "Length": "Midi (48 inches)",
      "Closure": "Concealed back zip",
      "Care": "Dry Clean",
      "Origin": "Portugal"
    }
  },
  {
    id: "prod-003",
    name: "Heavyweight Oversized Streetwear Hoodie",
    slug: "heavyweight-oversized-streetwear-hoodie",
    category: "Fashion & Apparel",
    categoryId: "cat-fashion",
    subcategory: "Men's Wear",
    store: "Urban Fashion",
    storeId: "store-urban-fashion",
    brand: "Metropolis Lab",
    price: 95.00,
    discountPercentage: 10,
    finalPrice: 85.50,
    stock: 80,
    rating: 4.7,
    reviewCount: 64,
    isAvailable: true,
    isFeatured: false,
    isTrending: true,
    isNewArrival: true,
    isFlashDeal: false,
    description: "500 GSM heavyweight brushed organic fleece hoodie with kangaroo pocket, ribbed cuffs, and drop-shoulder silhouette.",
    images: [
      "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1509967419530-da38b4704bc6?auto=format&fit=crop&w=800&q=80"
    ],
    tags: ["Streetwear", "Hoodie", "Oversized", "Organic Cotton"],
    specifications: {
      "Fabric Weight": "500 GSM Heavyweight Fleece",
      "Composition": "100% Organic Cotton",
      "Fit": "Relaxed Boxy",
      "Care": "Cold Machine Wash"
    }
  },
  {
    id: "prod-004",
    name: "Vintage Wash Japanese Selvedge Denim Jeans",
    slug: "vintage-wash-japanese-selvedge-denim-jeans",
    category: "Fashion & Apparel",
    categoryId: "cat-fashion",
    subcategory: "Denim Collection",
    store: "Urban Fashion",
    storeId: "store-urban-fashion",
    brand: "Kuroki Loom",
    price: 210.00,
    discountPercentage: 0,
    finalPrice: 210.00,
    stock: 35,
    rating: 4.9,
    reviewCount: 41,
    isAvailable: true,
    isFeatured: true,
    isTrending: false,
    isNewArrival: false,
    isFlashDeal: false,
    description: "14oz raw selvedge denim woven on shuttle looms in Okayama, Japan. Features red-line ID, chain-stitched hems and copper rivets.",
    images: [
      "https://images.unsplash.com/photo-1542272604-780c96856592?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=800&q=80"
    ],
    tags: ["Selvedge", "Denim", "Okayama", "Jeans"],
    specifications: {
      "Weight": "14 oz Red-Line Selvedge",
      "Weave": "Shuttle Loomed Twill",
      "Cut": "Straight Leg Tapered",
      "Hardware": "Solid Copper Rivets"
    }
  },
  {
    id: "prod-005",
    name: "Cashmere Turtleneck Sweater",
    slug: "cashmere-turtleneck-sweater",
    category: "Fashion & Apparel",
    categoryId: "cat-fashion",
    subcategory: "Winter Wear",
    store: "StyleHub",
    storeId: "store-stylehub",
    brand: "Nordic Atelier",
    price: 175.00,
    discountPercentage: 25,
    finalPrice: 131.25,
    stock: 50,
    rating: 4.8,
    reviewCount: 29,
    isAvailable: true,
    isFeatured: false,
    isTrending: true,
    isNewArrival: false,
    isFlashDeal: true,
    description: "100% grade-A Mongolian cashmere knitted into an ultra-soft, thermally insulating turtleneck sweater for all seasons.",
    images: [
      "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=800&q=80"
    ],
    tags: ["Cashmere", "Turtleneck", "Knitwear", "Winter"],
    specifications: {
      "Material": "100% Grade-A Mongolian Cashmere",
      "Yarn": "2-Ply 12-Gauge Knit",
      "Care": "Hand wash or Dry Clean"
    }
  },

  // ELECTRONICS & GADGETS (6-15)
  {
    id: "prod-006",
    name: "AeroPro Max Spatial ANC Wireless Headphones",
    slug: "aeropro-max-spatial-anc-wireless-headphones",
    category: "Electronics & Gadgets",
    categoryId: "cat-electronics",
    subcategory: "Audio & Headphones",
    store: "TechZone",
    storeId: "store-techzone",
    brand: "SonicWave",
    price: 349.99,
    discountPercentage: 15,
    finalPrice: 297.49,
    stock: 65,
    rating: 4.9,
    reviewCount: 145,
    isAvailable: true,
    isFeatured: true,
    isTrending: true,
    isNewArrival: true,
    isFlashDeal: true,
    description: "Studio-grade active noise cancellation, custom 40mm beryllium drivers, dynamic head tracking 3D audio, and 40-hour battery life.",
    images: [
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=800&q=80"
    ],
    tags: ["ANC", "Headphones", "Spatial Audio", "Bluetooth 5.3"],
    specifications: {
      "Driver Size": "40mm Beryllium Acoustical",
      "ANC Modes": "Hybrid 4-Mic Adaptive",
      "Battery Life": "40 Hours with ANC On",
      "Charging": "USB-C Quick Charge (10m = 5h playback)",
      "Codec Support": "LDAC, AAC, aptX Lossless"
    }
  },
  {
    id: "prod-007",
    name: "NovaBook Ultra 16-inch OLED Creator Laptop",
    slug: "novabook-ultra-16-inch-oled-creator-laptop",
    category: "Electronics & Gadgets",
    categoryId: "cat-electronics",
    subcategory: "Laptops & PCs",
    store: "TechZone",
    storeId: "store-techzone",
    brand: "NovaTech",
    price: 1899.00,
    discountPercentage: 10,
    finalPrice: 1709.10,
    stock: 22,
    rating: 4.9,
    reviewCount: 88,
    isAvailable: true,
    isFeatured: true,
    isTrending: true,
    isNewArrival: false,
    isFlashDeal: false,
    description: "4K 120Hz Lumina OLED display, Intel Core Ultra 9 processor, 32GB LPDDR5X RAM, 1TB NVMe PCIe 4.0 SSD, RTX 4070 GPU in CNC aluminum chassis.",
    images: [
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=80"
    ],
    tags: ["Laptop", "OLED", "RTX 4070", "Intel Core Ultra 9"],
    specifications: {
      "Display": "16-inch 4K 120Hz OLED (100% DCI-P3)",
      "Processor": "Intel Core Ultra 9 185H (16 Cores)",
      "Graphics": "NVIDIA GeForce RTX 4070 8GB GDDR6",
      "RAM": "32GB LPDDR5X 7467MHz",
      "Storage": "1TB M.2 PCIe 4.0 NVMe SSD",
      "Weight": "1.85 kg"
    }
  },
  {
    id: "prod-008",
    name: "Zenith Pro Flagship 5G Smartphone 256GB",
    slug: "zenith-pro-flagship-5g-smartphone-256gb",
    category: "Electronics & Gadgets",
    categoryId: "cat-electronics",
    subcategory: "Smartphones",
    store: "Smart Electronics",
    storeId: "store-smart-electronics",
    brand: "Zenith Mobile",
    price: 999.00,
    discountPercentage: 5,
    finalPrice: 949.05,
    stock: 40,
    rating: 4.8,
    reviewCount: 110,
    isAvailable: true,
    isFeatured: true,
    isTrending: true,
    isNewArrival: true,
    isFlashDeal: false,
    description: "6.8-inch Dynamic AMOLED 144Hz LTPO screen, 200MP OIS Periscope camera, Snapdragon 8 Gen 3, titanium alloy frame, and 5000mAh all-day battery.",
    images: [
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=800&q=80"
    ],
    tags: ["Smartphone", "5G", "200MP Camera", "Snapdragon 8 Gen 3"],
    specifications: {
      "Display": "6.8\" LTPO AMOLED 144Hz HDR10+",
      "Camera": "200MP Main + 50MP Periscope 5x + 12MP Ultra-wide",
      "Battery": "5,000 mAh with 80W Fast Charge",
      "Water Resistance": "IP68 Certified"
    }
  },
  {
    id: "prod-009",
    name: "Vantage Horizon Ultra Smartwatch with ECG",
    slug: "vantage-horizon-ultra-smartwatch-with-ecg",
    category: "Electronics & Gadgets",
    categoryId: "cat-electronics",
    subcategory: "Wearables",
    store: "Smart Electronics",
    storeId: "store-smart-electronics",
    brand: "Vantage Tech",
    price: 299.99,
    discountPercentage: 20,
    finalPrice: 239.99,
    stock: 55,
    rating: 4.7,
    reviewCount: 76,
    isAvailable: true,
    isFeatured: false,
    isTrending: true,
    isNewArrival: false,
    isFlashDeal: true,
    description: "Sapphire glass smartwatch with titanium case, continuous ECG heart monitoring, blood oxygen SpO2, sleep tracking, dual-frequency GPS, and 100m water resistance.",
    images: [
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=800&q=80"
    ],
    tags: ["Smartwatch", "ECG", "Titanium", "GPS"],
    specifications: {
      "Case Material": "Grade 5 Titanium",
      "Sensors": "ECG, Optical PPG, SpO2, Skin Temp, Barometer",
      "Battery": "Up to 14 Days Normal Usage",
      "Connectivity": "Bluetooth 5.3, Wi-Fi, NFC"
    }
  },
  {
    id: "prod-010",
    name: "Quantum 4K UHD Smart Home Cinema Projector",
    slug: "quantum-4k-uhd-smart-home-cinema-projector",
    category: "Electronics & Gadgets",
    categoryId: "cat-electronics",
    subcategory: "Smart Home",
    store: "TechZone",
    storeId: "store-techzone",
    brand: "OptiBeam",
    price: 1299.00,
    discountPercentage: 18,
    finalPrice: 1065.18,
    stock: 15,
    rating: 4.9,
    reviewCount: 42,
    isAvailable: true,
    isFeatured: true,
    isTrending: false,
    isNewArrival: false,
    isFlashDeal: false,
    description: "Triple-laser ultra-short throw projector casting up to 150-inch 4K HDR10+ visuals with integrated 60W Harman Kardon soundbar.",
    images: [
      "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?auto=format&fit=crop&w=800&q=80"
    ],
    tags: ["Projector", "4K Laser", "Home Theater", "Harman Kardon"],
    specifications: {
      "Brightness": "2,400 ISO Lumens",
      "Resolution": "True 4K UHD (3840 x 2160)",
      "Audio": "Harman Kardon 60W Dolby Atmos",
      "Lamp Life": "25,000 Hours Laser Diode"
    }
  },

  // GOURMET & GROCERY (11-18)
  {
    id: "prod-011",
    name: "Organic Single-Origin Cold-Pressed Extra Virgin Olive Oil 750ml",
    slug: "organic-cold-pressed-extra-virgin-olive-oil",
    category: "Gourmet & Grocery",
    categoryId: "cat-grocery",
    subcategory: "Organic Staples",
    store: "FreshMart Organic Supermarket",
    storeId: "store-freshmart",
    brand: "Tenuta Bella",
    price: 32.50,
    discountPercentage: 10,
    finalPrice: 29.25,
    stock: 120,
    rating: 4.9,
    reviewCount: 94,
    isAvailable: true,
    isFeatured: true,
    isTrending: false,
    isNewArrival: false,
    isFlashDeal: false,
    description: "Harvested from century-old olive groves in Tuscany, first cold-pressed within 4 hours of picking. Rich in polyphenols with peppery finish.",
    images: [
      "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=800&q=80"
    ],
    tags: ["Organic", "Olive Oil", "Tuscan", "Gourmet"],
    specifications: {
      "Volume": "750 ml Glass Bottle",
      "Acidity": "≤ 0.2% Extra Virgin",
      "Harvest": "Tuscany, Italy",
      "Certification": "EU Organic Certified"
    }
  },
  {
    id: "prod-012",
    name: "Artisan Aged 24-Month Parmigiano Reggiano PDO 500g",
    slug: "artisan-aged-24-month-parmigiano-reggiano",
    category: "Gourmet & Grocery",
    categoryId: "cat-grocery",
    subcategory: "Dairy & Bakery",
    store: "FreshMart Organic Supermarket",
    storeId: "store-freshmart",
    brand: "Caseificio Modena",
    price: 26.00,
    discountPercentage: 0,
    finalPrice: 26.00,
    stock: 75,
    rating: 5.0,
    reviewCount: 68,
    isAvailable: true,
    isFeatured: false,
    isTrending: true,
    isNewArrival: false,
    isFlashDeal: false,
    description: "Authentic PDO-certified Parmigiano Reggiano aged 24 months in Modena cellars. Delicately granular with complex nutty crystallization.",
    images: [
      "https://images.unsplash.com/photo-1452195100486-9cc805987862?auto=format&fit=crop&w=800&q=80"
    ],
    tags: ["Cheese", "Parmigiano", "PDO", "Gourmet"],
    specifications: {
      "Weight": "500g Vacuum Wedge",
      "Aging": "24 Months",
      "Region": "Emilia-Romagna, Italy"
    }
  },
  {
    id: "prod-013",
    name: "Single-Estate Ethiopian Yirgacheffe Specialty Coffee Beans 1kg",
    slug: "ethiopian-yirgacheffe-specialty-coffee-beans",
    category: "Gourmet & Grocery",
    categoryId: "cat-grocery",
    subcategory: "Snacks & Beverages",
    store: "FreshMart Organic Supermarket",
    storeId: "store-freshmart",
    brand: "Artisan Roastworks",
    price: 38.00,
    discountPercentage: 15,
    finalPrice: 32.30,
    stock: 90,
    rating: 4.9,
    reviewCount: 112,
    isAvailable: true,
    isFeatured: true,
    isTrending: true,
    isNewArrival: true,
    isFlashDeal: true,
    description: "Light-medium roasted whole bean Arabica coffee with delicate jasmine florals, bergamot citrus notes, and silky honey sweetness.",
    images: [
      "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&fit=crop&w=800&q=80"
    ],
    tags: ["Coffee", "Arabica", "Single Origin", "Yirgacheffe"],
    specifications: {
      "Altitude": "1,900 - 2,200m",
      "Process": "Washed",
      "Roast Profile": "Medium-Light Filter / Espresso",
      "Weight": "1 kg (2.2 lbs)"
    }
  },
  {
    id: "prod-014",
    name: "Raw Wildflower Organic Forest Honey 500g",
    slug: "raw-wildflower-organic-forest-honey",
    category: "Gourmet & Grocery",
    categoryId: "cat-grocery",
    subcategory: "Organic Staples",
    store: "FreshMart Organic Supermarket",
    storeId: "store-freshmart",
    brand: "Pure Hive",
    price: 18.50,
    discountPercentage: 0,
    finalPrice: 18.50,
    stock: 110,
    rating: 4.8,
    reviewCount: 54,
    isAvailable: true,
    isFeatured: false,
    isTrending: false,
    isNewArrival: false,
    isFlashDeal: false,
    description: "Unpasteurized, unheated wildflower honey harvested from pristine alpine meadows. Rich in active enzymes and live pollen.",
    images: [
      "https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&w=800&q=80"
    ],
    tags: ["Honey", "Raw", "Organic", "Pollen"],
    specifications: {
      "Weight": "500g Glass Jar",
      "Grade": "Grade A Raw Unfiltered",
      "Origin": "Black Forest, Germany"
    }
  },

  // FOOTWEAR & SHOES (15-22)
  {
    id: "prod-015",
    name: "HyperStride Pro Carbon Plate Marathon Running Shoes",
    slug: "hyperstride-pro-carbon-plate-marathon-running-shoes",
    category: "Footwear & Shoes",
    categoryId: "cat-footwear",
    subcategory: "Running Shoes",
    store: "FootWorld Athletics & Heritage",
    storeId: "store-footworld",
    brand: "Veloce Sport",
    price: 220.00,
    discountPercentage: 15,
    finalPrice: 187.00,
    stock: 45,
    rating: 4.9,
    reviewCount: 92,
    isAvailable: true,
    isFeatured: true,
    isTrending: true,
    isNewArrival: true,
    isFlashDeal: false,
    description: "Full-length curved carbon fiber propulsion plate sandwiched between dual-density supercritical nitrogen-infused foam for maximum energy return.",
    images: [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=800&q=80"
    ],
    tags: ["Marathon", "Running", "Carbon Plate", "Superfoam"],
    specifications: {
      "Plate": "Full-Length 3K Carbon Curve",
      "Drop": "8 mm Heel-to-Toe",
      "Weight": "195g (Men's Size 9)",
      "Upper": "Engineered Breathable Mesh"
    }
  },
  {
    id: "prod-016",
    name: "Handcrafted Goodyear-Welted Leather Oxford Shoes",
    slug: "handcrafted-goodyear-welted-leather-oxford-shoes",
    category: "Footwear & Shoes",
    categoryId: "cat-footwear",
    subcategory: "Formal Shoes",
    store: "FootWorld Athletics & Heritage",
    storeId: "store-footworld",
    brand: "Northampton & Sons",
    price: 295.00,
    discountPercentage: 20,
    finalPrice: 236.00,
    stock: 30,
    rating: 4.9,
    reviewCount: 47,
    isAvailable: true,
    isFeatured: true,
    isTrending: false,
    isNewArrival: false,
    isFlashDeal: true,
    description: "Full-grain French calfskin leather constructed with traditional 360-degree Goodyear welt, oak-bark tanned leather soles, and cork footbed.",
    images: [
      "https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1533867617858-e7b97e060509?auto=format&fit=crop&w=800&q=80"
    ],
    tags: ["Oxfords", "Goodyear Welt", "Formal", "Calfskin"],
    specifications: {
      "Leather": "Full-Grain French Box Calf",
      "Construction": "Goodyear Welted",
      "Sole": "Oak Bark Tanned Leather",
      "Lining": "Full Glove Leather"
    }
  },
  {
    id: "prod-017",
    name: "Urban Minimalist Low-Top Leather Sneakers",
    slug: "urban-minimalist-low-top-leather-sneakers",
    category: "Footwear & Shoes",
    categoryId: "cat-footwear",
    subcategory: "Sneakers",
    store: "FootWorld Athletics & Heritage",
    storeId: "store-footworld",
    brand: "Monochrome Atelier",
    price: 155.00,
    discountPercentage: 0,
    finalPrice: 155.00,
    stock: 60,
    rating: 4.7,
    reviewCount: 78,
    isAvailable: true,
    isFeatured: false,
    isTrending: true,
    isNewArrival: false,
    isFlashDeal: false,
    description: "Sleek monochromatic clean-lined sneakers crafted from butter-soft Italian nappa leather with Margom vulcanized rubber cupsole.",
    images: [
      "https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&w=800&q=80"
    ],
    tags: ["Sneakers", "Minimalist", "Nappa Leather", "Margom"],
    specifications: {
      "Upper": "Italian Nappa Leather",
      "Sole": "Margom Italian Rubber",
      "Insole": "Removable Memory Foam Footbed"
    }
  },

  // BEAUTY & PERSONAL CARE (23-30)
  {
    id: "prod-018",
    name: "Advanced Hyaluronic & Multi-Peptide Renewal Serum 50ml",
    slug: "advanced-hyaluronic-multi-peptide-renewal-serum",
    category: "Beauty & Personal Care",
    categoryId: "cat-beauty",
    subcategory: "Skincare Serums",
    store: "Beauty Palace",
    storeId: "store-beauty-palace",
    brand: "Luminescence Lab",
    price: 78.00,
    discountPercentage: 25,
    finalPrice: 58.50,
    stock: 95,
    rating: 4.9,
    reviewCount: 160,
    isAvailable: true,
    isFeatured: true,
    isTrending: true,
    isNewArrival: false,
    isFlashDeal: true,
    description: "Formulated with 5 molecular weights of hyaluronic acid, matrixyl 3000 peptides, and niacinamide to dramatically boost collagen and hydration.",
    images: [
      "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1608248597359-0020141dc41c?auto=format&fit=crop&w=800&q=80"
    ],
    tags: ["Skincare", "Hyaluronic Acid", "Peptides", "Anti-Aging"],
    specifications: {
      "Volume": "50 ml Dropper Bottle",
      "Skin Type": "All Skin Types / Sensitive Safe",
      "Key Actives": "Multi-Weight HA, Matrixyl 3000, 5% Niacinamide",
      "Formula": "100% Fragrance-Free, Vegan, Cruelty-Free"
    }
  },
  {
    id: "prod-019",
    name: "Maison De Grasse Santal & Bergamot Eau De Parfum 100ml",
    slug: "maison-de-grasse-santal-bergamot-eau-de-parfum",
    category: "Beauty & Personal Care",
    categoryId: "cat-beauty",
    subcategory: "Luxury Perfumes",
    store: "Beauty Palace",
    storeId: "store-beauty-palace",
    brand: "Maison De Grasse",
    price: 165.00,
    discountPercentage: 10,
    finalPrice: 148.50,
    stock: 40,
    rating: 4.9,
    reviewCount: 88,
    isAvailable: true,
    isFeatured: true,
    isTrending: true,
    isNewArrival: true,
    isFlashDeal: false,
    description: "An intoxicating blend of creamy Australian sandalwood, Calabrian bergamot, cardamom spice, cedarwood, and delicate iris petals.",
    images: [
      "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1547887537-6158d64c35b3?auto=format&fit=crop&w=800&q=80"
    ],
    tags: ["Perfume", "Santal", "Bergamot", "Eau De Parfum"],
    specifications: {
      "Concentration": "Eau De Parfum (22% Oil Concentration)",
      "Top Notes": "Calabrian Bergamot, Cardamom, Violet Leaf",
      "Heart Notes": "Iris, Papyrus, Ambergris Accord",
      "Base Notes": "Australian Sandalwood, Cedarwood, Leather",
      "Volume": "100 ml / 3.4 fl. oz."
    }
  },
  {
    id: "prod-020",
    name: "Pure Japanese Camellia Botanical Hair Oil 100ml",
    slug: "pure-japanese-camellia-botanical-hair-oil",
    category: "Beauty & Personal Care",
    categoryId: "cat-beauty",
    subcategory: "Hair Treatments",
    store: "Beauty Palace",
    storeId: "store-beauty-palace",
    brand: "Kyoto Botanics",
    price: 42.00,
    discountPercentage: 0,
    finalPrice: 42.00,
    stock: 70,
    rating: 4.8,
    reviewCount: 65,
    isAvailable: true,
    isFeatured: false,
    isTrending: false,
    isNewArrival: false,
    isFlashDeal: false,
    description: "Cold-pressed Camellia Japonica seed oil infused with squalane and vitamin E to tame frizz, seal split ends, and deliver mirror-like shine.",
    images: [
      "https://images.unsplash.com/photo-1608248597359-0020141dc41c?auto=format&fit=crop&w=800&q=80"
    ],
    tags: ["Haircare", "Camellia Oil", "Frizz Control", "Gloss"],
    specifications: {
      "Volume": "100 ml",
      "Key Ingredients": "Camellia Seed Oil, Plant Squalane, Vitamin E",
      "Usage": "Pre-shampoo treatment or finishing serum"
    }
  },

  // COSMETICS & MAKEUP (31-36)
  {
    id: "prod-021",
    name: "Velvet Matte Velvet Touch 12-Shade Eyeshadow Palette",
    slug: "velvet-matte-12-shade-eyeshadow-palette",
    category: "Cosmetics & Makeup",
    categoryId: "cat-cosmetics",
    subcategory: "Eye Shadow Palettes",
    store: "Beauty Palace",
    storeId: "store-beauty-palace",
    brand: "Studio Prism",
    price: 54.00,
    discountPercentage: 20,
    finalPrice: 43.20,
    stock: 55,
    rating: 4.8,
    reviewCount: 73,
    isAvailable: true,
    isFeatured: true,
    isTrending: true,
    isNewArrival: false,
    isFlashDeal: true,
    description: "12 intensely pigmented buttery matte and metallic shimmer shades ranging from warm terracotta to champagne shimmer.",
    images: [
      "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=800&q=80"
    ],
    tags: ["Eyeshadow", "Makeup Palette", "Pigmented", "Matte"],
    specifications: {
      "Shades": "12 Multi-Finish Powders",
      "Finish": "6 Ultra-Mattes, 4 Duo-Chromes, 2 Foil Metallics",
      "Cruelty-Free": "PETA Certified Cruelty-Free"
    }
  },
  {
    id: "prod-022",
    name: "Hydra-Luxe Weightless Satin Finish Foundation SPF 25",
    slug: "hydra-luxe-weightless-satin-finish-foundation",
    category: "Cosmetics & Makeup",
    categoryId: "cat-cosmetics",
    subcategory: "Foundations",
    store: "Beauty Palace",
    storeId: "store-beauty-palace",
    brand: "Luminescence Lab",
    price: 48.00,
    discountPercentage: 0,
    finalPrice: 48.00,
    stock: 85,
    rating: 4.7,
    reviewCount: 96,
    isAvailable: true,
    isFeatured: false,
    isTrending: true,
    isNewArrival: true,
    isFlashDeal: false,
    description: "Medium-to-full buildable coverage liquid foundation infused with hyaluronic acid, delivering a second-skin satin glow lasting 16 hours.",
    images: [
      "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=80"
    ],
    tags: ["Foundation", "Satin Finish", "SPF 25", "Longwear"],
    specifications: {
      "Volume": "30 ml Glass Pump Bottle",
      "Coverage": "Medium-to-Full Buildable",
      "SPF": "25 Mineral Protection"
    }
  },

  // HOME & FURNITURE (37-45)
  {
    id: "prod-023",
    name: "Nordic Minimalist Ergonomic Lounge Chair with Ottoman",
    slug: "nordic-minimalist-ergonomic-lounge-chair",
    category: "Home & Furniture",
    categoryId: "cat-home",
    subcategory: "Living Room",
    store: "HomeStyle Living & Design",
    storeId: "store-homestyle",
    brand: "Stockholm Woodcraft",
    price: 649.00,
    discountPercentage: 15,
    finalPrice: 551.65,
    stock: 18,
    rating: 4.9,
    reviewCount: 37,
    isAvailable: true,
    isFeatured: true,
    isTrending: true,
    isNewArrival: false,
    isFlashDeal: false,
    description: "Bentwood walnut frame upholstered in premium textured boucle fabric, engineered for spine posture support with 360-degree swivel.",
    images: [
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=800&q=80"
    ],
    tags: ["Chair", "Boucle", "Walnut", "Ergonomic", "Nordic"],
    specifications: {
      "Frame": "FSC-Certified Solid Walnut Ply",
      "Upholstery": "High-Durability Wool Boucle (50,000 Rubs)",
      "Dimensions": "Chair: 85x82x90cm / Ottoman: 60x45x42cm",
      "Weight Capacity": "180 kg"
    }
  },
  {
    id: "prod-024",
    name: "Solid Oak Floating Desk with Cable Concealment",
    slug: "solid-oak-floating-desk-with-cable-concealment",
    category: "Home & Furniture",
    categoryId: "cat-home",
    subcategory: "Ergonomic Chairs",
    store: "HomeStyle Living & Design",
    storeId: "store-homestyle",
    brand: "Stockholm Woodcraft",
    price: 420.00,
    discountPercentage: 10,
    finalPrice: 378.00,
    stock: 25,
    rating: 4.8,
    reviewCount: 28,
    isAvailable: true,
    isFeatured: false,
    isTrending: false,
    isNewArrival: true,
    isFlashDeal: false,
    description: "Minimalist European white oak work desk featuring integrated magnetic power strips, felt drawer organizers, and beveled chamfer edges.",
    images: [
      "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&w=800&q=80"
    ],
    tags: ["Desk", "Oak", "Office", "Minimalist"],
    specifications: {
      "Material": "Solid European White Oak",
      "Dimensions": "140 cm (W) x 65 cm (D) x 75 cm (H)",
      "Finish": "Matte UV Hardwax Oil"
    }
  },
  {
    id: "prod-025",
    name: "Modern Brass & Hand-Blown Opal Glass Pendant Chandelier",
    slug: "modern-brass-hand-blown-opal-glass-pendant-chandelier",
    category: "Home & Furniture",
    categoryId: "cat-home",
    subcategory: "Lighting & Lamps",
    store: "HomeStyle Living & Design",
    storeId: "store-homestyle",
    brand: "Lumen Studio",
    price: 280.00,
    discountPercentage: 20,
    finalPrice: 224.00,
    stock: 20,
    rating: 4.9,
    reviewCount: 31,
    isAvailable: true,
    isFeatured: true,
    isTrending: false,
    isNewArrival: false,
    isFlashDeal: true,
    description: "Sculptural brushed satin brass arm chandelier holding five hand-blown frosted opal globes that emit a warm, glare-free ambient glow.",
    images: [
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=80"
    ],
    tags: ["Chandelier", "Brass", "Pendant Light", "Modern"],
    specifications: {
      "Finish": "Brushed Satin Brass",
      "Globes": "5x Triplex Opal Glass (E26 Base Dimmable)",
      "Ceiling Drop": "Adjustable 60 cm to 150 cm"
    }
  },

  // SPORTS & FITNESS (46-55)
  {
    id: "prod-026",
    name: "Apex Adjustable Smart Dumbbells Set (5-52.5 lbs)",
    slug: "apex-adjustable-smart-dumbbells-set",
    category: "Sports & Fitness",
    categoryId: "cat-sports",
    subcategory: "Gym Weights",
    store: "Sports Arena Performance Hub",
    storeId: "store-sports-arena",
    brand: "Apex Strength",
    price: 389.00,
    discountPercentage: 20,
    finalPrice: 311.20,
    stock: 35,
    rating: 4.9,
    reviewCount: 104,
    isAvailable: true,
    isFeatured: true,
    isTrending: true,
    isNewArrival: false,
    isFlashDeal: true,
    description: "Quick-dial selector system replaces 15 sets of weights in one compact footprint. Integrated Bluetooth reps and cadence sensor.",
    images: [
      "https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?auto=format&fit=crop&w=800&q=80"
    ],
    tags: ["Dumbbells", "Strength", "Home Gym", "Smart Weight"],
    specifications: {
      "Weight Range": "5 to 52.5 lbs (2.3 to 24 kg) per dumbbell",
      "Increments": "2.5 lb micro-adjustments",
      "Plates": "Laser-Cut Cast Iron with Thermoplastic Coating"
    }
  },
  {
    id: "prod-027",
    name: "Eco-Natural Tree Rubber Alignment Yoga Mat 5mm",
    slug: "eco-natural-tree-rubber-alignment-yoga-mat",
    category: "Sports & Fitness",
    categoryId: "cat-sports",
    subcategory: "Yoga Mats",
    store: "Sports Arena Performance Hub",
    storeId: "store-sports-arena",
    brand: "PranaFlow",
    price: 75.00,
    discountPercentage: 0,
    finalPrice: 75.00,
    stock: 80,
    rating: 4.8,
    reviewCount: 62,
    isAvailable: true,
    isFeatured: false,
    isTrending: true,
    isNewArrival: true,
    isFlashDeal: false,
    description: "100% biodegradable sustainably harvested natural tree rubber with laser-etched anatomical alignment grid and wet-grip surface.",
    images: [
      "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?auto=format&fit=crop&w=800&q=80"
    ],
    tags: ["Yoga Mat", "Tree Rubber", "Alignment", "Non-Slip"],
    specifications: {
      "Thickness": "5 mm High-Density Cushioning",
      "Dimensions": "185 cm x 68 cm (Extra Wide)",
      "Material": "Non-Toxic Natural Rubber + Polyurethane Top"
    }
  },

  // BOOKS & STATIONERY (56-63)
  {
    id: "prod-028",
    name: "Principles of Architecture & Urban Design (Hardcover Collector's Edition)",
    slug: "principles-of-architecture-and-urban-design",
    category: "Books & Stationery",
    categoryId: "cat-books",
    subcategory: "Art & Design",
    store: "BookWorld & Reading Lounge",
    storeId: "store-bookworld",
    brand: "Phaidon Press",
    price: 65.00,
    discountPercentage: 15,
    finalPrice: 55.25,
    stock: 40,
    rating: 4.9,
    reviewCount: 45,
    isAvailable: true,
    isFeatured: true,
    isTrending: false,
    isNewArrival: false,
    isFlashDeal: false,
    description: "A monumental 450-page compendium exploring modern structural design, bio-climatic skyscrapers, and future city topologies with 500+ full-color blueprints.",
    images: [
      "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=800&q=80"
    ],
    tags: ["Architecture", "Hardcover", "Design", "Collector"],
    specifications: {
      "Format": "Cloth-Bound Hardcover with Foil Stamping",
      "Pages": "456 Full-Color Heavy Matte Stock",
      "Dimensions": "26 x 32 cm Coffee Table Format"
    }
  },
  {
    id: "prod-029",
    name: "Handcrafted Solid Brass Rollerball Pen & Leather Case",
    slug: "handcrafted-solid-brass-rollerball-pen",
    category: "Books & Stationery",
    categoryId: "cat-books",
    subcategory: "Luxury Stationery",
    store: "BookWorld & Reading Lounge",
    storeId: "store-bookworld",
    brand: "Kaweco & Meister",
    price: 85.00,
    discountPercentage: 0,
    finalPrice: 85.00,
    stock: 50,
    rating: 4.9,
    reviewCount: 39,
    isAvailable: true,
    isFeatured: false,
    isTrending: true,
    isNewArrival: true,
    isFlashDeal: false,
    description: "Machined from raw solid brass that develops a rich individual patina over time. Balanced weight distribution with Schmidt ceramic refill.",
    images: [
      "https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?auto=format&fit=crop&w=800&q=80"
    ],
    tags: ["Brass Pen", "Stationery", "Luxury Pen", "Schmidt Refill"],
    specifications: {
      "Body": "Solid Untreated Raw Brass",
      "Refill": "Schmidt 5888 Ceramic Safety Refill (0.7mm)",
      "Pouch": "Vegetable-Tanned Italian Leather"
    }
  },

  // TOYS & GAMING (64-70)
  {
    id: "prod-030",
    name: "Space Exploration Heavy Rocket Launch System (1,850 Pcs)",
    slug: "space-exploration-heavy-rocket-launch-system",
    category: "Toys & Gaming",
    categoryId: "cat-toys",
    subcategory: "Building Blocks",
    store: "Kids Planet & Toy Kingdom",
    storeId: "store-kids-planet",
    brand: "CosmoBlocks",
    price: 139.99,
    discountPercentage: 10,
    finalPrice: 125.99,
    stock: 35,
    rating: 4.9,
    reviewCount: 56,
    isAvailable: true,
    isFeatured: true,
    isTrending: true,
    isNewArrival: true,
    isFlashDeal: false,
    description: "Detailed 1:110 scale orbital rocket launch tower with multistage separation, lunar rover capsule, and mini astronaut figures.",
    images: [
      "https://images.unsplash.com/photo-1585366119957-e9730b6d0f60?auto=format&fit=crop&w=800&q=80"
    ],
    tags: ["Building Blocks", "Space Rocket", "STEM", "Model Kit"],
    specifications: {
      "Piece Count": "1,850 Precision Snap-Fit Bricks",
      "Model Height": "100 cm (3.28 ft)",
      "Age Range": "12+ and Adult Builders"
    }
  },

  // FINE JEWELLERY (71-78)
  {
    id: "prod-031",
    name: "18K Yellow Gold Solitaire Diamond Pendant Necklace (0.75ct)",
    slug: "18k-gold-solitaire-diamond-pendant-necklace",
    category: "Fine Jewellery",
    categoryId: "cat-jewellery",
    subcategory: "Diamond Rings",
    store: "Jewel House Haute Joaillerie",
    storeId: "store-jewel-house",
    brand: "Jewel House Bespoke",
    price: 1850.00,
    discountPercentage: 10,
    finalPrice: 1665.00,
    stock: 12,
    rating: 5.0,
    reviewCount: 24,
    isAvailable: true,
    isFeatured: true,
    isTrending: true,
    isNewArrival: false,
    isFlashDeal: false,
    description: "GIA-certified 0.75 carat round brilliant diamond (F color, VVS1 clarity) bezel-set in hand-polished 18-karat yellow gold cable chain.",
    images: [
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=800&q=80"
    ],
    tags: ["Diamond", "18K Gold", "Pendant", "GIA Certified"],
    specifications: {
      "Stone": "0.75 Carat Round Brilliant Diamond (F / VVS1 / Ideal Cut)",
      "Metal": "Solid 18K Yellow Gold (Hallmarked)",
      "Chain": "16-18 inch adjustable diamond-cut cable chain",
      "Certification": "GIA Dossier Certificate Included"
    }
  },
  {
    id: "prod-032",
    name: "Platinum Eternity Pavé Diamond Ring Band",
    slug: "platinum-eternity-pave-diamond-ring-band",
    category: "Fine Jewellery",
    categoryId: "cat-jewellery",
    subcategory: "Diamond Rings",
    store: "Jewel House Haute Joaillerie",
    storeId: "store-jewel-house",
    brand: "Jewel House Bespoke",
    price: 1200.00,
    discountPercentage: 15,
    finalPrice: 1020.00,
    stock: 15,
    rating: 4.9,
    reviewCount: 31,
    isAvailable: true,
    isFeatured: true,
    isTrending: false,
    isNewArrival: true,
    isFlashDeal: true,
    description: "Continuous micro-pavé band set with 1.20 total carat weight of sparkling natural diamonds in high-polish 950 pure platinum.",
    images: [
      "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=800&q=80"
    ],
    tags: ["Ring", "Platinum", "Eternity Band", "Pavé Diamond"],
    specifications: {
      "Total Carat Weight": "1.20 ctw (G-H Color, VS Clarity)",
      "Metal": "950 Solid Platinum",
      "Setting": "Micro-Prong Hand Set"
    }
  },

  // LUXURY WATCHES (79-85)
  {
    id: "prod-033",
    name: "AeroChron Automatic Swiss Chronograph Watch",
    slug: "aerochron-automatic-swiss-chronograph-watch",
    category: "Luxury Watches",
    categoryId: "cat-watches",
    subcategory: "Automatic Watches",
    store: "Smart Electronics",
    storeId: "store-smart-electronics",
    brand: "Vanguard Geneve",
    price: 1450.00,
    discountPercentage: 12,
    finalPrice: 1276.00,
    stock: 16,
    rating: 4.9,
    reviewCount: 48,
    isAvailable: true,
    isFeatured: true,
    isTrending: true,
    isNewArrival: false,
    isFlashDeal: false,
    description: "Swiss ETA Valjoux 7750 automatic movement with 48h power reserve, sapphire crystal caseback, sunburst ceramic bezel, and 200m water resistance.",
    images: [
      "https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=800&q=80"
    ],
    tags: ["Swiss Watch", "Automatic", "Chronograph", "Ceramic"],
    specifications: {
      "Movement": "Swiss Automatic Calibre 7750 (28,800 vph)",
      "Case": "316L Surgical Stainless Steel 41mm",
      "Glass": "Double-Domed Anti-Reflective Sapphire",
      "Water Resistance": "20 ATM / 200 Meters"
    }
  },

  // FASHION ACCESSORIES & BAGS (86-93)
  {
    id: "prod-034",
    name: "Full-Grain Italian Leather Executive Laptop Briefcase",
    slug: "full-grain-leather-executive-laptop-briefcase",
    category: "Bags & Luggage",
    categoryId: "cat-bags",
    subcategory: "Laptop Backpacks",
    store: "Urban Fashion",
    storeId: "store-urban-fashion",
    brand: "Bellagio Pelletteria",
    price: 310.00,
    discountPercentage: 20,
    finalPrice: 248.00,
    stock: 25,
    rating: 4.9,
    reviewCount: 52,
    isAvailable: true,
    isFeatured: true,
    isTrending: true,
    isNewArrival: false,
    isFlashDeal: true,
    description: "Handcrafted in Florence from vegetable-tanned full-grain vacchetta leather. Features padded compartment for up to 16-inch laptops and brass hardware.",
    images: [
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=800&q=80"
    ],
    tags: ["Briefcase", "Leather", "Laptop Bag", "Italian"],
    specifications: {
      "Material": "100% Vegetable-Tanned Tuscan Leather",
      "Compatibility": "Fits 16\" MacBook Pro & Tablets",
      "Hardware": "Solid Brushed Brass YKK Excella Zippers"
    }
  },
  {
    id: "prod-035",
    name: "Titanium Polarized Aviator Sunglasses",
    slug: "titanium-polarized-aviator-sunglasses",
    category: "Fashion Accessories",
    categoryId: "cat-accessories",
    subcategory: "Sunglasses",
    store: "Urban Fashion",
    storeId: "store-urban-fashion",
    brand: "Solarium Optics",
    price: 185.00,
    discountPercentage: 15,
    finalPrice: 157.25,
    stock: 45,
    rating: 4.8,
    reviewCount: 61,
    isAvailable: true,
    isFeatured: false,
    isTrending: true,
    isNewArrival: true,
    isFlashDeal: false,
    description: "Ultra-lightweight Japanese beta-titanium frame weighing just 14 grams, equipped with mineral glass polarized lenses with 100% UV400 shield.",
    images: [
      "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=800&q=80"
    ],
    tags: ["Sunglasses", "Titanium", "Polarized", "UV400"],
    specifications: {
      "Frame": "Japanese Beta-Titanium (14g)",
      "Lens": "Category 3 Hydrophobic Mineral Glass",
      "Protection": "100% UVA/UVB / Polarized Anti-Glare"
    }
  },

  // FOOD COURT & RESTAURANTS (94-100+)
  {
    id: "prod-036",
    name: "Artisanal Black Truffle & Porcini Tagliatelle (Fresh Kit)",
    slug: "black-truffle-porcini-tagliatelle-fresh-kit",
    category: "Food & Restaurants",
    categoryId: "cat-food",
    subcategory: "Italian Kitchen",
    store: "Grand Italian Trattoria & Bistro",
    storeId: "store-gourmet-bistro",
    brand: "Chef Matteo Rossi",
    price: 24.50,
    discountPercentage: 0,
    finalPrice: 24.50,
    stock: 40,
    rating: 4.9,
    reviewCount: 120,
    isAvailable: true,
    isFeatured: true,
    isTrending: true,
    isNewArrival: false,
    isFlashDeal: false,
    description: "Handmade egg tagliatelle noodles, Umbrian black summer truffle butter sauce, wild porcini mushrooms, and 24-month aged Parmigiano shavings.",
    images: [
      "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80"
    ],
    tags: ["Pasta", "Truffle", "Gourmet Meal", "Fresh Italian"],
    specifications: {
      "Portion": "Serves 2 Persons",
      "Prep Time": "6 Minutes (Ready to Cook / Dine-in)",
      "Allergens": "Wheat, Egg, Dairy"
    }
  },
  {
    id: "prod-037",
    name: "Neapolitan Wood-Fired Margherita D.O.C. Pizza",
    slug: "neapolitan-wood-fired-margherita-doc-pizza",
    category: "Food & Restaurants",
    categoryId: "cat-food",
    subcategory: "Italian Kitchen",
    store: "Grand Italian Trattoria & Bistro",
    storeId: "store-gourmet-bistro",
    brand: "Chef Matteo Rossi",
    price: 18.00,
    discountPercentage: 10,
    finalPrice: 16.20,
    stock: 80,
    rating: 4.9,
    reviewCount: 230,
    isAvailable: true,
    isFeatured: true,
    isTrending: true,
    isNewArrival: false,
    isFlashDeal: true,
    description: "48-hour fermented sourdough crust baked at 900°F with San Marzano tomatoes, fresh buffalo mozzarella from Campania, fresh basil and EVOO.",
    images: [
      "https://images.unsplash.com/photo-1604382355076-af4b0eb60143?auto=format&fit=crop&w=800&q=80"
    ],
    tags: ["Pizza", "Woodfire", "Margherita", "Italian"],
    specifications: {
      "Size": "12-Inch Hand-Stretched",
      "Crust": "48-Hour Cold Fermented Sourdough",
      "Cheese": "Fresh Mozzarella di Bufala Campana PDO"
    }
  },

  // HEALTH & WELLNESS (101-105)
  {
    id: "prod-038",
    name: "Liposomal Vitamin C + Zinc Immunity Shield 60 Capsules",
    slug: "liposomal-vitamin-c-zinc-immunity-shield",
    category: "Health & Wellness",
    categoryId: "cat-health",
    subcategory: "Immunity Boosters",
    store: "Zen Health & Wellness Pharmacy",
    storeId: "store-zen-wellness",
    brand: "Zenith BioNutra",
    price: 34.00,
    discountPercentage: 15,
    finalPrice: 28.90,
    stock: 110,
    rating: 4.8,
    reviewCount: 82,
    isAvailable: true,
    isFeatured: true,
    isTrending: false,
    isNewArrival: true,
    isFlashDeal: false,
    description: "High-absorption liposomal technology encapsulates 1000mg pure ascorbic acid with bioavailable zinc bisglycinate for maximum cellular uptake.",
    images: [
      "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=800&q=80"
    ],
    tags: ["Vitamin C", "Immunity", "Liposomal", "Supplements"],
    specifications: {
      "Count": "60 Vegan Delayed-Release Capsules",
      "Dosage": "1,000mg Liposomal Vitamin C + 15mg Zinc",
      "Purity": "Third-Party Tested, Non-GMO, Gluten-Free"
    }
  },
  {
    id: "prod-039",
    name: "Organic Ceremonial Grade Uji Matcha Green Tea 100g",
    slug: "organic-ceremonial-grade-uji-matcha-green-tea",
    category: "Health & Wellness",
    categoryId: "cat-health",
    subcategory: "Herbal Infusions",
    store: "Zen Health & Wellness Pharmacy",
    storeId: "store-zen-wellness",
    brand: "Kyoto Botanics",
    price: 45.00,
    discountPercentage: 10,
    finalPrice: 40.50,
    stock: 65,
    rating: 5.0,
    reviewCount: 95,
    isAvailable: true,
    isFeatured: true,
    isTrending: true,
    isNewArrival: false,
    isFlashDeal: true,
    description: "First harvest shade-grown green tea leaves stone-ground in Uji, Kyoto. Vibrant emerald color with rich umami flavor and zero bitterness.",
    images: [
      "https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=800&q=80"
    ],
    tags: ["Matcha", "Ceremonial", "Kyoto", "Antioxidants"],
    specifications: {
      "Weight": "100g Nitrogen-Flushed Tin",
      "Origin": "Uji, Kyoto Prefecture, Japan",
      "Grade": "Pinnacle Ceremonial First Flush"
    }
  },
  {
    id: "prod-040",
    name: "HydroActive Smart Hydration Flask with UV Self-Cleaning",
    slug: "hydroactive-smart-hydration-flask-uv",
    category: "Sports & Fitness",
    categoryId: "cat-sports",
    subcategory: "Outdoor & Camping",
    store: "Sports Arena Performance Hub",
    storeId: "store-sports-arena",
    brand: "HydroVibe",
    price: 68.00,
    discountPercentage: 20,
    finalPrice: 54.40,
    stock: 75,
    rating: 4.7,
    reviewCount: 68,
    isAvailable: true,
    isFeatured: false,
    isTrending: true,
    isNewArrival: false,
    isFlashDeal: false,
    description: "Double-walled vacuum insulated bottle with built-in 280nm UV-C LED cap that purifies water and sanitizes inner walls in 60 seconds.",
    images: [
      "https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=800&q=80"
    ],
    tags: ["Water Bottle", "Smart Flask", "UV Purifier", "Insulated"],
    specifications: {
      "Capacity": "750 ml (25 oz)",
      "Insulation": "24h Cold / 12h Hot",
      "UV-C Cycle": "Self-cleans every 2 hours"
    }
  }
];

// Helper to generate a full catalog of 100+ items by expanding product variations
export function getAllProducts() {
  const categoriesList = [
    "Fashion & Apparel", "Electronics & Gadgets", "Gourmet & Grocery", "Footwear & Shoes",
    "Beauty & Personal Care", "Cosmetics & Makeup", "Home & Furniture", "Sports & Fitness",
    "Books & Stationery", "Toys & Gaming", "Fine Jewellery", "Luxury Watches",
    "Fashion Accessories", "Bags & Luggage", "Food & Restaurants", "Health & Wellness"
  ];
  
  const additionalItems = [];
  const baseCount = initialProducts.length;
  
  for (let i = baseCount + 1; i <= 108; i++) {
    const categoryName = categoriesList[i % categoriesList.length];
    const catId = `cat-${categoryName.toLowerCase().split(' ')[0]}`;
    const price = Math.floor(25 + (i * 13.7) % 450) + 0.99;
    const discount = (i % 3 === 0) ? 15 : (i % 4 === 0) ? 25 : 0;
    const finalPrice = discount > 0 ? parseFloat((price * (1 - discount / 100)).toFixed(2)) : price;
    
    additionalItems.push({
      id: `prod-${String(i).padStart(3, '0')}`,
      name: `Premium ${categoryName.split('&')[0].trim()} Elite Edition Series ${i}`,
      slug: `premium-${categoryName.toLowerCase().replace(/[^a-z0-9]/g, '-')}-series-${i}`,
      category: categoryName,
      categoryId: catId,
      subcategory: "Special Edition",
      store: i % 2 === 0 ? "TechZone" : i % 3 === 0 ? "Urban Fashion" : "FreshMart Organic Supermarket",
      storeId: i % 2 === 0 ? "store-techzone" : i % 3 === 0 ? "store-urban-fashion" : "store-freshmart",
      brand: `EliteMall Co. ${i % 7}`,
      price: price,
      discountPercentage: discount,
      finalPrice: finalPrice,
      stock: Math.floor(15 + (i * 7) % 85),
      rating: parseFloat((4.2 + (i % 8) * 0.1).toFixed(1)),
      reviewCount: Math.floor(12 + (i * 9) % 150),
      isAvailable: true,
      isFeatured: i % 5 === 0,
      isTrending: i % 3 === 0,
      isNewArrival: i % 4 === 0,
      isFlashDeal: discount > 15,
      description: `Designed for luxury performance and durability, this smart mall collection item features premium certified materials and refined craftsmanship.`,
      images: [
        initialProducts[(i - 1) % initialProducts.length].images[0]
      ],
      tags: ["Trending", "SmartMall Pick", "Certified Quality", categoryName.split(' ')[0]],
      specifications: {
        "Edition": `Pro Release v${i % 10 + 1}.0`,
        "Warranty": "2-Year SmartMall Extended Guarantee",
        "Condition": "Brand New Factory Sealed",
        "Availability": "Ready for Mall In-Store Pickup & Express Delivery"
      }
    });
  }
  
  return [...initialProducts, ...additionalItems];
}
