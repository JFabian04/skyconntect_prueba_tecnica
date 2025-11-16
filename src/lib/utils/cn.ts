// src/lib/utils/cn.ts
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

// Helper para concatenar y mergear clases Tailwind (clsx + twMerge)
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}