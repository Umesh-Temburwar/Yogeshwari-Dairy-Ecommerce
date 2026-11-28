import React from 'react';
import { History, X } from 'lucide-react';
import { useSearchHistoryStore } from '@/store/searchHistoryStore';
import { triggerHaptic } from '@/utils/haptics';

export interface RecentSearchesBarProps {
  onSelectSearch: (query: string) => void;
  className?: string;
}

export const RecentSearchesBar: React.FC<RecentSearchesBarProps> = ({
  onSelectSearch,
  className = '',
}) => {
  const { recentSearches, removeSearch, clearSearches } = useSearchHistoryStore();

  if (recentSearches.length === 0) return null;

  return (
    <div className={`p-3 bg-slate-50 border-b border-slate-100 ${className}`} data-testid="recent-searches-bar">
      <div className="flex items-center justify-between mb-2">
        <span className="text-[11px] font-black text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
          <History className="w-3.5 h-3.5 text-slate-400" />
          Recent Searches
        </span>
        <button
          type="button"
          onClick={() => {
            triggerHaptic('light');
            clearSearches();
          }}
          className="text-[10.5px] font-bold text-slate-400 hover:text-rose-600 transition-colors cursor-pointer"
        >
          Clear
        </button>
      </div>

      <div className="flex items-center gap-1.5 flex-wrap">
        {recentSearches.map((term) => (
          <span
            key={term}
            className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 bg-white hover:bg-emerald-50 text-slate-700 hover:text-emerald-800 border border-slate-200 hover:border-emerald-300 rounded-full shadow-2xs transition-all cursor-pointer group"
          >
            <span
              onClick={() => {
                triggerHaptic('light');
                onSelectSearch(term);
              }}
            >
              {term}
            </span>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                triggerHaptic('light');
                removeSearch(term);
              }}
              className="text-slate-300 hover:text-slate-600 p-0.5 rounded-full"
              aria-label={`Remove ${term} from recent searches`}
            >
              <X className="w-2.5 h-2.5" />
            </button>
          </span>
        ))}
      </div>
    </div>
  );
};
