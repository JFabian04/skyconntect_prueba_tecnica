// src/lib/hooks/useAirports.ts
import { useQuery } from '@tanstack/react-query';
import { aviationAPI } from '@/lib/api/aviation-stack';
import { AirportFilters } from '@/types/airport';

// Hook para obtener la lista de aeropuertos (react-query)
export const useAirports = (filters?: AirportFilters) => {
  return useQuery({
    queryKey: ['airports', filters],
    queryFn: () => aviationAPI.getAirports(filters),
    staleTime: 5 * 60 * 1000, // 5 minutos
    retry: 2,
  });
};