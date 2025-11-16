// src/components/airport/AirportTable.tsx
'use client';

import { useState } from 'react';
import { Airport } from '@/types/airport';
import { Card } from '@/components/ui/Card';
import { Skeleton } from '@/components/ui/Skeleton';
import { MapPin, Plane, Globe, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { formatCode } from '@/lib/utils/formatters';

interface AirportTableProps {
  airports: Airport[];
  isLoading: boolean;
}

// Lista de tarjetas/tablas de aeropuertos (incluye estados de carga y vacío)
export function AirportTable({ airports, isLoading }: AirportTableProps) {
  const router = useRouter();
  const [loadingAirport, setLoadingAirport] = useState<string | null>(null);

  const handleAirportClick = (e: React.MouseEvent, code: string) => {
    e.preventDefault();
    setLoadingAirport(code);
    
    // Pequeño delay para mostrar el loader
    setTimeout(() => {
      router.push(`/airport/${code}`);
    }, 300);
  };

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="h-full">
            <Card className="p-6 h-full">
              <div className="flex items-start gap-3">
                <Skeleton className="w-12 h-12 rounded-md" />
                <div className="flex-1 space-y-2">
                  <Skeleton className="h-6 w-3/4" />
                  <div className="flex items-center gap-3">
                    <Skeleton className="h-4 w-20" />
                    <Skeleton className="h-4 w-20" />
                  </div>
                </div>
              </div>
            </Card>
          </div>
        ))}
      </div>
    );
  }

  if (airports.length === 0) {
    return (
      <Card className="p-12 text-center">
        <Plane className="w-16 h-16 mx-auto text-gray-400 dark:text-gray-600 mb-4" />
        <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
          No se encontraron aeropuertos
        </h3>
        <p className="text-gray-600 dark:text-gray-400">
          Puedes intentarlo más tarde
        </p>
      </Card>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 auto-rows-fr">
      {airports.map((airport, index) => (
        <motion.div
          key={airport.iata_code}
          className="h-full"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.05 }}
        >
          <Link 
            href={`/airport/${airport.iata_code}`}
            onClick={(e) => handleAirportClick(e, airport.iata_code)}
          >
            <Card 
              hover 
              className={`p-6 relative h-full ${loadingAirport === airport.iata_code ? 'opacity-50' : ''}`}
            >
              {/* Overlay de loading */}
              <AnimatePresence>
                {loadingAirport === airport.iata_code && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm rounded-lg flex items-center justify-center z-10"
                  >
                    <div className="flex flex-col items-center gap-2">
                      <Loader2 className="w-8 h-8 text-blue-600 dark:text-blue-400 animate-spin" />
                      <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                        Loading airport...
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                {/* Info principal */}
                <div className="flex-1">
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                      <Plane className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
                        {airport.airport_name}
                      </h3>
                      <div className="flex flex-wrap items-center gap-3 text-sm text-gray-600 dark:text-gray-400">
                        <span className="flex items-center gap-1">
                          <MapPin className="w-4 h-4" />
                          {airport.city_name} {airport.country_name}
                        </span>
                        <span className="flex items-center gap-1">
                          <Globe className="w-4 h-4" />
                          {formatCode(airport?.iata_code, airport.icao_code)}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Bandera del país */}
                <div className="flex md:block lg:flex items-center gap-3 justify-end">
                  {airport.country_iso2 && (
                    <Image
                      src={`https://flagcdn.com/48x36/${airport.country_iso2.toLowerCase()}.png`}
                      alt={airport.country_name}
                      width={48}
                      height={36}
                      className="w-12 h-9 rounded shadow-sm"
                    />
                  )}
                  <div className="text-right">
                    <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                      {airport.iata_code}
                    </p>
                    {airport.icao_code && (
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        {airport.icao_code}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </Card>
          </Link>
        </motion.div>
      ))}
    </div>
  );
}