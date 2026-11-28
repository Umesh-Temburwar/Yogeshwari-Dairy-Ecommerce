/**
 * Marathi Dairy Dictionary: Bi-directional synonyms for Marathi search in Ambajogai.
 */

export const MARATHI_DAIRY_SYNONYMS: Record<string, string[]> = {
  दूध: ['milk', 'cow milk', 'buffalo milk'],
  गाईचे: ['cow', 'cow milk', 'a2'],
  म्हशीचे: ['buffalo', 'buffalo milk'],
  दही: ['curd', 'dahi'],
  ताक: ['chaas', 'butter milk', 'masala chaas'],
  लस्सी: ['lassi'],
  पनीर: ['paneer', 'malai paneer'],
  खवा: ['khoya', 'mawa'],
  तूप: ['ghee', 'bilona ghee', 'desi ghee'],
  लोणी: ['butter', 'safed makhan', 'white butter'],
  श्रीखंड: ['shrikhand', 'kesar shrikhand'],
  आम्रखंड: ['amrakhand', 'mango shrikhand'],
  बासुंदी: ['basundi'],
  पेढा: ['peda', 'khoya peda'],
  गुलाबजाम: ['gulab jamun'],
  पाव: ['ladi pav', 'pav', 'bread'],
};

export function expandMarathiSearchTerms(query: string): string[] {
  const words = query.trim().split(/\s+/);
  const expanded = new Set<string>([query]);

  for (const word of words) {
    if (MARATHI_DAIRY_SYNONYMS[word]) {
      MARATHI_DAIRY_SYNONYMS[word].forEach((syn) => expanded.add(syn));
    }
  }

  return Array.from(expanded);
}
