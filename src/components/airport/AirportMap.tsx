// src/components/airport/AirportMap.tsx
'use client';

import { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { Icon } from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Airport } from '@/types/airport';

interface AirportMapProps {
  airport: Airport;
}

// Fix para los iconos de Leaflet en Next.js
const customIcon = new Icon({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

// Mapa interactivo para mostrar la ubicación de un aeropuerto
export function AirportMap({ airport }: AirportMapProps) {
  useEffect(() => {
    // Fix para Leaflet en SSR
    delete (Icon.Default.prototype as unknown as Record<string, unknown>)._getIconUrl;
  }, []);

  if (!airport.latitude || !airport.longitude) {
    return (
      <div className="w-full h-[400px] bg-gray-100 dark:bg-gray-800 rounded-xl flex items-center justify-center">
        <p className="text-gray-500 dark:text-gray-400">Datos de ubicación no disponibles</p>
      </div>
    );
  }

  return (
    <div className="w-full h-[400px] rounded-xl overflow-hidden shadow-lg border border-gray-200 dark:border-gray-700">
      <MapContainer
        center={[airport.latitude, airport.longitude]}
        zoom={13}
        scrollWheelZoom={false}
        style={{ height: '100%', width: '100%' }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <Marker position={[airport.latitude, airport.longitude]} icon={customIcon}>
          <Popup>
            <div className="text-center">
              <p className="font-bold">{airport.airport_name}</p>
              <p className="text-sm text-gray-600">{airport.iata_code}</p>
              <p className="text-xs text-gray-500">
                {airport.city_name}, {airport.country_name}
              </p>
            </div>
          </Popup>
        </Marker>
      </MapContainer>
    </div>
  );
}