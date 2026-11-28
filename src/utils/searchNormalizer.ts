/**
 * Search Normalizer: Cleans and canonicalizes Marathi & English search queries.
 */

export function normalizeSearchTerm(term: string): string {
  if (!term) return '';
  return term
    .toLowerCase()
    .trim()
    // Remove common special punctuation
    .replace(/[.,\/#!$%\^&\*;:{}=\-_`~()?"'’]/g, '')
    // Normalize multiple spaces into single space
    .replace(/\s+/g, ' ');
}

export function normalizePhoneticVariants(term: string): string {
  const normalized = normalizeSearchTerm(term);
  const replacements: Record<string, string> = {
    panir: 'paneer',
    paner: 'paneer',
    doodh: 'milk',
    dudh: 'milk',
    chaach: 'chaas',
    chas: 'chaas',
    tak: 'chaas',
    taak: 'chaas',
    dahi: 'curd',
    shrikhand: 'shrikhand',
    shrikand: 'shrikhand',
    amrakhand: 'amrakhand',
    pedha: 'peda',
    pedhe: 'peda',
    toop: 'ghee',
    tup: 'ghee',
    makkhan: 'butter',
    makhan: 'butter',
  };

  const words = normalized.split(' ');
  const mapped = words.map((w) => replacements[w] || w);
  return mapped.join(' ');
}
