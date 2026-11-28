import { describe, it, expect } from 'vitest';
import { normalizeSearchTerm, normalizePhoneticVariants } from '../utils/searchNormalizer';
import { isFuzzyMatch, levenshteinDistance } from '../utils/fuzzyMatch';
import { tokenizeSearchQuery, matchesAllTokens } from '../utils/searchTokenizer';
import { expandMarathiSearchTerms } from '../utils/marathiDictionary';
import { searchAndRankProducts } from '../utils/searchScorer';
import { Product } from '../types/ecommerce';

describe('ADVANCED BILINGUAL & FUZZY SEARCH ENGINE SUITE', () => {
  it('normalizes search queries by removing special characters and excess whitespace', () => {
    expect(normalizeSearchTerm('  Cow   Milk!  ')).toBe('cow milk');
    expect(normalizeSearchTerm('Fresh "Paneer"')).toBe('fresh paneer');
  });

  it('normalizes common Hinglish phonetic transliterations', () => {
    expect(normalizePhoneticVariants('panir')).toBe('paneer');
    expect(normalizePhoneticVariants('doodh')).toBe('milk');
    expect(normalizePhoneticVariants('tup')).toBe('ghee');
    expect(normalizePhoneticVariants('taak')).toBe('chaas');
  });

  it('computes accurate Levenshtein distances and verifies 1-typo fuzzy matching', () => {
    expect(levenshteinDistance('milk', 'milkk')).toBe(1);
    expect(levenshteinDistance('paneer', 'paner')).toBe(1);
    expect(isFuzzyMatch('milkk', 'Fresh Farm Cow Milk')).toBe(true);
    expect(isFuzzyMatch('paner', 'Fresh Malai Paneer')).toBe(true);
    expect(isFuzzyMatch('xyz', 'Fresh Cow Milk')).toBe(false);
  });

  it('tokenizes search queries and removes stop words', () => {
    const tokens = tokenizeSearchQuery('Fresh Cow Milk and Curd with Butter');
    expect(tokens).toContain('cow');
    expect(tokens).toContain('milk');
    expect(tokens).toContain('curd');
    expect(tokens).toContain('butter');
    expect(tokens).not.toContain('and');
    expect(tokens).not.toContain('with');
  });

  it('validates multi-token matching against searchable text', () => {
    expect(matchesAllTokens(['cow', 'milk'], 'Yogeshwari Fresh Cow Milk 500ml')).toBe(true);
    expect(matchesAllTokens(['buffalo', 'ghee'], 'Yogeshwari Cow Milk 500ml')).toBe(false);
  });

  it('expands native Marathi dairy keywords into English equivalents', () => {
    const milkExp = expandMarathiSearchTerms('दूध');
    expect(milkExp).toContain('milk');

    const gheeExp = expandMarathiSearchTerms('तूप');
    expect(gheeExp).toContain('ghee');
  });

  it('ranks products accurately prioritizing exact title matches and Marathi queries', () => {
    const sampleProducts: Product[] = [
      {
        id: '1',
        name: 'Yogeshwari Full Cream Buffalo Milk',
        marathiName: 'ताजे म्हशीचे दूध',
        description: 'Thick creamy buffalo milk',
        category: 'milk',
        packSize: '500 ml',
        unit: 'pouch',
        mrp: 38,
        price: 35,
        inStock: true,
        stockQuantity: 50,
        imageUrl: '/milk.jpg',
      },
      {
        id: '2',
        name: 'Yogeshwari Fresh Malai Paneer',
        marathiName: 'ताजे मलाई पनीर',
        description: 'Soft malai paneer',
        category: 'paneer-khoya',
        packSize: '200 g',
        unit: 'pack',
        mrp: 95,
        price: 85,
        inStock: true,
        stockQuantity: 40,
        imageUrl: '/paneer.jpg',
      },
    ];

    const results = searchAndRankProducts(sampleProducts, 'paneer');
    expect(results.length).toBe(1);
    expect(results[0].name).toContain('Paneer');

    const marathiResults = searchAndRankProducts(sampleProducts, 'दूध');
    expect(marathiResults.length).toBe(1);
    expect(marathiResults[0].id).toBe('1');
  });
});
