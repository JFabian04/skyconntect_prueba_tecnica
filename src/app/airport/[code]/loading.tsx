// src/app/airport/[code]/loading.tsx
'use client';

import { Skeleton } from '@/components/ui/Skeleton';
import { Card } from '@/components/ui/Card';
import { motion } from 'framer-motion';
import { Plane, Loader2 } from 'lucide-react';

export default function Loading() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50/85 to-indigo-100 dark:from-gray-900/70 dark:to-gray-800">
      {/* Loader principal animado */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="fixed inset-0 bg-white/50 dark:bg-gray-900/50 backdrop-blur-sm z-50 flex items-center justify-center"
      >
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="flex flex-col items-center gap-4"
        >
          <div className="relative">
            <Loader2 className="w-16 h-16 text-blue-600 dark:text-blue-400 animate-spin" />
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-0 flex items-center justify-center"
            >
              <Plane className="w-8 h-8 text-blue-600 dark:text-blue-400" />
            </motion.div>
          </div>
          <div className="text-center">
            <p className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
              Cargando detalles del aeropuerto
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Por favor espera un momento...
            </p>
          </div>
        </motion.div>
      </motion.div>

      <div className="container mx-auto px-4 py-12">
        <Skeleton className="h-10 w-32 mb-8" />
        
        <Card className="p-8 mb-8">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex items-start gap-4 flex-1">
              <Skeleton className="w-16 h-16 rounded-xl" />
              <div className="flex-1">
                <Skeleton className="h-10 w-3/4 mb-3" />
                <Skeleton className="h-6 w-1/2" />
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Skeleton className="w-20 h-15 rounded" />
              <Skeleton className="w-16 h-16" />
            </div>
          </div>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 auto-rows-fr">
          <Card className="p-6 h-full">
            <Skeleton className="h-8 w-48 mb-6" />
            <div className="space-y-4">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="flex items-start gap-3">
                  <Skeleton className="w-5 h-5" />
                  <div className="flex-1">
                    <Skeleton className="h-4 w-24 mb-2" />
                    <Skeleton className="h-6 w-3/4" />
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-6 h-full">
            <Skeleton className="h-8 w-48 mb-6" />
            <Skeleton className="h-[400px] w-full rounded-xl" />
          </Card>
        </div>
      </div>
    </div>
  );
}