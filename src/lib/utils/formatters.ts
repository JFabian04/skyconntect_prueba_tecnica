// src/lib/utils/formatters.ts
// Formatea zona horaria y GMT
export const formatTimezone = (timezone: string | null, gmt: string | null): string => {
  if (!timezone && !gmt) return 'No disponible';
  if (timezone && gmt) return `${timezone} (${gmt})`;
  return timezone || gmt || 'No disponible';
};

// Formatea coordenadas lat/lon a string legible
export const formatCoordinates = (lat: number, lon: number): string => {
  const latDir = lat >= 0 ? 'Norte' : 'Sur';
  const lonDir = lon >= 0 ? 'Este' : 'Oeste';
  return `${Math.abs(lat).toFixed(4)}° ${latDir}, ${Math.abs(lon).toFixed(4)}° ${lonDir}`;
};

// Formatea códigos IATA/ICAO para display
export const formatCode = (iata: string, icao: string | null): string => {
  if (iata && icao) return `${iata} / ${icao}`;
  return iata || icao || 'No disponible';
};