// src/components/layout/Header.tsx
'use client';

import { Moon, Sun, Plane } from 'lucide-react';
import { motion } from 'framer-motion';
import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';
import Link from 'next/link';

// Header del sitio — incluye logo y toggle de tema (dark/light)
export function Header() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  // Evita hydration mismatch con SSR
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    // Renderiza placeholder durante SSR
    return (
      <header className="sticky top-0 z-50 w-full border-b border-gray-200 dark:border-gray-800 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md">
        <div className="container mx-auto px-4 py-3 md:py-4 flex items-center justify-between gap-2">
          <Link href="/" className="flex items-center gap-2 md:gap-3 min-w-0">
            <Plane className="w-6 h-6 md:w-8 md:h-8 text-blue-600 flex-shrink-0" />
            <div className="min-w-0">
              <h1 className="text-lg md:text-2xl font-bold text-gray-900 dark:text-white truncate">
                SkyConnect Explorer
              </h1>
              <p className="text-xs md:text-sm text-gray-600 dark:text-gray-400 hidden sm:block">
                Explora aeropuertos en todo el mundo
              </p>
            </div>
          </Link>
          <div className="w-9 h-9 md:w-11 md:h-11" />
        </div>
      </header>
    );
  }

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="sticky top-0 z-50 w-full border-b border-gray-200 dark:border-gray-800 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md"
    >
      <div className="container mx-auto px-4 py-3 md:py-4 flex items-center justify-between gap-2">
        <Link href="/" className="flex items-center gap-2 md:gap-3 group min-w-0">
          <motion.div
            whileHover={{ rotate: 45, scale: 1.1 }}
            transition={{ type: 'spring', stiffness: 300 }}
          >
            <Plane className="w-6 h-6 md:w-8 md:h-8 text-blue-600 dark:text-blue-400 flex-shrink-0" />
          </motion.div>
          <div className="min-w-0">
            <h1 className="text-lg md:text-2xl font-bold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors truncate">
              SkyConnect Explorer
            </h1>
            <p className="text-xs md:text-sm text-gray-600 dark:text-gray-400 hidden sm:block">
              Explora aeropuertos en todo el mundo
            </p>
          </div>
        </Link>

        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          className="p-2 md:p-3 rounded-full bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors flex-shrink-0"
          aria-label="Toggle dark mode"
        >
          {theme === 'dark' ? (
            <Sun className="w-4 h-4 md:w-5 md:h-5 text-yellow-500" />
          ) : (
            <Moon className="w-4 h-4 md:w-5 md:h-5 text-gray-700" />
          )}
        </motion.button>
      </div>
    </motion.header>
  );
}