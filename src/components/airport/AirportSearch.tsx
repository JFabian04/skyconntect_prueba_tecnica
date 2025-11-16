// src/components/airport/AirportSearch.tsx
'use client';

import { useState } from 'react';
import { Search, X, History } from 'lucide-react';
import { Input } from '@/components/ui/Input';
import { useAirportStore } from '@/store/airport-store';
import { motion, AnimatePresence } from 'framer-motion';

interface AirportSearchProps {
  value: string;
  onChange: (value: string) => void;
  onSearch: (value: string) => void;
}

export function AirportSearch({ value, onChange, onSearch }: AirportSearchProps) {
  const { searchHistory, addToHistory, clearHistory } = useAirportStore();
  const [showHistory, setShowHistory] = useState(false);

  const handleSearch = (term: string) => {
    if (term.trim()) {
      addToHistory(term);
      onSearch(term);
    }
    setShowHistory(false);
  };

  const handleClear = () => {
    onChange('');
    onSearch('');
  };

  return (
    <div className="relative w-full max-w-2xl px-4 sm:px-0">
      <div className="relative">
        <Search className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 w-4 h-4 sm:w-5 sm:h-5 text-gray-400" />
        <Input
          type="text"
          placeholder="Busca por nombre o código de aeropuerto (p. ej., 'JFK', 'Londres')..."
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') handleSearch(value);
          }}
          onFocus={() => setShowHistory(true)}
          className="pl-10 sm:pl-12 pr-10 sm:pr-12 py-2.5 sm:py-3 text-base sm:text-lg"
        />
        {value && (
          <button
            onClick={handleClear}
            className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 p-1 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-full transition-colors"
          >
            <X className="w-4 h-4 sm:w-5 sm:h-5 text-gray-400" />
          </button>
        )}
      </div>

      {/* Historial de búsqueda */}
      <AnimatePresence>
        {showHistory && searchHistory.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute top-full mt-2 w-full bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 z-50"
          >
            <div className="p-3 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                <History className="w-4 h-4" />
                <span>Búsquedas recientes</span>
              </div>
              <button
                onClick={clearHistory}
                className="text-xs text-blue-600 dark:text-blue-400 hover:underline"
              >
                Borrar todo
              </button>
            </div>
            <div className="py-2">
              {searchHistory.map((term, index) => (
                <button
                  key={index}
                  onClick={() => {
                    onChange(term);
                    handleSearch(term);
                  }}
                  className="w-full px-4 py-2 text-left hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors text-gray-700 dark:text-gray-300"
                >
                  {term}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Overlay para cerrar historial */}
      {showHistory && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setShowHistory(false)}
        />
      )}
    </div>
  );
}