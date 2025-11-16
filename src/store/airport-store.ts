// src/store/airport-store.ts
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface AirportStore {
  // Historial de búsqueda
  searchHistory: string[];
  addToHistory: (term: string) => void;
  clearHistory: () => void;

  // Estado de carga global
  isLoading: boolean;
  setIsLoading: (loading: boolean) => void;

  // Error global
  error: string | null;
  setError: (error: string | null) => void;

  // Tema
  darkMode: boolean;
  toggleDarkMode: () => void;
}

// Zustand store para estado global (historial, loading, error, tema)
export const useAirportStore = create<AirportStore>()(
  persist(
    (set) => ({
      // Historial de búsqueda (últimos 10)
      searchHistory: [],
      addToHistory: (term) =>
        set((state) => {
          if (!term.trim()) return state;
          const filtered = state.searchHistory.filter((t) => t !== term);
          return {
            searchHistory: [term, ...filtered].slice(0, 10),
          };
        }),
      clearHistory: () => set({ searchHistory: [] }),

      // Tema
      darkMode: false,
      toggleDarkMode: () => set((state) => ({ darkMode: !state.darkMode })),

      // Loading
      isLoading: false,
      setIsLoading: (loading) => set({ isLoading: loading }),

      // Error
      error: null,
      setError: (error) => set({ error }),
    }),
    {
      name: 'airport-storage',
    }
  )
);