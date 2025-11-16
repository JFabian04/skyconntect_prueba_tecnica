// src/components/airport/AirportListClient.tsx
'use client';

import { useState, useEffect } from 'react';
import { AirportSearch } from '@/components/airport/AirportSearch';
import { AirportTable } from '@/components/airport/AirportTable';
import { Pagination } from '@/components/airport/Pagination';
import { useAirports } from '@/lib/hooks/useAirports';
import { useDebounce } from '@/lib/hooks/useDebounce';
import { motion, AnimatePresence } from 'framer-motion';
import { Plane, ChevronDown } from 'lucide-react';

// Vista cliente con buscador, resultados y paginación
export function AirportListClient() {
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [scrollY, setScrollY] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);
  const itemsPerPage = 8;

  const debouncedSearch = useDebounce(searchTerm, 500);

  const { data, isLoading, error } = useAirports({
    search: debouncedSearch || undefined,
    limit: itemsPerPage,
    offset: (currentPage - 1) * itemsPerPage,
  });

  const airports = data?.data || [];
  const totalItems = data?.pagination?.total || 0;
  const totalPages = Math.ceil(totalItems / itemsPerPage);

  const handleSearch = (value: string) => {
    setSearchTerm(value);
    setCurrentPage(1);
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  // Detectar scroll para mover el buscador
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setScrollY(currentScrollY);
      setIsScrolled(currentScrollY > 300);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const searchOpacity = Math.max(0, 1 - scrollY / 400);
  const resultsOpacity = Math.min(1, Math.max(0, (scrollY - 200) / 300));

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50/85 to-indigo-100 dark:from-gray-900/70 dark:to-gray-800">
      {/* Buscador fijo en header cuando se hace scroll */}
      <AnimatePresence>
        {isScrolled && (
          <motion.div
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -100, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="fixed top-16 md:top-20 left-0 right-0 z-40 bg-white/90 dark:bg-gray-900/90 backdrop-blur-md border-b border-gray-200 dark:border-gray-800 shadow-lg"
          >
            <div className="container mx-auto px-4 py-3 md:py-4">
              <div className="max-w-2xl mx-auto">
                <AirportSearch
                  value={searchTerm}
                  onChange={setSearchTerm}
                  onSearch={handleSearch}
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="container mx-auto px-4">
        {/* Hero Section con buscador centrado */}
        <div 
          className="min-h-screen flex items-center justify-center"
          style={{ opacity: searchOpacity }}
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center w-full"
          >
            <div className="mb-8 md:mb-12 px-4">
              <div className="flex items-center justify-center gap-3 mb-4">
                <motion.div
                  animate={{ rotate: [0, 360] }}
                  transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                >
                  <Plane className="w-10 h-10 md:w-12 md:h-12 text-blue-600 dark:text-blue-400" />
                </motion.div>
              </div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-3 md:mb-4">
                Descubre Aeropuertos en Todo el Mundo
              </h1>
            </div>

            <div className="flex justify-center mb-8 md:mb-12">
              <AirportSearch
                value={searchTerm}
                onChange={setSearchTerm}
                onSearch={handleSearch}
              />
            </div>

            {/* Flecha animada para indicar scroll */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ 
                opacity: [0.5, 1, 0.5],
                y: [0, 10, 0]
              }}
              transition={{ 
                duration: 2,
                repeat: Infinity,
                ease: 'easeInOut'
              }}
              className="flex flex-col items-center gap-2 text-gray-600 dark:text-gray-400"
            >
              <p className="text-sm md:text-base font-medium">Desplázate para explorar</p>
              <ChevronDown className="w-6 h-6 md:w-8 md:h-8" />
            </motion.div>
          </motion.div>
        </div>

        {/* Sección de Resultados con blur effect */}
        <motion.div
          style={{ 
            opacity: resultsOpacity,
            filter: `blur(${Math.max(0, 10 - (scrollY - 200) / 20)}px)`
          }}
          className="min-h-screen py-12"
        >
          {/* Error State */}
          {error && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="bg-red-50 dark:bg-red-900/55 border border-red-200 dark:border-red-800 rounded-lg p-4 mb-6"
            >
              <p className="text-red-600 dark:text-red-300 text-center">
                Error al cargar los aeropuertos. Por favor, inténtalo de nuevo más tarde.
              </p>
            </motion.div>
          )}

          {/* Results Section */}
          <div>
            <div className="mb-6">
              <h2 className="text-xl md:text-2xl font-semibold text-gray-900 dark:text-white mb-2">
                {debouncedSearch ? `Resultados para "${debouncedSearch}"` : 'Todos los aeropuertos'}
              </h2>
              {!isLoading && totalItems > 0 && (
                <p className="text-gray-600 dark:text-gray-400">
                  Se encontraron {totalItems.toLocaleString()} aeropuertos
                </p>
              )}
            </div>

            <AirportTable airports={airports} isLoading={isLoading} />

            {!isLoading && totalItems > 0 && (
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={handlePageChange}
                totalItems={totalItems}
                itemsPerPage={itemsPerPage}
              />
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
