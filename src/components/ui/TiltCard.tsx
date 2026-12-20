import type { CSSProperties, ReactNode } from 'react';
import { cn } from '../../lib/utils';

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  /** Extra classes for the inner wrapper (e.g. group, padding, colours). */
  innerClassName?: string;
  /** Maximum tilt in degrees. Use 0 to disable tilt and keep only the spotlight. */
  maxTilt?: number;
  /** Lift in pixels on hover. */
  lift?: number;
  spotlight?: boolean;
  style?: CSSProperties;
  id?: string;
  as?: 'div' | 'article' | 'li';
}

/**
 * Clay card wrapper with pointer-driven 3D tilt + soft spotlight.
 * Only reacts to fine mouse pointers; touch and reduced-motion users get the
 * static card with CSS hover effects.
 */
export function TiltCard({
  children,
  className,
  innerClassName,
  maxTilt = 6,
  lift = 6,
  spotlight = true,
  style,
  id,
  as = 'div',
}: TiltCardProps) {
  const handleMove = (event: React.PointerEvent<HTMLElement>) => {
    if (event.pointerType !== 'mouse') return;
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = event.currentTarget;
    const rect = el.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    el.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
    el.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
    if (maxTilt > 0) {
      const rx = (0.5 - py) * maxTilt * 2;
      const ry = (px - 0.5) * maxTilt * 2;
      el.style.transform = `perspective(1100px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-${lift}px)`;
    }
  };

  const handleLeave = (event: React.PointerEvent<HTMLElement>) => {
    const el = event.currentTarget;
    el.style.transform = '';
  };

  const Tag = as as 'div';

  return (
    <Tag
      id={id}
      className={cn('group relative [transform-style:preserve-3d]', className)}
      style={{
        transition: 'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)',
        ...style,
      }}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
    >
      {spotlight ? (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 rounded-[inherit] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{
            background:
              'radial-gradient(380px circle at var(--mx, 50%) var(--my, 50%), rgba(208, 227, 255, 0.5), transparent 48%)',
          }}
        />
      ) : null}
      <div className={cn('relative h-full [transform-style:preserve-3d]', innerClassName)}>{children}</div>
    </Tag>
  );
}
