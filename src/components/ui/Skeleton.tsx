// src/components/ui/Skeleton.tsx
import { HTMLAttributes } from 'react';
import { cn } from '@/lib/utils/cn';

type SkeletonProps = HTMLAttributes<HTMLDivElement>;

// Placeholder animado usado durante cargas
export function Skeleton({ className, ...props }: SkeletonProps) {
  return (
    <div
      className={cn('animate-pulse rounded-md bg-gray-200 dark:bg-gray-700', className)}
      {...props}
    />
  );
}