import { forwardRef } from 'react';
import { cn } from '@/lib/utils';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  glow?: boolean;
  glowColor?: string;
  onClick?: () => void;
}

export const GlassCard = forwardRef<HTMLDivElement, GlassCardProps>(
  ({ children, className, onClick }, ref) => (
    <div ref={ref} className={cn('surface-panel', className)} onClick={onClick}>
      {children}
    </div>
  )
);
GlassCard.displayName = 'GlassCard';
