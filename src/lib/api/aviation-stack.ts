// src/lib/api/aviation-stack.ts
import axios from 'axios';
import { AviationstackResponse, AirportFilters } from '@/types/airport';

const apiClient = axios.create({
  baseURL: '/api',
});
// Cliente que expone métodos para consumir la API de aeropuertos
export const aviationAPI = {
  // Obtener lista de aeropuertos con filtros
  // Consume nuestro API Route interno que maneja caché y búsqueda
  getAirports: async (filters?: AirportFilters): Promise<AviationstackResponse> => {
    try {
      const page = filters?.offset 
        ? Math.floor(filters.offset / (filters.limit || 8)) + 1 
        : 1;

      const response = await apiClient.get<AviationstackResponse>('/airports', {
        params: {
          limit: filters?.limit || 8,
          page,
          search: filters?.search,
        },
      });
      
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  // Obtener aeropuerto por código IATA
  getAirportByCode: async (code: string) => {
    try {
      const response = await apiClient.get<AviationstackResponse>('/airports', {
        params: {
          search: code,
          limit: 1,
        },
      });
      
      return response.data.data[0] || null;
    } catch (error) {
      throw error;
    }
  },
};