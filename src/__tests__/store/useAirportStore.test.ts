import { renderHook, act } from '@testing-library/react';
import { useAirportStore } from '@/store/airport-store';

// Desmockear el store para estos tests específicos
jest.unmock('@/store/airport-store');

describe('Store de Aeropuertos', () => {
  beforeEach(() => {
    // Limpiar el store antes de cada test
    const { result } = renderHook(() => useAirportStore());
    act(() => {
      result.current.clearHistory();
    });
  });

  it('inicializa con historial de búsqueda vacío', () => {
    const { result } = renderHook(() => useAirportStore());
    
    expect(result.current.searchHistory).toEqual([]);
  });

  it('agrega término de búsqueda al historial', () => {
    const { result } = renderHook(() => useAirportStore());
    
    act(() => {
      result.current.addToHistory('JFK Airport');
    });

    expect(result.current.searchHistory).toContain('JFK Airport');
    expect(result.current.searchHistory).toHaveLength(1);
  });

  it('evita entradas duplicadas en el historial', () => {
    const { result } = renderHook(() => useAirportStore());
    
    act(() => {
      result.current.addToHistory('LAX');
      result.current.addToHistory('LAX');
    });

    expect(result.current.searchHistory).toHaveLength(1);
    expect(result.current.searchHistory[0]).toBe('LAX');
  });

  it('limita el historial al máximo de elementos (10)', () => {
    const { result } = renderHook(() => useAirportStore());
    
    act(() => {
      for (let i = 0; i < 15; i++) {
        result.current.addToHistory(`Airport ${i}`);
      }
    });

    expect(result.current.searchHistory.length).toBeLessThanOrEqual(10);
  });

  it('borra todo el historial', () => {
    const { result } = renderHook(() => useAirportStore());
    
    act(() => {
      result.current.addToHistory('JFK');
      result.current.addToHistory('LAX');
      result.current.clearHistory();
    });

    expect(result.current.searchHistory).toEqual([]);
  });

  it('alternar modo oscuro', () => {
    const { result } = renderHook(() => useAirportStore());
    const initialDarkMode = result.current.darkMode;
    
    act(() => {
      result.current.toggleDarkMode();
    });

    expect(result.current.darkMode).toBe(!initialDarkMode);
  });

  it('gestiona el estado de carga', () => {
    const { result } = renderHook(() => useAirportStore());
    
    act(() => {
      result.current.setIsLoading(true);
    });

    expect(result.current.isLoading).toBe(true);

    act(() => {
      result.current.setIsLoading(false);
    });

    expect(result.current.isLoading).toBe(false);
  });

  it('gestiona el estado de error', () => {
    const { result } = renderHook(() => useAirportStore());
    
    act(() => {
      result.current.setError('Test error');
    });

    expect(result.current.error).toBe('Test error');

    act(() => {
      result.current.setError(null);
    });

    expect(result.current.error).toBeNull();
  });

  it('no agrega términos de búsqueda vacíos', () => {
    const { result } = renderHook(() => useAirportStore());
    
    act(() => {
      result.current.addToHistory('   ');
    });

    expect(result.current.searchHistory).toHaveLength(0);
  });
});