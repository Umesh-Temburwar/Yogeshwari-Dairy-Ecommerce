import React from 'react';
import { SearchX } from 'lucide-react';
import { triggerHaptic } from '@/utils/haptics';

export interface SearchEmptyStateProps {
  query: string;
  onSelectSuggestion: (term: string) => void;
  className?: string;
}

const COMMON_SUGGESTIONS = ['Cow Milk', 'Malai Paneer', 'Desi Ghee', 'Thick Curd', 'Shrikhand'];

export const SearchEmptyState: React.FC<SearchEmptyStateProps> = ({
  query,
  onSelectSuggestion,
  className = '',
}) => {
  return (
    <div
      className={`p-6 text-center bg-white rounded-2xl border border-slate-200/80 shadow-2xs space-y-3 ${className}`}
      data-testid="search-empty-state"
    >
      <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-700 mx-auto flex items-center justify-center">
        <SearchX className="w-6 h-6" />
      </div>

      <div>
        <h4 className="text-sm font-extrabold text-slate-900">
          No matches found for &quot;{query}&quot;
        </h4>
        <p className="text-xs text-slate-500 mt-0.5">
          Check your spelling or try one of these popular dairy staples:
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-1.5 pt-1">
        {COMMON_SUGGESTIONS.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => {
              triggerHaptic('light');
              onSelectSuggestion(item);
            }}
            className="text-xs font-bold text-emerald-800 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200/90 px-3 py-1 rounded-full cursor-pointer transition-colors shadow-2xs"
          >
            {item}
          </button>
        ))}
      </div>
    </div>
  );
};
