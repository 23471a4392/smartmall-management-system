export const initialReviews = [
  {
    id: "rev-001",
    productId: "prod-001",
    productName: "Tailored Italian Wool Blend Blazer",
    storeId: "store-urban-fashion",
    storeName: "Urban Fashion",
    customerId: "usr-customer-001",
    customerName: "Samantha Reed",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
    rating: 5,
    title: "Impeccable Italian tailoring and drape!",
    comment: "The cut on this blazer is extraordinary. The wool is soft with a gentle sheen, and the shoulders sit perfectly without feeling stiff. Picked it up in-store at Urban Fashion in 15 minutes!",
    date: "2024-08-20",
    helpfulCount: 24,
    verifiedPurchase: true,
    vendorResponse: "Thank you so much Samantha! We are thrilled the Italian wool blazer fits you like a glove. Enjoy your autumn events! — Alexander (Urban Fashion)"
  },
  {
    id: "rev-002",
    productId: "prod-006",
    productName: "AeroPro Max Spatial ANC Wireless Headphones",
    storeId: "store-techzone",
    storeName: "TechZone",
    customerId: "cust-001",
    customerName: "Olivia Harrison",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80",
    rating: 5,
    title: "Best ANC headphones I have ever owned",
    comment: "The spatial audio head tracking while watching movies on my laptop is unbelievable. Completely cancels out the ambient mall cafe noise.",
    date: "2024-08-15",
    helpfulCount: 42,
    verifiedPurchase: true,
    vendorResponse: "Awesome to hear Olivia! The beryllium drivers really shine with lossless spatial codecs. — Elena (TechZone)"
  },
  {
    id: "rev-003",
    productId: "prod-011",
    productName: "Organic Single-Origin Cold-Pressed Extra Virgin Olive Oil 750ml",
    storeId: "store-freshmart",
    storeName: "FreshMart Organic Supermarket",
    customerId: "cust-002",
    customerName: "Ethan Wright",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
    rating: 5,
    title: "Authentic peppery Tuscan finish",
    comment: "Drizzled over warm crusty sourdough and fresh burrata — sublime quality! FreshMart is my go-to for imported European foods.",
    date: "2024-08-10",
    helpfulCount: 19,
    verifiedPurchase: true
  },
  {
    id: "rev-004",
    productId: "prod-018",
    productName: "Advanced Hyaluronic & Multi-Peptide Renewal Serum 50ml",
    storeId: "store-beauty-palace",
    storeName: "Beauty Palace",
    customerId: "cust-003",
    customerName: "Chloe Zhao",
    avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&q=80",
    rating: 5,
    title: "Instant glass-skin hydration glow",
    comment: "Non-sticky, absorbs in seconds, and plumps fine dry lines effortlessly. Highly recommend stopping by Beauty Palace for their skin consultation!",
    date: "2024-08-05",
    helpfulCount: 31,
    verifiedPurchase: true
  },
  {
    id: "rev-005",
    productId: "prod-031",
    productName: "18K Yellow Gold Solitaire Diamond Pendant Necklace (0.75ct)",
    storeId: "store-jewel-house",
    storeName: "Jewel House Haute Joaillerie",
    customerId: "cust-004",
    customerName: "Marcus Thorne",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=200&q=80",
    rating: 5,
    title: "Spectacular sparkle and GIA certified",
    comment: "Bought this as an anniversary gift. Victoria at Jewel House walked me through the diamond grading in their private lounge. Unrivalled mall experience.",
    date: "2024-07-28",
    helpfulCount: 50,
    verifiedPurchase: true
  }
];

// Helper to provide 30+ reviews
export function getAllReviews() {
  const extraReviews = [];
  const titles = [
    "Exceeded all expectations!", "Super fast pickup at the mall locker", "Outstanding build quality",
    "Great value during the flash sale", "Will definitely order again", "Top notch customer service",
    "Packaging was elegant and eco-friendly", "Five stars without hesitation", "Loved the product specs"
  ];

  for (let i = 6; i <= 35; i++) {
    extraReviews.push({
      id: `rev-${String(i).padStart(3, '0')}`,
      productId: `prod-${String((i % 35) + 1).padStart(3, '0')}`,
      productName: `Mall Certified Item #${i}`,
      storeId: i % 2 === 0 ? "store-urban-fashion" : "store-techzone",
      storeName: i % 2 === 0 ? "Urban Fashion" : "TechZone",
      customerId: `cust-${String((i % 25) + 1).padStart(3, '0')}`,
      customerName: `Customer Reviewer #${i}`,
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
      rating: (i % 5 === 0) ? 4 : 5,
      title: titles[i % titles.length],
      comment: `This product from SmartMall arrived in pristine condition with all manufacturer seals intact. Very happy with the seamless checkout and tracking.`,
      date: `2024-08-${String(Math.max(1, 28 - (i % 25))).padStart(2, '0')}`,
      helpfulCount: Math.floor(5 + (i * 3) % 25),
      verifiedPurchase: true
    });
  }

  return [...initialReviews, ...extraReviews];
}
