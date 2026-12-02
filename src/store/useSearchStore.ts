import { create } from "zustand";
import { persist } from "zustand/middleware";

interface SearchStore {
  isOpen: boolean;
  query: string;
  recentSearches: string[];
  openSearch: () => void;
  closeSearch: () => void;
  setQuery: (q: string) => void;
  addRecentSearch: (term: string) => void;
  removeRecentSearch: (term: string) => void;
  clearRecentSearches: () => void;
}

export const useSearchStore = create<SearchStore>()(
  persist(
    (set, get) => ({
      isOpen: false,
      query: "",
      recentSearches: [],

      openSearch: () => set({ isOpen: true }),
      closeSearch: () => set({ isOpen: false, query: "" }),
      setQuery: (q) => set({ query: q }),

      addRecentSearch: (term) => {
        if (!term.trim()) return;
        const existing = get().recentSearches.filter(
          (s) => s.toLowerCase() !== term.toLowerCase()
        );
        set({ recentSearches: [term, ...existing].slice(0, 6) });
      },

      removeRecentSearch: (term) =>
        set({ recentSearches: get().recentSearches.filter((s) => s !== term) }),

      clearRecentSearches: () => set({ recentSearches: [] }),
    }),
    {
      name: "horizon-search",
      partialize: (s) => ({ recentSearches: s.recentSearches }),
    }
  )
);