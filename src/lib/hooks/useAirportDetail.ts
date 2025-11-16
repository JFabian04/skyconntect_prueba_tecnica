// src/lib/hooks/useAirportDetail.ts
import { useQuery } from '@tanstack/react-query';
import { aviationAPI } from '@/lib/api/aviation-stack';

// Hook para obtener datos de un aeropuerto por código
export const useAirportDetail = (code: string) => {
  return useQuery({
    queryKey: ['airport', code],
    queryFn: () => aviationAPI.getAirportByCode(code),
    enabled: !!code,
    staleTime: 10 * 60 * 1000, // 10 minutos
    retry: 2,
  });
};