/**
 * Levenshtein distance fuzzy matching utility for typo-tolerant product searches.
 */

export function levenshteinDistance(a: string, b: string): number {
  const matrix: number[][] = [];

  for (let i = 0; i <= b.length; i++) {
    matrix[i] = [i];
  }
  for (let j = 0; j <= a.length; j++) {
    matrix[0][j] = j;
  }

  for (let i = 1; i <= b.length; i++) {
    for (let j = 1; j <= a.length; j++) {
      if (b.charAt(i - 1) === a.charAt(j - 1)) {
        matrix[i][j] = matrix[i - 1][j - 1];
      } else {
        matrix[i][j] = Math.min(
          matrix[i - 1][j - 1] + 1, // substitution
          matrix[i][j - 1] + 1,     // insertion
          matrix[i - 1][j] + 1      // deletion
        );
      }
    }
  }

  return matrix[b.length][a.length];
}

export function isFuzzyMatch(needle: string, haystack: string, threshold = 1): boolean {
  if (!needle || !haystack) return false;
  needle = needle.toLowerCase();
  haystack = haystack.toLowerCase();

  // Direct substring is always a match
  if (haystack.includes(needle)) return true;

  // Word-by-word fuzzy comparison
  const haystackWords = haystack.split(/\s+/);
  for (const word of haystackWords) {
    if (word.length >= 3 && Math.abs(word.length - needle.length) <= threshold) {
      if (levenshteinDistance(needle, word) <= threshold) {
        return true;
      }
    }
  }

  return false;
}
