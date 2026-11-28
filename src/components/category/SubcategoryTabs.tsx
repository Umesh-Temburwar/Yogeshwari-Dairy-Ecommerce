import React from 'react';
import { triggerHaptic } from '@/utils/haptics';

export interface SubcategoryOption {
  id: string;
  label: string;
  marathiLabel: string;
  badge?: string;
}

export const DAIRY_VARIETIES: SubcategoryOption[] = [
  { id: 'all', label: 'All Varieties', marathiLabel: 'सर्व प्रकार' },
  { id: 'cow', label: 'Cow Milk', marathiLabel: 'गायीचे दूध', badge: 'Pure Cow' },
  { id: 'buffalo', label: 'Buffalo Milk', marathiLabel: 'म्हशीचे दूध', badge: 'High Fat' },
  { id: 'a2', label: 'A2 Desi Gir', marathiLabel: 'A2 गीर गाय', badge: 'A2 Gir' },
  { id: 'toned', label: 'Toned / Low Fat', marathiLabel: 'टोन्ड दूध', badge: 'Low Cal' },
];

interface SubcategoryTabsProps {
  selectedVariety: string;
  onSelectVariety: (varietyId: string) => void;
  className?: string;
}

export const SubcategoryTabs: React.FC<SubcategoryTabsProps> = ({
  selectedVariety,
  onSelectVariety,
  className = '',
}) => {
  return (
    <div
      role="tablist"
      aria-label="Dairy subcategory varieties"
      className={`flex items-center gap-2 overflow-x-auto no-scrollbar py-1 ${className}`}
    >
      {DAIRY_VARIETIES.map((v) => {
        const isSelected = selectedVariety === v.id;
        return (
          <button
            key={v.id}
            type="button"
            role="tab"
            aria-selected={isSelected}
            onClick={() => {
              triggerHaptic('light');
              onSelectVariety(v.id);
            }}
            className={`px-3 py-1.5 rounded-full text-xs font-bold shrink-0 transition-all cursor-pointer flex items-center gap-1.5 ${
              isSelected
                ? 'bg-emerald-700 text-white shadow-2xs'
                : 'bg-white text-slate-700 border border-slate-200/90 hover:bg-slate-50'
            }`}
          >
            <span>{v.label}</span>
            <span
              className={`text-[10px] hidden sm:inline ${
                isSelected ? 'text-emerald-200' : 'text-slate-400'
              }`}
            >
              ({v.marathiLabel})
            </span>
          </button>
        );
      })}
    </div>
  );
};
