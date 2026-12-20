import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { cn, cssVars } from '../../lib/utils';
import { softSpring, viewportOnce } from '../../lib/motion';

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  once?: boolean;
  duration?: number;
  /** Element tag to render. Use `li` inside lists so markup stays valid. */
  as?: 'div' | 'li' | 'article';
}

/** Scroll-triggered spring reveal. `data-reveal` lets no-JS users see content. */
export function Reveal({ children, className, delay = 0, y = 26, once = true, as = 'div' }: RevealProps) {
  const MotionTag = motion[as] as typeof motion.div;

  return (
    <MotionTag
      data-reveal
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ ...viewportOnce, once }}
      transition={{ ...softSpring, delay }}
    >
      {children}
    </MotionTag>
  );
}

interface FloatProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  y?: number;
  tilt?: number;
  slow?: boolean;
}

/** CSS-driven gentle floating wrapper — no JS on the main thread. */
export function Float({ children, className, delay = 0, duration = 5.6, y = -10, tilt = 1.2, slow = false }: FloatProps) {
  return (
    <div
      className={cn(slow ? 'animate-float-slow' : 'animate-float', className)}
      style={cssVars({
        '--float-delay': `${delay}s`,
        '--float-duration': `${duration}s`,
        '--float-y': `${y}px`,
        '--float-tilt': `${tilt}deg`,
      })}
    >
      {children}
    </div>
  );
}
