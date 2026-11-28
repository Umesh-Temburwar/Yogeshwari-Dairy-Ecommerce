import React, { useState, useEffect } from 'react';
import { Search, TrendingUp, ArrowRight } from 'lucide-react';
import { triggerHaptic } from '@/utils/haptics';
import { RecentSearchesBar } from '../search/RecentSearchesBar';
import { useSearchHistoryStore } from '@/store/searchHistoryStore';

interface SearchAutoSuggestProps {
  isOpen: boolean;
  searchQuery: string;
  onSelectQuery: (query: string) => void;
  onClose: () => void;
}

const POPULAR_SEARCHES = [
  'Fresh Cow Milk',
  'Buffalo Milk 500ml',
  'Fresh Malai Paneer',
  'Desi Cow Ghee',
  'Amul Butter',
  'Fresh Dahi Curd',
  'Gulab Jamun',
  'Kesar Shrikhand',
  'Masala Chaas',
];

export const SearchAutoSuggest: React.FC<SearchAutoSuggestProps> = ({
  isOpen,
  searchQuery,
  onSelectQuery,
  onClose,
}) => {
  const [selectedIndex, setSelectedIndex] = useState<number>(-1);
  const { addSearch } = useSearchHistoryStore();

  const filteredPopular = POPULAR_SEARCHES.filter((item) =>
    !searchQuery || item.toLowerCase().includes(searchQuery.toLowerCase())
  );

  useEffect(() => {
    setSelectedIndex(-1);
  }, [searchQuery]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) => (prev < filteredPopular.length - 1 ? prev + 1 : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) => (prev > 0 ? prev - 1 : filteredPopular.length - 1));
      } else if (e.key === 'Enter') {
        if (selectedIndex >= 0 && selectedIndex < filteredPopular.length) {
          e.preventDefault();
          const chosen = filteredPopular[selectedIndex];
          addSearch(chosen);
          onSelectQuery(chosen);
          onClose();
        } else if (searchQuery.trim()) {
          addSearch(searchQuery.trim());
        }
      } else if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, selectedIndex, filteredPopular, searchQuery, onSelectQuery, onClose, addSearch]);

  if (!isOpen) return null;

  return (
    <div
      className="absolute top-full left-0 right-0 mt-1.5 bg-white rounded-2xl shadow-xl border border-slate-200 z-50 overflow-hidden text-slate-800 text-xs animate-fade-in"
      role="listbox"
      aria-label="Search suggestions"
    >
      {/* 1. Recent Searches Bar if input is empty */}
      {!searchQuery && (
        <RecentSearchesBar
          onSelectSearch={(term) => {
            addSearch(term);
            onSelectQuery(term);
            onClose();
          }}
        />
      )}

      {/* 2. Popular Dairy Suggestions */}
      <div className="p-3 bg-slate-50 border-b border-slate-100 flex items-center justify-between">
        <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
          <TrendingUp className="w-3.5 h-3.5 text-emerald-600" />
          Popular Dairy Searches
        </span>
        <button
          type="button"
          onClick={onClose}
          className="text-[11px] text-emerald-700 font-bold hover:underline cursor-pointer"
        >
          Close
        </button>
      </div>

      <div className="py-1">
        {filteredPopular.length > 0 ? (
          filteredPopular.map((term, idx) => {
            const isSelected = selectedIndex === idx;
            return (
              <button
                key={term}
                type="button"
                role="option"
                aria-selected={isSelected}
                onClick={() => {
                  triggerHaptic('light');
                  addSearch(term);
                  onSelectQuery(term);
                  onClose();
                }}
                className={`w-full px-3.5 py-2.5 text-slate-700 flex items-center justify-between text-left transition-colors cursor-pointer ${
                  isSelected ? 'bg-emerald-50 text-emerald-900 font-bold' : 'hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Search className={`w-3.5 h-3.5 ${isSelected ? 'text-emerald-700' : 'text-slate-400'}`} />
                  <span className="text-slate-900">{term}</span>
                </div>
                <ArrowRight className={`w-3 h-3 ${isSelected ? 'text-emerald-700' : 'text-slate-300'}`} />
              </button>
            );
          })
        ) : (
          <div className="px-3.5 py-3 text-slate-500 text-center">
            Press Enter to search &quot;{searchQuery}&quot;
          </div>
        )}
      </div>
    </div>
  );
};
