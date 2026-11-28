import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface SearchHistoryStore {
  recentSearches: string[];
  addSearch: (query: string) => void;
  removeSearch: (query: string) => void;
  clearSearches: () => void;
}

export const useSearchHistoryStore = create<SearchHistoryStore>()(
  persist(
    (set) => ({
      recentSearches: ['Cow Milk', 'Malai Paneer', 'Bilona Ghee', 'Shrikhand'],

      addSearch: (query: string) => {
        const trimmed = query.trim();
        if (!trimmed) return;
        set((state) => {
          const filtered = state.recentSearches.filter(
            (s) => s.toLowerCase() !== trimmed.toLowerCase()
          );
          return {
            recentSearches: [trimmed, ...filtered].slice(0, 8),
          };
        });
      },

      removeSearch: (query: string) => {
        set((state) => ({
          recentSearches: state.recentSearches.filter(
            (s) => s.toLowerCase() !== query.toLowerCase()
          ),
        }));
      },

      clearSearches: () => {
        set({ recentSearches: [] });
      },
    }),
    {
      name: 'yd_recent_searches_v1',
    }
  )
);
