/**
 * Search Tokenizer: splits search queries into meaningful tokens and filters stop words.
 */

const STOP_WORDS = new Set([
  'a',
  'an',
  'the',
  'and',
  'or',
  'in',
  'of',
  'with',
  'for',
  'to',
  'चे',
  'चा',
  'ची',
  'आणि',
  'सर्व',
]);

export function tokenizeSearchQuery(query: string): string[] {
  if (!query) return [];
  return query
    .toLowerCase()
    .trim()
    .split(/[\s,.-]+/)
    .filter((token) => token.length > 0 && !STOP_WORDS.has(token));
}

export function matchesAllTokens(tokens: string[], searchableText: string): boolean {
  if (tokens.length === 0) return true;
  const lowerText = searchableText.toLowerCase();
  return tokens.every((token) => lowerText.includes(token));
}
