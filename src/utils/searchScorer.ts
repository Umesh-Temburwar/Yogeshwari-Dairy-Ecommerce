import { Product } from '@/types/ecommerce';
import { normalizeSearchTerm, normalizePhoneticVariants } from './searchNormalizer';
import { isFuzzyMatch } from './fuzzyMatch';
import { tokenizeSearchQuery, matchesAllTokens } from './searchTokenizer';
import { expandMarathiSearchTerms } from './marathiDictionary';

export interface ScoredProduct {
  product: Product;
  score: number;
}

export function scoreProductSearch(product: Product, rawQuery: string): number {
  if (!rawQuery || !rawQuery.trim()) return 1;

  const normalizedQuery = normalizeSearchTerm(rawQuery);
  const phoneticQuery = normalizePhoneticVariants(rawQuery);
  const expandedQueries = expandMarathiSearchTerms(rawQuery);
  const tokens = tokenizeSearchQuery(normalizedQuery);

  const name = (product.name || '').toLowerCase();
  const marathi = (product.marathiName || '').toLowerCase();
  const category = (product.category || '').toLowerCase();
  const brand = (product.brand || '').toLowerCase();
  const tags = (product.tags || []).join(' ').toLowerCase();
  const desc = (product.description || '').toLowerCase();
  const fullSearchable = `${name} ${marathi} ${category} ${brand} ${tags} ${desc}`;

  let score = 0;

  // 1. Exact match on title
  if (name === normalizedQuery || marathi === rawQuery) {
    score += 100;
  } else if (name.startsWith(normalizedQuery)) {
    score += 80;
  } else if (name.includes(normalizedQuery)) {
    score += 60;
  }

  // 2. Expanded Marathi match
  for (const exp of expandedQueries) {
    if (fullSearchable.includes(exp.toLowerCase())) {
      score += 50;
      break;
    }
  }

  // 3. Phonetic match
  if (fullSearchable.includes(phoneticQuery)) {
    score += 35;
  }

  // 4. Token multi-match
  if (matchesAllTokens(tokens, fullSearchable)) {
    score += 30;
  }

  // 5. Category / Brand / Tags
  if (category.includes(normalizedQuery)) score += 25;
  if (brand.includes(normalizedQuery)) score += 20;
  if (tags.includes(normalizedQuery)) score += 15;

  // 6. Fuzzy match fallback
  if (score === 0 && (isFuzzyMatch(normalizedQuery, name) || isFuzzyMatch(normalizedQuery, tags))) {
    score += 15;
  }

  // Stock bonus
  if (score > 0 && product.inStock && product.stockQuantity > 0) {
    score += 10;
  }

  return score;
}

export function searchAndRankProducts(products: Product[], query: string): Product[] {
  if (!query || !query.trim()) return products;

  const scored: ScoredProduct[] = [];
  for (const product of products) {
    const score = scoreProductSearch(product, query);
    if (score > 0) {
      scored.push({ product, score });
    }
  }

  scored.sort((a, b) => b.score - a.score);
  return scored.map((s) => s.product);
}
