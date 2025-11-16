// Mock axios BEFORE any imports
jest.mock('axios', () => {
  // Create a shared mock that persists
  const mockGet = jest.fn();
  const mockPost = jest.fn();
  const mockPut = jest.fn();
  const mockDelete = jest.fn();
  const mockPatch = jest.fn();
  
  const mockAxiosInstance = {
    get: mockGet,
    post: mockPost,
    put: mockPut,
    delete: mockDelete,
    patch: mockPatch,
  };
  
  return {
    __esModule: true,
    default: {
      create: jest.fn(() => mockAxiosInstance),
      get: jest.fn(),
      post: jest.fn(),
      put: jest.fn(),
      delete: jest.fn(),
    },
  };
});

import axios from 'axios';
import { aviationAPI } from '@/lib/api/aviation-stack';

// Access the mocked axios
const mockedAxios = axios as jest.Mocked<typeof axios>;

describe('Integración API de Aviación', () => {
  let mockAxiosInstance: jest.Mocked<{
    get: jest.Mock;
    post: jest.Mock;
    put: jest.Mock;
    delete: jest.Mock;
  }>;
  
  beforeEach(() => {
    jest.clearAllMocks();
    // Get the instance that axios.create returns
    mockAxiosInstance = (mockedAxios.create as jest.Mock)();
  });

  it('obtiene aeropuertos con éxito', async () => {
    const mockResponse = {
      data: {
        data: [
          {
            airport_name: 'Test Airport',
            iata_code: 'TST',
            icao_code: 'TEST',
            country_name: 'Test Country',
            country_iso2: 'TC',
            city_name: 'Test City',
            timezone: 'UTC',
            latitude: 0,
            longitude: 0,
            gmt: '0',
            phone_number: null,
            geoname_id: null,
          }
        ],
        pagination: {
          limit: 20,
          offset: 0,
          count: 1,
          total: 1,
        }
      }
    };

    mockAxiosInstance.get.mockResolvedValue(mockResponse);

    const result = await aviationAPI.getAirports({ limit: 20, offset: 0 });
    
    expect(result.data).toHaveLength(1);
    expect(result.data[0].airport_name).toBe('Test Airport');
    expect(result.pagination.total).toBe(1);
  });

  it('gestiona errores de la API de forma adecuada', async () => {
    const errorMessage = 'Network Error';
    
    mockAxiosInstance.get.mockRejectedValue(new Error(errorMessage));

    await expect(aviationAPI.getAirports()).rejects.toThrow(errorMessage);
  });

  it('obtiene un aeropuerto específico por código IATA', async () => {
    const mockResponse = {
      data: {
        data: [{
          airport_name: 'JFK Airport',
          iata_code: 'JFK',
          icao_code: 'KJFK',
          country_name: 'USA',
          country_iso2: 'US',
          city_name: 'New York',
          timezone: 'America/New_York',
          latitude: 40.6413,
          longitude: -73.7781,
          gmt: '-5',
          phone_number: null,
          geoname_id: null,
        }]
      }
    };

    mockAxiosInstance.get.mockResolvedValue(mockResponse);

    const result = await aviationAPI.getAirportByCode('JFK');
    
    expect(result?.iata_code).toBe('JFK');
    expect(result?.airport_name).toBe('JFK Airport');
    expect(mockAxiosInstance.get).toHaveBeenCalledWith('/airports', {
      params: expect.objectContaining({
        search: 'JFK',
        limit: 1,
      }),
    });
  });

  it('devuelve null cuando no se encuentra el aeropuerto', async () => {
    const mockResponse = {
      data: {
        data: []
      }
    };

    mockAxiosInstance.get.mockResolvedValue(mockResponse);

    const result = await aviationAPI.getAirportByCode('INVALID');
    
    expect(result).toBeNull();
  });
});
