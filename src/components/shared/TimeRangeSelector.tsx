'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { TIME_RANGES } from '@/data/indices';

interface TimeRangeSelectorProps {
  value: string;
  onChange: (value: string) => void;
  className?: string;
}

export function TimeRangeSelector({ value, onChange, className }: TimeRangeSelectorProps) {
  return (
    <div className={cn('flex flex-wrap items-center gap-1 p-1 rounded-md bg-muted/60', className)}>
      {TIME_RANGES.map((range) => (
        <button
          aria-pressed={value === range.value}
          key={range.value}
          onClick={() => onChange(range.value)}
          className={cn(
            'relative min-w-10 min-h-11 px-2.5 py-2 rounded-sm text-xs font-medium transition-colors duration-150',
            value === range.value ? 'text-primary' : 'text-muted-foreground hover:text-foreground'
          )}
        >
          {value === range.value && (
            <motion.div
              className="absolute inset-0 bg-primary/10 rounded-md border border-primary/20"
              transition={{ type: 'spring', duration: 0.4 }}
            />
          )}
          <span className="relative z-10">{range.label}</span>
        </button>
      ))}
    </div>
  );
}
