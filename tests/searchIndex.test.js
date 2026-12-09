import test from 'node:test';
import assert from 'node:assert/strict';
import {
  tokenizeQuery,
  scoreProductMatch,
  filterAndSortProducts,
  searchStores
} from '../src/utils/searchIndex.js';

const SAMPLE_PRODUCTS = [
  {
    id: 'p1',
    name: 'Chrono Gold Automatic Watch',
    brand: 'Aurelia',
    category: 'Watches',
    categoryId: 'cat-watches',
    store: 'Horology Vault',
    storeId: 'st-1',
    finalPrice: 1200,
    rating: 4.9,
    discountPercentage: 10,
    stock: 4,
    isTrending: true,
    isNewArrival: false,
    tags: ['luxury', 'swiss']
  },
  {
    id: 'p2',
    name: 'Obsidian Leather Weekender',
    brand: 'Noir Atelier',
    category: 'Accessories',
    categoryId: 'cat-acc',
    store: 'Noir Flagship',
    storeId: 'st-2',
    finalPrice: 450,
    rating: 4.5,
    discountPercentage: 25,
    stock: 0,
    isTrending: false,
    isNewArrival: true,
    tags: ['leather', 'travel']
  },
  {
    id: 'p3',
    name: 'Silk Evening Scarf',
    brand: 'Aurelia',
    category: 'Fashion',
    categoryId: 'cat-fashion',
    store: 'Noir Flagship',
    storeId: 'st-2',
    finalPrice: 180,
    rating: 4.7,
    discountPercentage: 0,
    stock: 12,
    isTrending: false,
    isNewArrival: true,
    tags: ['silk', 'luxury']
  }
];

const SAMPLE_STORES = [
  {
    id: 'st-1',
    name: 'Horology Vault',
    category: 'Watches',
    categoryId: 'cat-watches',
    floor: 'Level 2',
    floorNumber: 2,
    slotNumber: 'L2-14',
    rating: 4.9,
    featured: true,
    tags: ['swiss', 'chronograph']
  },
  {
    id: 'st-2',
    name: 'Noir Flagship',
    category: 'Fashion',
    categoryId: 'cat-fashion',
    floor: 'Level 1',
    floorNumber: 1,
    slotNumber: 'L1-02',
    rating: 4.6,
    featured: false,
    tags: ['leather', 'apparel']
  }
];

test('tokenizeQuery normalizes whitespace and strips control characters', () => {
  assert.deepEqual(tokenizeQuery('  Gold   Watch\n '), ['gold', 'watch']);
  assert.deepEqual(tokenizeQuery(''), []);
});

test('scoreProductMatch weights exact/prefix name matches higher than tag matches', () => {
  const tokens = tokenizeQuery('luxury');
  const scoreSilk = scoreProductMatch(SAMPLE_PRODUCTS[2], tokens);
  const scoreChrono = scoreProductMatch(SAMPLE_PRODUCTS[0], tokenizeQuery('chrono'));
  assert.ok(scoreChrono > scoreSilk);
  assert.equal(scoreProductMatch(SAMPLE_PRODUCTS[1], tokenizeQuery('nonexistent')), 0);
});

test('filterAndSortProducts handles multi-facet filtering and sorting modes', () => {
  const byTag = filterAndSortProducts(SAMPLE_PRODUCTS, {
    searchQuery: 'luxury',
    inStockOnly: true,
    sortBy: 'price-low'
  });
  assert.deepEqual(byTag.map((p) => p.id), ['p3', 'p1']);

  const discounted = filterAndSortProducts(SAMPLE_PRODUCTS, {
    selectedDiscount: 20,
    inStockOnly: false
  });
  assert.deepEqual(discounted.map((p) => p.id), ['p2']);

  const byBrandRelevance = filterAndSortProducts(SAMPLE_PRODUCTS, {
    searchQuery: 'aurelia silk',
    sortBy: 'relevance'
  });
  assert.deepEqual(byBrandRelevance.map((p) => p.id), ['p3']);
});

test('searchStores filters by floor, category, featured flag, and query tokens', () => {
  assert.deepEqual(
    searchStores(SAMPLE_STORES, 'swiss', { floor: 2 }).map((s) => s.id),
    ['st-1']
  );
  assert.deepEqual(
    searchStores(SAMPLE_STORES, '', { featuredOnly: true }).map((s) => s.id),
    ['st-1']
  );
  assert.deepEqual(searchStores(null, 'test'), []);
});
