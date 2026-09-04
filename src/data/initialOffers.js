export const initialOffers = [
  {
    id: "off-001",
    title: "Mega Autumn Flash Sale — Up to 50% Off",
    slug: "mega-autumn-flash-sale",
    category: "Mall Wide",
    discountTag: "50% OFF",
    discountPercentage: 50,
    store: "All Mall Stores",
    storeId: "all",
    banner: "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&w=800&q=80",
    description: "Exclusive 48-hour flash discounts on top electronics, designer streetwear, fragrance gift sets, and fine jewellery.",
    validUntil: "2024-10-15",
    type: "Flash Deal",
    code: "FLASH50",
    isFeatured: true
  },
  {
    id: "off-002",
    title: "TechZone Weekend Sound & Vision Fiesta",
    slug: "techzone-sound-vision-fiesta",
    category: "Electronics",
    discountTag: "30% OFF",
    discountPercentage: 30,
    store: "TechZone",
    storeId: "store-techzone",
    banner: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80",
    description: "Upgrade your acoustics and home theater with 30% instant rebate on spatial audio headphones and 4K laser projectors.",
    validUntil: "2024-09-30",
    type: "Weekend Offer",
    code: "TECH30",
    isFeatured: true
  },
  {
    id: "off-003",
    title: "Urban Fashion Haute Autumn Wardrobe Upgrade",
    slug: "urban-fashion-autumn-wardrobe",
    category: "Fashion",
    discountTag: "BUY 1 GET 1 50% OFF",
    discountPercentage: 25,
    store: "Urban Fashion",
    storeId: "store-urban-fashion",
    banner: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=800&q=80",
    description: "Buy any luxury blazer or wool knitwear and receive 50% off on your second Italian apparel piece.",
    validUntil: "2024-10-31",
    type: "Store Offer",
    code: "URBANBOGO",
    isFeatured: true
  },
  {
    id: "off-004",
    title: "FreshMart Organic Harvest Weekend Bazaar",
    slug: "freshmart-organic-harvest-weekend",
    category: "Grocery",
    discountTag: "FLAT 20% OFF",
    discountPercentage: 20,
    store: "FreshMart Organic Supermarket",
    storeId: "store-freshmart",
    banner: "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=800&q=80",
    description: "Save 20% on all single-origin olive oils, aged Parmigiano wedges, and organic Ethiopian specialty coffee beans.",
    validUntil: "2024-09-25",
    type: "Store Offer",
    code: "ORGANIC20",
    isFeatured: false
  },
  {
    id: "off-005",
    title: "Beauty Palace Luxury Skin Revival Fest",
    slug: "beauty-palace-skin-revival",
    category: "Beauty",
    discountTag: "FREE LUXURY PERFUME MINI",
    discountPercentage: 15,
    store: "Beauty Palace",
    storeId: "store-beauty-palace",
    banner: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=800&q=80",
    description: "Receive a complimentary 10ml Maison De Grasse Santal Eau De Parfum with any skincare order above $100.",
    validUntil: "2024-10-20",
    type: "Festival Offer",
    code: "BEAUTYGIFT",
    isFeatured: true
  },
  {
    id: "off-006",
    title: "Jewel House Golden Anniversary Diamond Gala",
    slug: "jewel-house-diamond-gala",
    category: "Jewellery",
    discountTag: "$200 OFF ON $1000+",
    discountPercentage: 20,
    store: "Jewel House Haute Joaillerie",
    storeId: "store-jewel-house",
    banner: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=800&q=80",
    description: "Celebrate luxury horology and fine diamonds with instant $200 certificate on handcrafted 18K bridal sets.",
    validUntil: "2024-11-15",
    type: "Festival Offer",
    code: "JEWEL200",
    isFeatured: true
  },
  {
    id: "off-007",
    title: "Food Court Dine & Delight Special",
    slug: "food-court-dine-delight",
    category: "Dining",
    discountTag: "FLAT 25% OFF",
    discountPercentage: 25,
    store: "Grand Italian Trattoria & Bistro",
    storeId: "store-gourmet-bistro",
    banner: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80",
    description: "Enjoy 25% off all wood-fired pizzas and handmade pastas when dining after 7 PM on weekdays.",
    validUntil: "2024-10-31",
    type: "Weekend Offer",
    code: "DINE25",
    isFeatured: false
  },
  {
    id: "off-008",
    title: "CineMax VIP Movie & Popcorn Combo",
    slug: "cinemax-vip-combo",
    category: "Entertainment",
    discountTag: "COMBO SAVINGS $15",
    discountPercentage: 20,
    store: "CineMax Luxury Multiplex & IMAX",
    storeId: "store-cinemax",
    banner: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=800&q=80",
    description: "Book 2 VIP Recliner IMAX tickets and receive free gourmet truffle butter popcorn and 2 beverage upgrades.",
    validUntil: "2024-12-31",
    type: "Store Offer",
    code: "CINEMAXVIP",
    isFeatured: false
  }
];

// Provide 20+ offers
export function getAllOffers() {
  const extra = [];
  for (let i = 9; i <= 22; i++) {
    extra.push({
      id: `off-${String(i).padStart(3, '0')}`,
      title: `Special Mall Seasonal Campaign #${i} — Elite Privilege`,
      slug: `special-seasonal-campaign-${i}`,
      category: i % 2 === 0 ? "Fashion" : "Electronics",
      discountTag: `${15 + (i * 5) % 35}% OFF`,
      discountPercentage: 15 + (i * 5) % 35,
      store: i % 2 === 0 ? "Urban Fashion" : "TechZone",
      storeId: i % 2 === 0 ? "store-urban-fashion" : "store-techzone",
      banner: "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&w=800&q=80",
      description: `Exclusive mall member rewards program discount applicable across verified catalog collections.`,
      validUntil: "2024-11-30",
      type: i % 3 === 0 ? "Flash Deal" : "Weekend Offer",
      code: `OFFER${i}`,
      isFeatured: false
    });
  }
  return [...initialOffers, ...extra];
}
