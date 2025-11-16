// src/app/api/airports/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { airportsCache } from '@/lib/cache/airports-cache';
import { Airport } from '@/types/airport';

// Support both env var names (legacy and new)
const AVIATIONSTACK_API_KEY = process.env.NEXT_PUBLIC_AVIATIONSTACK_KEY || process.env.NEXT_PUBLIC_AVIATIONSTACK_API_KEY;
const AVIATIONSTACK_BASE_URL = 'https://api.aviationstack.com/v1';

async function fetchAllAirports(): Promise<Airport[]> {
  const cachedAirports = await airportsCache.get();
  if (cachedAirports && cachedAirports.length > 0) {
    return cachedAirports;
  }
  // Si el cache existe pero es vacio se refresca
  if (cachedAirports && cachedAirports.length === 0) {
    airportsCache.clear();
  }

  const allAirports: Airport[] = [];
  let offset = 0;
  const limit = 100;
  let hasMore = true;

  while (hasMore) {
    if (!AVIATIONSTACK_API_KEY) {
      throw new Error('AviationStack API key is not configured');
    }

    const url = `${AVIATIONSTACK_BASE_URL}/airports?access_key=${AVIATIONSTACK_API_KEY}&limit=${limit}&offset=${offset}`;

    const response = await fetch(url);
    if (!response.ok) {
      const text = await response.text();
      console.error('AviationStack fetch error', response.status, text);
      throw new Error('AviationStack fetch failed');
    }

    const data = await response.json();

    if (data?.data && Array.isArray(data.data) && data.data.length > 0) {
      allAirports.push(...data.data);
      offset += limit;

      if (data.data.length < limit) {
        hasMore = false;
      }
    } else {
      hasMore = false;
    }
  }

  // Only cache when we actually fetched airports
  if (allAirports.length > 0) {
    airportsCache.set(allAirports);
  }

  return allAirports;
}

// API Route que devuelve aeropuertos con búsqueda y paginación
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const search = searchParams.get('search')?.toLowerCase() || '';
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '8');

    const allAirports = await fetchAllAirports();

    const filtered = search
      ? allAirports.filter((airport: Airport) => {
          const name = airport.airport_name?.toLowerCase() || '';
          const iata = airport.iata_code?.toLowerCase() || '';
          const icao = airport.icao_code?.toLowerCase() || '';
          const city = airport.city_name?.toLowerCase() || '';
          
          return name.includes(search) || 
                 iata.includes(search) || 
                 icao.includes(search) ||
                 city.includes(search);
        })
      : allAirports;

    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    const paginated = filtered.slice(startIndex, endIndex);

    return NextResponse.json({
      data: paginated,
      pagination: {
        total: filtered.length,
        page,
        limit,
        totalPages: Math.ceil(filtered.length / limit),
      },
    });
  } catch (_error) {
    return NextResponse.json(
      { error: 'Failed to fetch airports' },
      { status: 500 }
    );
  }
}