// src/components/airport/AirportDetailClient.tsx
'use client';

import { useAirportDetail } from '@/lib/hooks/useAirportDetail';
import { AirportMap } from '@/components/airport/AirportMap';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Skeleton } from '@/components/ui/Skeleton';
import { Tabs } from '@/components/ui/Tabs';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  MapPin,
  Globe,
  Clock,
  Phone,
  Navigation,
  Plane,
  Info,
} from 'lucide-react';
import Link from 'next/link';
import { formatTimezone, formatCoordinates } from '@/lib/utils/formatters';
import { useEffect, useState } from 'react';

interface AirportDetailClientProps {
  code: string;
}
// Componente cliente que muestra detalles del aeropuerto y hora local
export function AirportDetailClient({ code }: AirportDetailClientProps) {
  const { data: airport, isLoading, error } = useAirportDetail(code);
  const [localTime, setLocalTime] = useState<string>('');
  const [localDate, setLocalDate] = useState<string>('');

  // Calcular hora y fecha local del aeropuerto
  useEffect(() => {
    if (!airport?.timezone) return;

    const updateTime = () => {
      try {
        const now = new Date();
        
        // Formatear hora
        const timeFormatter = new Intl.DateTimeFormat('es-ES', {
          timeZone: airport.timezone,
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        });
        setLocalTime(timeFormatter.format(now));

        // Formatear fecha
        const dateFormatter = new Intl.DateTimeFormat('es-ES', {
          timeZone: airport.timezone,
          weekday: 'long',
          year: 'numeric',
          month: 'long',
          day: 'numeric',
        });
        setLocalDate(dateFormatter.format(now));
      } catch {
        setLocalTime('No disponible');
        setLocalDate('No disponible');
      }
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, [airport?.timezone]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
        <div className="container mx-auto px-4 py-12">
          <Skeleton className="h-10 w-32 mb-8" />
          <Skeleton className="h-64 w-full mb-8" />
          <Skeleton className="h-96 w-full" />
        </div>
      </div>
    );
  }

  if (error || !airport) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
        <div className="container mx-auto px-4 py-12">
          <Card className="p-12 text-center">
            <Plane className="w-16 h-16 mx-auto text-gray-400 dark:text-gray-600 mb-4" />
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
              Aeropuerto No Encontrado
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              No se pudo encontrar el aeropuerto con el código &quot;{code}&quot;.
            </p>
            <Link href="/">
              <Button variant="primary">
                <div className="flex items-center">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Volver a la Búsqueda
                </div>
              </Button>
            </Link>
          </Card>
        </div>
      </div>
    );
  }

  const tabs = [
    { id: 'general', label: 'General', icon: <Info className="w-5 h-5" /> },
    { id: 'ubicacion', label: 'Ubicación', icon: <MapPin className="w-5 h-5" /> },
    { id: 'horario', label: 'Zona Horaria', icon: <Clock className="w-5 h-5" /> },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="min-h-screen bg-gradient-to-br from-blue-50/85 to-indigo-100 dark:from-gray-900/70 dark:to-gray-800"
    >
      <div className="container mx-auto px-4 py-12">
        {/* Back Button */}
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
          <Link href="/">
            <Button variant="ghost" className="mb-8">
             <div className="flex items-center">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Regresar
                </div>
            </Button>
          </Link>
        </motion.div>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card className="p-6 sm:p-8 mb-8">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="flex items-start gap-4 flex-1 min-w-0">
                <div className="p-3 sm:p-4 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex-shrink-0">
                  <Plane className="w-8 h-8 sm:w-10 sm:h-10 text-blue-600 dark:text-blue-400" />
                </div>
                <div className="flex-1 min-w-0">
                  <h1
                    className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-2 leading-tight overflow-hidden"
                    style={{
                      display: '-webkit-box',
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: 'vertical',
                    }}
                  >
                    {airport.airport_name}
                  </h1>
                  <div className="flex flex-wrap items-center gap-3 text-sm sm:text-base text-gray-600 dark:text-gray-400">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      {airport.country_name}
                    </span>
                    {airport.city_iata_code && (
                      <span className="text-gray-400">•</span>
                    )}
                    {airport.city_iata_code && (
                      <span>Ciudad: {airport.city_iata_code}</span>
                    )}
                  </div>
                </div>
              </div>

              {/* IATA/ICAO Codes Badge */}
              <div className="flex flex-col items-end flex-shrink-0">
                <p className="text-3xl sm:text-4xl font-bold text-blue-600 dark:text-blue-400">
                  {airport.iata_code}
                </p>
                {airport.icao_code && (
                  <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">
                    ICAO: {airport.icao_code}
                  </p>
                )}
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card className="p-6">
            <Tabs tabs={tabs}>
              {/* Tab 1: General */}
              <div className="space-y-4">
                <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-4">
                  Información General
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 auto-rows-fr">
                  {/* Ensure cell stretches to full row height */}
                  <div className="flex items-start gap-3 p-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg h-full">
                    <Globe className="w-5 h-5 text-blue-600 dark:text-blue-400 mt-1 flex-shrink-0" />
                    <div className="min-w-0">
                      <p className="text-sm text-gray-500 dark:text-gray-400">Código IATA</p>
                      <p className="text-lg font-semibold text-gray-900 dark:text-white break-all">
                        {airport.iata_code}
                      </p>
                    </div>
                    </div>

                  {airport.icao_code && (
                    <div className="flex items-start gap-3 p-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg h-full">
                      <Globe className="w-5 h-5 text-blue-600 dark:text-blue-400 mt-1 flex-shrink-0" />
                      <div className="min-w-0">
                        <p className="text-sm text-gray-500 dark:text-gray-400">Código ICAO</p>
                        <p className="text-lg font-semibold text-gray-900 dark:text-white break-all">
                          {airport.icao_code}
                        </p>
                      </div>
                    </div>
                  )}

                  <div className="flex items-start gap-3 p-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg h-full">
                    <MapPin className="w-5 h-5 text-blue-600 dark:text-blue-400 mt-1 flex-shrink-0" />
                    <div className="min-w-0">
                      <p className="text-sm text-gray-500 dark:text-gray-400">País</p>
                      <p className="text-lg font-semibold text-gray-900 dark:text-white break-words">
                        {airport.country_name || 'No disponible'}
                      </p>
                    </div>
                  </div>

                  {airport.city_iata_code && (
                    <div className="flex items-start gap-3 p-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg h-full">
                      <MapPin className="w-5 h-5 text-blue-600 dark:text-blue-400 mt-1 flex-shrink-0" />
                      <div className="min-w-0">
                        <p className="text-sm text-gray-500 dark:text-gray-400">Ciudad IATA</p>
                        <p className="text-lg font-semibold text-gray-900 dark:text-white break-all">
                          {airport.city_iata_code}
                        </p>
                      </div>
                    </div>
                  )}

                  {airport.phone_number && (
                    <div className="flex items-start gap-3 p-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg sm:col-span-2 h-full">
                      <Phone className="w-5 h-5 text-blue-600 dark:text-blue-400 mt-1 flex-shrink-0" />
                      <div className="min-w-0">
                        <p className="text-sm text-gray-500 dark:text-gray-400">Teléfono</p>
                        <p className="text-lg font-semibold text-gray-900 dark:text-white break-all">
                          {airport.phone_number}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Tab 2: Ubicación */}
              <div className="space-y-6">
                <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-4">
                  Ubicación
                </h2>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6 auto-rows-fr">
                  {airport.latitude && (
                    <div className="flex items-start gap-3 p-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg h-full">
                      <Navigation className="w-5 h-5 text-blue-600 dark:text-blue-400 mt-1 flex-shrink-0" />
                      <div className="min-w-0">
                        <p className="text-sm text-gray-500 dark:text-gray-400">Latitud</p>
                        <p className="text-lg font-semibold text-gray-900 dark:text-white break-all">
                          {airport.latitude}°
                        </p>
                      </div>
                    </div>
                  )}

                  {airport.longitude && (
                    <div className="flex items-start gap-3 p-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg h-full">
                      <Navigation className="w-5 h-5 text-blue-600 dark:text-blue-400 mt-1 flex-shrink-0" />
                      <div className="min-w-0">
                        <p className="text-sm text-gray-500 dark:text-gray-400">Longitud</p>
                        <p className="text-lg font-semibold text-gray-900 dark:text-white break-all">
                          {airport.longitude}°
                        </p>
                      </div>
                    </div>
                  )}

                  {airport.latitude && airport.longitude && (
                    <div className="flex items-start gap-3 p-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg sm:col-span-2 h-full">
                      <MapPin className="w-5 h-5 text-blue-600 dark:text-blue-400 mt-1 flex-shrink-0" />
                      <div className="min-w-0">
                        <p className="text-sm text-gray-500 dark:text-gray-400">Coordenadas</p>
                        <p className="text-lg font-semibold text-gray-900 dark:text-white break-all">
                          {formatCoordinates(airport.latitude, airport.longitude)}
                        </p>
                      </div>
                    </div>
                  )}
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                    Mapa
                  </h3>
                  <AirportMap airport={airport} />
                </div>
              </div>

              {/* Tab 3: Zona Horaria */}
              <div className="space-y-4">
                <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-4">
                  Información de Zona Horaria
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 auto-rows-fr">
                  {airport.timezone && (
                    <div className="flex items-start gap-3 p-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg sm:col-span-2 h-full">
                      <Clock className="w-5 h-5 text-blue-600 dark:text-blue-400 mt-1 flex-shrink-0" />
                      <div className="min-w-0">
                        <p className="text-sm text-gray-500 dark:text-gray-400">Zona Horaria</p>
                        <p className="text-lg font-semibold text-gray-900 dark:text-white break-all">
                          {formatTimezone(airport.timezone, airport.gmt)}
                        </p>
                      </div>
                    </div>
                  )}

                  {localTime && (
                    <div className="flex items-start gap-3 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg sm:col-span-2 border-2 border-blue-200 dark:border-blue-800 h-full">
                      <Clock className="w-5 h-5 text-blue-600 dark:text-blue-400 mt-1 flex-shrink-0" />
                      <div className="min-w-0 w-full">
                        <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">Hora Local Actual</p>
                        {localDate && (
                          <p className="text-base sm:text-md text-gray-700 dark:text-gray-300 mb-2 capitalize">
                            {localDate}
                          </p>
                        )}
                        <p className="text-3xl sm:text-2xl font-bold text-blue-600 dark:text-blue-400 tabular-nums">
                          {localTime}
                        </p>
                      </div>
                    </div>
                  )}

                  {airport.gmt && (
                    <div className="flex items-start gap-3 p-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg h-full">
                      <Globe className="w-5 h-5 text-blue-600 dark:text-blue-400 mt-1 flex-shrink-0" />
                      <div className="min-w-0">
                        <p className="text-sm text-gray-500 dark:text-gray-400">Offset GMT</p>
                        <p className="text-lg font-semibold text-gray-900 dark:text-white">
                          GMT {airport.gmt > '0' ? '+' : ''}{airport.gmt}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </Tabs>
          </Card>
        </motion.div>
      </div>
    </motion.div>
  );
}
