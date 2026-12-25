import { create } from "zustand";

interface EnginesState {
  searchQuery: string;

  setSearchQuery: (query: string) => void;
}

/**
 * Shared presentation state for search engine management.
 */
export const useEnginesStore = create<EnginesState>()((set) => ({
  searchQuery: "",

  setSearchQuery: (searchQuery) => {
    set({ searchQuery });
  },
}));
