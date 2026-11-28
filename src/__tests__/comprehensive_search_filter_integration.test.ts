import { describe, it, expect, beforeEach } from 'vitest';
import { MOCK_PRODUCTS } from '@/services/api/mockData';
import { applyProductFilters } from '@/utils/filterPipeline';
import { normalizeSearchTerm, normalizePhoneticVariants } from '@/utils/searchNormalizer';
import { scoreProductSearch } from '@/utils/searchScorer';
import { expandMarathiSearchTerms } from '@/utils/marathiDictionary';
import { useSearchHistoryStore } from '@/store/searchHistoryStore';
import { FilterFacets } from '@/types/flipkart';

describe('COMPREHENSIVE SEARCH, FILTER & PURITY INTEGRATION TEST SUITE', () => {
  beforeEach(() => {
    useSearchHistoryStore.getState().clearSearches();
  });

  it('1. verifies complete elimination of dummy ratings from product catalog and pipeline', () => {
    // Assert no product has any dummy rating properties
    for (const prod of MOCK_PRODUCTS) {
      expect((prod as any).rating).toBeUndefined();
      expect((prod as any).ratingCount).toBeUndefined();
    }
  });

  it('2. executes end-to-end bilingual search pipeline matching Marathi queries to English catalog', () => {
    // "दूध" (milk)
    const marathiMilk = 'दूध';
    const synonyms = expandMarathiSearchTerms(marathiMilk);
    expect(synonyms).toContain('milk');

    const normalized = normalizeSearchTerm(marathiMilk);
    expect(normalized).toBe('दूध');

    // Score against Yogeshwari Cow Milk
    const cowMilk = MOCK_PRODUCTS.find((p) => p.id === 'yd-milk-cow-500')!;
    const score = scoreProductSearch(cowMilk, 'दूध');
    expect(score).toBeGreaterThan(0);
  });

  it('3. executes fuzzy match tolerance for common dairy customer typos', () => {
    // "panir" -> normalized variant matches Paneer
    const typoQuery = 'panir';
    const normTypo = normalizePhoneticVariants(typoQuery);
    expect(normTypo).toBe('paneer');

    const paneer = MOCK_PRODUCTS.find((p) => p.name.includes('Paneer'))!;
    const score = scoreProductSearch(paneer, typoQuery);
    expect(score).toBeGreaterThan(0);
  });

  it('4. executes faceted filter pipeline combining price presets, brands, and stock filters', () => {
    const defaultFacets: FilterFacets = {
      priceRange: [0, 100],
      minDiscount: null,
      selectedBrands: [],
      inStockOnly: true,
      fastDeliveryOnly: false,
    };

    const results = applyProductFilters({
      products: MOCK_PRODUCTS,
      selectedCategory: 'all',
      selectedBrand: 'All',
      searchQuery: '',
      facets: defaultFacets,
      sortOption: 'price_asc',
    });

    expect(results.length).toBeGreaterThan(0);
    // Every result must be <= 100 and inStock
    for (const item of results) {
      expect(item.price).toBeLessThanOrEqual(100);
      expect(item.inStock).toBe(true);
      expect(item.stockQuantity).toBeGreaterThan(0);
    }

    // Sorted price ascending
    for (let i = 1; i < results.length; i++) {
      expect(results[i].price).toBeGreaterThanOrEqual(results[i - 1].price);
    }
  });

  it('5. maintains search history stack with LRU de-duplication and rapid replay', () => {
    const store = useSearchHistoryStore.getState();
    store.addSearch('Cow Milk');
    store.addSearch('Pure Ghee');
    store.addSearch('Malai Paneer');
    store.addSearch('Cow Milk'); // Re-search moves to top

    const history = useSearchHistoryStore.getState().recentSearches;
    expect(history.length).toBe(3);
    expect(history[0]).toBe('Cow Milk');
    expect(history[1]).toBe('Malai Paneer');
    expect(history[2]).toBe('Pure Ghee');
  });
});
