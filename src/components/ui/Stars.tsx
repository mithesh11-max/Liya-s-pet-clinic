import { Star } from 'lucide-react';
import { cn } from '../../lib/utils';

interface StarsProps {
  value?: number;
  tone?: 'light' | 'dark';
  starClassName?: string;
  className?: string;
  label?: string;
}

/** Shows a precise fractional star rating (e.g. 4.7) with a clipped fill layer. */
export function Stars({
  value = 4.7,
  tone = 'dark',
  starClassName = 'h-4 w-4',
  className,
  label,
}: StarsProps) {
  const pct = Math.max(0, Math.min(100, (value / 5) * 100));
  const baseColor = tone === 'light' ? 'text-pear/25' : 'text-midnight/15';
  const fillColor = tone === 'light' ? 'text-dawn-200' : 'text-midnight';

  return (
    <span
      className={cn('relative inline-flex shrink-0 align-middle', className)}
      role="img"
      aria-label={label || `${value} out of 5 stars`}
    >
      <span className={cn('flex gap-0.5', baseColor)} aria-hidden="true">
        {Array.from({ length: 5 }).map((_, index) => (
          <Star key={index} className={cn('shrink-0', starClassName)} fill="currentColor" strokeWidth={0} />
        ))}
      </span>
      <span
        className={cn('pointer-events-none absolute inset-y-0 left-0 overflow-hidden', fillColor)}
        style={{ width: `${pct}%` }}
        aria-hidden="true"
      >
        <span className="flex w-max gap-0.5">
          {Array.from({ length: 5 }).map((_, index) => (
            <Star key={index} className={cn('shrink-0', starClassName)} fill="currentColor" strokeWidth={0} />
          ))}
        </span>
      </span>
    </span>
  );
}
