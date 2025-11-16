// src/types/airport.ts
// Tipado de un aeropuerto (propiedades usadas en la app)
export interface Airport {
  id?: number | string;
  gmt: string | null;
  airport_id?: number | string;
  iata_code: string;
  city_iata_code?: string;
  icao_code: string;
  country_iso2: string;
  geoname_id: null;
  latitude: number;
  longitude: number;
  airport_name: string;
  country_name: string;
  phone_number: null;
  timezone: string;
  city_name: string;
}

// Estructura de respuesta de la API (paginación + datos)
export interface AviationstackResponse {
  pagination: {
    limit: number;
    offset: number;
    count: number;
    total: number;
  };
  data: Airport[];
}

// Filtros permitidos para buscar aeropuertos
export interface AirportFilters {
  search?: string;
  limit?: number;
  offset?: number;
}