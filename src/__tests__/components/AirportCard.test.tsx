import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { AirportTable } from '@/components/airport/AirportTable';
import { Airport } from '@/types/airport';

const mockAirports: Airport[] = [
  {
    airport_name: 'John F Kennedy International Airport',
    iata_code: 'JFK',
    icao_code: 'KJFK',
    country_name: 'United States',
    country_iso2: 'US',
    city_name: 'New York',
    timezone: 'America/New_York',
    latitude: 40.6413,
    longitude: -73.7781,
    gmt: '-5',
    phone_number: null,
    geoname_id: null,
  },
  {
    airport_name: 'Los Angeles International Airport',
    iata_code: 'LAX',
    icao_code: 'KLAX',
    country_name: 'United States',
    country_iso2: 'US',
    city_name: 'Los Angeles',
    timezone: 'America/Los_Angeles',
    latitude: 33.9425,
    longitude: -118.408,
    gmt: '-8',
    phone_number: null,
    geoname_id: null,
  }
];

describe('Componente Tabla de Aeropuertos', () => {
  it('renderiza skeletons de carga cuando isLoading es true', () => {
    const { container } = render(<AirportTable airports={[]} isLoading={true} />);
    
    const skeletons = container.querySelectorAll('.animate-pulse');
    expect(skeletons.length).toBeGreaterThan(0);
  });

  it('muestra estado vacío cuando no se encuentran aeropuertos', () => {
    render(<AirportTable airports={[]} isLoading={false} />);
    
    expect(screen.getByText(/No se encontraron aeropuertos/i)).toBeInTheDocument();
    expect(screen.getByText(/Puedes intentarlo más tarde/i)).toBeInTheDocument();
  });

  it('renders list of airports correctly', () => {
    render(<AirportTable airports={mockAirports} isLoading={false} />);
    
    expect(screen.getByText('John F Kennedy International Airport')).toBeInTheDocument();
    expect(screen.getByText('Los Angeles International Airport')).toBeInTheDocument();
  });

  it('displays airport codes', () => {
    render(<AirportTable airports={mockAirports} isLoading={false} />);
    
    const jfkElements = screen.getAllByText(/JFK/i);
    const laxElements = screen.getAllByText(/LAX/i);
    
    expect(jfkElements.length).toBeGreaterThan(0);
    expect(laxElements.length).toBeGreaterThan(0);
  });

  it('displays city and country information', () => {
    render(<AirportTable airports={mockAirports} isLoading={false} />);
    
    const newYorkElements = screen.getAllByText(/New York/i);
    const losAngelesElements = screen.getAllByText(/Los Angeles/i);
    
    expect(newYorkElements.length).toBeGreaterThan(0);
    expect(losAngelesElements.length).toBeGreaterThan(0);
  });

  it('renders clickable links for each airport', () => {
    render(<AirportTable airports={mockAirports} isLoading={false} />);
    
    const links = screen.getAllByRole('link');
    expect(links.length).toBeGreaterThan(0);
  });
});