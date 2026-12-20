import type { CSSProperties } from 'react';
import { cn, cssVars } from '../../lib/utils';

export type DecorType = 'heart' | 'paw' | 'star' | 'flower' | 'bubble' | 'cloud' | 'bone' | 'feather';

interface DecorProps {
  type: DecorType;
  className?: string;
  style?: CSSProperties;
}

/** Hand-drawn clay-ish decorations in a single currentColor. Always decorative. */
export function Decor({ type, className, style }: DecorProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
      className={cn('pointer-events-none block h-auto w-8 overflow-visible', className)}
      style={style}
    >
      {type === 'heart' && (
        <>
          <path
            d="M12 21.2c-1.2-.9-8.6-6-8.6-11.4A4.9 4.9 0 0 1 12 6.6a4.9 4.9 0 0 1 8.6 3.2c0 5.4-7.4 10.5-8.6 11.4Z"
            fill="currentColor"
          />
          <ellipse cx="8.2" cy="8.4" rx="2.1" ry="1.2" fill="#FFFFFF" opacity="0.42" transform="rotate(-34 8.2 8.4)" />
        </>
      )}

      {type === 'paw' && (
        <>
          <path
            d="M12 21.4c-3.7 0-6.6-2.1-6.6-5 0-2.4 2.5-4.2 4.7-4.8.7-.2 1.3-.3 1.9-.3s1.2.1 1.9.3c2.2.6 4.7 2.4 4.7 4.8 0 2.9-2.9 5-6.6 5Z"
            fill="currentColor"
          />
          <ellipse cx="4.8" cy="9.8" rx="2.2" ry="2.9" fill="currentColor" transform="rotate(-22 4.8 9.8)" />
          <ellipse cx="9.2" cy="5.4" rx="2.2" ry="3" fill="currentColor" transform="rotate(-8 9.2 5.4)" />
          <ellipse cx="14.8" cy="5.4" rx="2.2" ry="3" fill="currentColor" transform="rotate(8 14.8 5.4)" />
          <ellipse cx="19.2" cy="9.8" rx="2.2" ry="2.9" fill="currentColor" transform="rotate(22 19.2 9.8)" />
        </>
      )}

      {type === 'star' && (
        <path
          d="M12 1.8c.9 5.9 3.6 8.6 9.5 9.5-5.9.9-8.6 3.6-9.5 9.5-.9-5.9-3.6-8.6-9.5-9.5 5.9-.9 8.6-3.6 9.5-9.5Z"
          fill="currentColor"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
      )}

      {type === 'flower' && (
        <>
          <circle cx="12" cy="5.8" r="3.5" fill="currentColor" />
          <circle cx="18" cy="10.2" r="3.5" fill="currentColor" />
          <circle cx="15.7" cy="17.3" r="3.5" fill="currentColor" />
          <circle cx="8.3" cy="17.3" r="3.5" fill="currentColor" />
          <circle cx="6" cy="10.2" r="3.5" fill="currentColor" />
          <circle cx="12" cy="11.8" r="3.1" fill="currentColor" />
          <circle cx="12" cy="11.8" r="3.1" fill="#F2F0DE" opacity="0.55" />
        </>
      )}

      {type === 'bubble' && (
        <>
          <circle cx="12" cy="12" r="9" fill="currentColor" fillOpacity="0.16" stroke="currentColor" strokeWidth="1.7" />
          <path d="M7.4 9.2c1-2 2.8-3.2 5-3.3" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="16.4" cy="15.6" r="1.4" fill="currentColor" />
        </>
      )}

      {type === 'cloud' && (
        <>
          <path
            d="M6.8 18.6h10.4a4.2 4.2 0 0 0 .5-8.4 5.6 5.6 0 0 0-10.7-1.6 4.4 4.4 0 0 0-.2 10Z"
            fill="currentColor"
          />
          <ellipse cx="9.2" cy="12.6" rx="3.4" ry="1.6" fill="#FFFFFF" opacity="0.28" transform="rotate(-24 9.2 12.6)" />
        </>
      )}

      {type === 'bone' && (
        <g fill="currentColor" transform="rotate(-38 12 12)">
          <rect x="5" y="9.8" width="14" height="4.4" rx="2.2" />
          <circle cx="6.2" cy="8.6" r="2.8" />
          <circle cx="6.2" cy="15.4" r="2.8" />
          <circle cx="17.8" cy="8.6" r="2.8" />
          <circle cx="17.8" cy="15.4" r="2.8" />
        </g>
      )}

      {type === 'feather' && (
        <>
          <path
            d="M20.4 3.6C11.7 3.6 6 8.6 6 15.5c0 1.6.4 2.9 1 3.9 1.3 1 2.8 1.5 4.4 1.5 6.8 0 9-6.4 9-17.3Z"
            fill="currentColor"
            fillOpacity="0.22"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path d="M20.4 3.6 6.8 19.6 M15.4 8.2c-2.2.2-4 .9-5.5 2.1 M17.2 11.7c-2.5.1-4.6.8-6.5 2.2 M12.8 6.5c-1.4.5-2.6 1.2-3.6 2.1" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </>
      )}
    </svg>
  );
}

interface FloatDecorProps extends DecorProps {
  /** delay in seconds */
  delay?: number;
  /** duration in seconds */
  duration?: number;
  animation?: 'drift' | 'twinkle' | 'spin' | 'float' | 'float-slow' | 'none';
}

/** Decoration that already carries its own looping CSS motion. */
export function FloatDecor({
  type,
  className,
  style,
  delay = 0,
  duration,
  animation = 'drift',
}: FloatDecorProps) {
  const animClass =
    animation === 'none'
      ? ''
      : animation === 'drift'
        ? 'decor-drift'
        : animation === 'twinkle'
          ? 'decor-twinkle'
          : animation === 'spin'
            ? 'decor-spin'
            : animation === 'float'
              ? 'animate-float'
              : 'animate-float-slow';

  const vars: Record<string, string | number> = {};
  if (animation === 'drift') {
    vars['--drift-delay'] = `${delay}s`;
    if (duration) vars['--drift-duration'] = `${duration}s`;
  } else if (animation === 'twinkle') {
    vars['--twinkle-delay'] = `${delay}s`;
    if (duration) vars['--twinkle-duration'] = `${duration}s`;
  } else if (animation === 'spin') {
    if (duration) vars['--spin-duration'] = `${duration}s`;
  } else if (animation === 'float' || animation === 'float-slow') {
    vars['--float-delay'] = `${delay}s`;
    if (duration) vars['--float-duration'] = `${duration}s`;
  }

  const hasPosition = className ? /\b(absolute|fixed|sticky|relative|static)\b/.test(className) : false;

  return <Decor type={type} className={cn(!hasPosition && 'absolute', animClass, className)} style={{ ...cssVars(vars), ...style }} />;
}
