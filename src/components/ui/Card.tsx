// src/components/ui/Card.tsx
import { HTMLAttributes, forwardRef } from 'react';
import { cn } from '@/lib/utils/cn';
import { motion } from 'framer-motion';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  hover?: boolean;
}

// Contenedor con estilo (opcional hover animado con framer-motion)
export const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ className, hover = false, children, ...props }, ref) => {
    if (hover) {
      const MotionDiv = motion.div;
      // Extraer props conflictivos entre HTML y Framer Motion
      const { 
        onDrag: _onDrag, 
        onDragStart: _onDragStart, 
        onDragEnd: _onDragEnd, 
        onAnimationStart: _onAnimationStart, 
        onAnimationEnd: _onAnimationEnd,
        ...safeProps 
      } = props;
      
      return (
        <MotionDiv
          ref={ref}
          whileHover={{ scale: 1.02, y: -4 }}
          transition={{ type: 'spring', stiffness: 300 }}
          className={cn(
            'rounded-xl border border-gray-200 dark:border-gray-700',
            'bg-white dark:bg-gray-800 shadow-sm',
            'cursor-pointer hover:shadow-lg transition-shadow',
            className
          )}
          {...safeProps}
        >
          {children}
        </MotionDiv>
      );
    }

    return (
      <div
        ref={ref}
        className={cn(
          'rounded-xl border border-gray-200 dark:border-gray-700',
          'bg-white dark:bg-gray-800 shadow-sm',
          className
        )}
        {...props}
      >
        {children}
      </div>
    );
  }
);

Card.displayName = 'Card';