import '@testing-library/jest-dom';

// Suprimir console.error inmediatamente para capturar todos los mensajes
const originalError = console.error;
console.error = (...args) => {
  // Ignorar advertencias comunes en tests
  if (
    typeof args[0] === 'string' &&
    (args[0].includes('React does not recognize') ||
     args[0].includes('NEXT_PUBLIC_AVIATIONSTACK_KEY') ||
     args[0].includes('Error fetching'))
  ) {
    return;
  }
  originalError.call(console, ...args);
};

// Mock de next/navigation
jest.mock('next/navigation', () => ({
  useRouter() {
    return {
      push: jest.fn(),
      replace: jest.fn(),
      prefetch: jest.fn(),
      back: jest.fn(),
      pathname: '/',
      query: {},
      asPath: '/',
    };
  },
  usePathname() {
    return '/';
  },
  useSearchParams() {
    return new URLSearchParams();
  },
}));

// Mock de framer-motion
jest.mock('framer-motion', () => ({
  motion: {
    div: ({ children, ...props }) => <div {...props}>{children}</div>,
    button: ({ children, ...props }) => <button {...props}>{children}</button>,
    section: ({ children, ...props }) => <section {...props}>{children}</section>,
    article: ({ children, ...props }) => <article {...props}>{children}</article>,
  },
  AnimatePresence: ({ children }) => <>{children}</>,
}));

// Mock de react-leaflet
jest.mock('react-leaflet', () => ({
  MapContainer: ({ children }) => <div data-testid="map-container">{children}</div>,
  TileLayer: () => <div data-testid="tile-layer" />,
  Marker: () => <div data-testid="marker" />,
  Popup: ({ children }) => <div data-testid="popup">{children}</div>,
  useMap: () => ({
    setView: jest.fn(),
  }),
}));

// Mock de leaflet
jest.mock('leaflet', () => ({
  icon: jest.fn(() => ({})),
}));

// Mock del store de Zustand (NUEVO - muy importante)
jest.mock('@/store/airport-store', () => ({
  useAirportStore: jest.fn(() => ({
    searchHistory: [],
    addToHistory: jest.fn(),
    clearHistory: jest.fn(),
    darkMode: false,
    toggleDarkMode: jest.fn(),
    isLoading: false,
    setIsLoading: jest.fn(),
    error: null,
    setError: jest.fn(),
  })),
}));

global.fetch = jest.fn();