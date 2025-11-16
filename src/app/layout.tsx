// src/app/layout.tsx
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Providers } from './providers';
import { Header } from '@/components/layout/Header';
import { NavigationProvider } from '@/components/providers/NavigationProvider';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'SkyConnect Explorer - Encuentra Aeropuertos en Todo el Mundo',
  description: 'Busca y explora aeropuertos de todo el mundo con información detallada y mapas',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body className={`${inter.className} bg-white dark:bg-gray-900 transition-colors`}>
        <Providers>
          <Header />
          <NavigationProvider>
            <main className="min-h-screen">{children}</main>
          </NavigationProvider>
        </Providers>
      </body>
    </html>
  );
}