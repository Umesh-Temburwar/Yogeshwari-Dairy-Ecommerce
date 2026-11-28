export interface PricePreset {
  id: string;
  label: string;
  range: [number, number];
}

export const DAIRY_PRICE_PRESETS: PricePreset[] = [
  { id: 'all', label: 'All Prices', range: [0, 2000] },
  { id: 'under-50', label: 'Under ₹50', range: [0, 50] },
  { id: '50-100', label: '₹50 - ₹100', range: [50, 100] },
  { id: '100-250', label: '₹100 - ₹250', range: [100, 250] },
  { id: '250-plus', label: '₹250 & Above', range: [250, 2000] },
];
