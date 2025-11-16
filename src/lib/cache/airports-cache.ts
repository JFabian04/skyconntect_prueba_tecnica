// src/lib/cache/airports-cache.ts
import { Airport } from '@/types/airport';

interface CacheData {
  airports: Airport[];
  timestamp: number;
}

const CACHE_DURATION = 1000 * 60 * 60; // 1 hora

class AirportsCache {
  private cache: CacheData | null = null;

  async get(): Promise<Airport[] | null> {
    // Obtener del caché en memoria
    if (this.cache && Date.now() - this.cache.timestamp < CACHE_DURATION) {
      return this.cache.airports;
    }
    return null;
  }

  set(airports: Airport[]): void {
    this.cache = {
      airports,
      timestamp: Date.now(),
    };
    console.log(`Caché actualizado con ${airports.length} aeropuertos`);
  }

  clear(): void {
    this.cache = null;
    console.log('Caché limpiado');
  }

  isValid(): boolean {
    return this.cache !== null && Date.now() - this.cache.timestamp < CACHE_DURATION;
  }
}

// Caché en memoria para lista de aeropuertos (TTL 1 hora)
export const airportsCache = new AirportsCache();