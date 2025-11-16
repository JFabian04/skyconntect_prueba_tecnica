// src/app/page.tsx
import { AirportListClient } from '@/components/airport/AirportListClient';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'SkyConnect Explorer - Descubre Aeropuertos en Todo el Mundo',
  description: 'Busca entre miles de aeropuertos y explora información detallada sobre cada uno. Encuentra aeropuertos por nombre, código, ciudad o país.',
  keywords: ['aeropuertos', 'aviación', 'viajes', 'búsqueda de aeropuertos', 'códigos IATA', 'información de vuelos'],
  openGraph: {
    title: 'SkyConnect Explorer - Descubre Aeropuertos en Todo el Mundo',
    description: 'Busca entre miles de aeropuertos y explora información detallada sobre cada uno.',
    type: 'website',
  },
};

// ISR: Revalidar cada hora (3600 segundos)
export const revalidate = 3600;

export default function Home() {
  return (
    <main
className="min-h-screen bg-center bg-cover bg-no-repeat 
    bg-[url('/bg-light.jpg')] dark:bg-[url('/bg-dark.jpg')]"
    >
      <div className="min-h-screen bg-transparent">
        <AirportListClient />
      </div>
    </main>
  );
}