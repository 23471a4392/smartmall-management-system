/**
 * Pure search indexing, relevance scoring, and multi-facet catalog filtering
 * utilities for SmartMall products and tenant stores.
 */

import { sanitizeSearchQuery } from './sanitize.js';

/**
 * Split a raw search string into normalized lowercase tokens.
 *
 * @param {string} rawQuery
 * @returns {string[]}
 */
export function tokenizeQuery(rawQuery) {
  const cleaned = sanitizeSearchQuery(rawQuery || '').toLowerCase();
  if (!cleaned) return [];
  return cleaned.split(/\s+/).filter(Boolean);
}

/**
 * Score how well a product matches a list of search tokens.
 * Returns 0 when any required token does not appear across searchable fields,
 * and returns >= 1 when `tokens` is empty (no search filter applied).
 *
 * @param {Record<string, any>} product
 * @param {string[]} tokens
 * @returns {number}
 */
export function scoreProductMatch(product, tokens) {
  if (!product || typeof product !== 'object') return 0;
  if (!Array.isArray(tokens) || tokens.length === 0) return 1;

  const name = String(product.name || '').toLowerCase();
  const brand = String(product.brand || '').toLowerCase();
  const category = String(product.category || '').toLowerCase();
  const subcategory = String(product.subcategory || '').toLowerCase();
  const store = String(product.store || '').toLowerCase();
  const description = String(product.description || '').toLowerCase();
  const tags = Array.isArray(product.tags)
    ? product.tags.map((t) => String(t || '').toLowerCase())
    : [];

  let totalScore = 0;

  for (const token of tokens) {
    let tokenScore = 0;
    if (name === token) {
      tokenScore += 25;
    } else if (name.startsWith(token)) {
      tokenScore += 15;
    } else if (name.includes(token)) {
      tokenScore += 10;
    }

    if (brand.includes(token)) tokenScore += 7;
    if (tags.some((tag) => tag.includes(token))) tokenScore += 6;
    if (category.includes(token) || subcategory.includes(token)) tokenScore += 5;
    if (store.includes(token)) tokenScore += 4;
    if (description.includes(token)) tokenScore += 2;

    if (tokenScore === 0) {
      return 0;
    }
    totalScore += tokenScore;
  }

  return totalScore;
}

/**
 * Filter and sort a product catalog using multi-faceted criteria.
 *
 * @param {Array<Record<string, any>>} products
 * @param {object} [options]
 * @returns {Array<Record<string, any>>}
 */
export function filterAndSortProducts(products, options = {}) {
  if (!Array.isArray(products)) return [];

  const {
    searchQuery = '',
    selectedCategory = 'all',
    selectedStore = 'all',
    priceRange = Infinity,
    selectedRating = 0,
    selectedDiscount = 0,
    inStockOnly = false,
    sortBy = 'trending'
  } = options;

  const tokens = tokenizeQuery(searchQuery);
  const scoredMatches = [];

  for (const p of products) {
    if (!p || typeof p !== 'object') continue;

    const matchScore = scoreProductMatch(p, tokens);
    if (matchScore === 0) continue;

    const matchesCategory =
      selectedCategory === 'all' ||
      p.category === selectedCategory ||
      p.categoryId === selectedCategory;
    if (!matchesCategory) continue;

    const matchesStore =
      selectedStore === 'all' ||
      p.storeId === selectedStore ||
      p.store === selectedStore;
    if (!matchesStore) continue;

    const price = Number(p.finalPrice ?? p.price ?? 0);
    if (Number.isFinite(priceRange) && price > priceRange) continue;

    const rating = Number(p.rating ?? 0);
    if (selectedRating > 0 && rating < selectedRating) continue;

    const discount = Number(p.discountPercentage ?? 0);
    if (selectedDiscount > 0 && discount < selectedDiscount) continue;

    if (inStockOnly && Number(p.stock ?? 0) <= 0) continue;

    scoredMatches.push({ product: p, score: matchScore });
  }

  scoredMatches.sort((entryA, entryB) => {
    const a = entryA.product;
    const b = entryB.product;

    if (sortBy === 'relevance' && tokens.length > 0) {
      if (entryB.score !== entryA.score) return entryB.score - entryA.score;
      return Number(b.rating ?? 0) - Number(a.rating ?? 0);
    }
    if (sortBy === 'price-low') {
      return Number(a.finalPrice ?? a.price ?? 0) - Number(b.finalPrice ?? b.price ?? 0);
    }
    if (sortBy === 'price-high') {
      return Number(b.finalPrice ?? b.price ?? 0) - Number(a.finalPrice ?? a.price ?? 0);
    }
    if (sortBy === 'rating') {
      return Number(b.rating ?? 0) - Number(a.rating ?? 0);
    }
    if (sortBy === 'newest') {
      return (b.isNewArrival ? 1 : 0) - (a.isNewArrival ? 1 : 0);
    }
    if (sortBy === 'discount') {
      return Number(b.discountPercentage ?? 0) - Number(a.discountPercentage ?? 0);
    }
    return (b.isTrending ? 1 : 0) - (a.isTrending ? 1 : 0);
  });

  return scoredMatches.map((entry) => entry.product);
}

/**
 * Filter and rank tenant stores by query, category, and floor.
 *
 * @param {Array<Record<string, any>>} stores
 * @param {string} [query]
 * @param {object} [options]
 * @returns {Array<Record<string, any>>}
 */
export function searchStores(stores, query = '', options = {}) {
  if (!Array.isArray(stores)) return [];
  const { category = 'all', floor = 'all', featuredOnly = false } = options;
  const tokens = tokenizeQuery(query);

  const results = [];
  for (const store of stores) {
    if (!store || typeof store !== 'object') continue;
    if (category !== 'all' && store.category !== category && store.categoryId !== category) {
      continue;
    }
    if (floor !== 'all' && String(store.floorNumber) !== String(floor) && store.floor !== floor) {
      continue;
    }
    if (featuredOnly && !store.featured) continue;

    if (tokens.length === 0) {
      results.push({ store, score: 1 });
      continue;
    }

    const name = String(store.name || '').toLowerCase();
    const storeCategory = String(store.category || '').toLowerCase();
    const slot = String(store.slotNumber || '').toLowerCase();
    const tags = Array.isArray(store.tags)
      ? store.tags.map((t) => String(t || '').toLowerCase())
      : [];

    let totalScore = 0;
    let matchedAll = true;
    for (const token of tokens) {
      let s = 0;
      if (name.startsWith(token)) s += 15;
      else if (name.includes(token)) s += 10;
      if (storeCategory.includes(token)) s += 5;
      if (slot.includes(token)) s += 4;
      if (tags.some((t) => t.includes(token))) s += 6;
      if (s === 0) {
        matchedAll = false;
        break;
      }
      totalScore += s;
    }

    if (matchedAll) {
      results.push({ store, score: totalScore });
    }
  }

  results.sort((a, b) => b.score - a.score || Number(b.store.rating ?? 0) - Number(a.store.rating ?? 0));
  return results.map((entry) => entry.store);
}
