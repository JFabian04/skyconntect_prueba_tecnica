// src/app/airport/[code]/page.tsx
import { AirportDetailClient } from '@/components/airport/AirportDetailClient';
import { aviationAPI } from '@/lib/api/aviation-stack';
import type { Metadata } from 'next';

interface PageProps {
  params: Promise<{ code: string }>;
}

// Generar metadata dinámica para SEO
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const code = resolvedParams.code.toUpperCase();

  try {
    const airport = await aviationAPI.getAirportByCode(code);

    if (!airport) {
      return {
        title: `Aeropuerto ${code} - No encontrado`,
        description: `No se pudo encontrar el aeropuerto con el código ${code}.`,
      };
    }

    return {
      title: `${airport.airport_name} (${airport.iata_code}) - SkyConnect Explorer`,
      description: `Información detallada sobre ${airport.airport_name} en ${airport.city_name}, ${airport.country_name}. Ver ubicación, códigos, zona horaria y más.`,
      keywords: [
        airport.airport_name,
        airport.iata_code,
        airport.icao_code || '',
        airport.city_name,
        airport.country_name,
        'información de aeropuerto',
        'información de vuelo',
      ].filter(Boolean),
      openGraph: {
        title: `${airport.airport_name} (${airport.iata_code})`,
        description: `${airport.city_name}, ${airport.country_name}`,
        type: 'website',
      },
    };
  } catch {
    return {
      title: `Aeropuerto ${code} - SkyConnect Explorer`,
      description: `Información sobre el aeropuerto ${code}`,
    };
  }
}

// Server Component con SSR
export default async function AirportDetailPage({ params }: PageProps) {
  const resolvedParams = await params;
  const code = resolvedParams.code.toUpperCase();

  // El cliente manejará la validación para evitar rate limiting en build
  return <AirportDetailClient code={code} />;
}