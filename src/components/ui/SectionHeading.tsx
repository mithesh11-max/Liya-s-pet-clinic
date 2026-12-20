import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../lib/utils';
import { easeSoft, softSpring, viewportOnce } from '../../lib/motion';

interface SectionHeadingProps {
  eyebrow?: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  align?: 'left' | 'center';
  tone?: 'dark' | 'light';
  underline?: boolean;
  className?: string;
  titleClassName?: string;
  descriptionClassName?: string;
  id?: string;
  as?: 'h1' | 'h2' | 'h3';
}

/**
 * A section heading with an animated eyebrow, springy title and a hand-drawn
 * squiggle underline that draws itself in when scrolled into view.
 */
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  tone = 'dark',
  underline = true,
  className,
  titleClassName,
  descriptionClassName,
  id,
  as = 'h2',
}: SectionHeadingProps) {
  const centered = align === 'center';
  const TitleTag = motion[as];
  const isLight = tone === 'light';

  return (
    <div className={cn('relative', centered && 'mx-auto text-center', className)}>
      {eyebrow ? (
        <motion.p
          data-reveal
          className={cn('eyebrow mb-4', isLight ? 'text-dawn-200' : 'text-midnight/70', centered && 'justify-center')}
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={{ ...softSpring, delay: 0.05 }}
        >
          {eyebrow}
        </motion.p>
      ) : null}

      <TitleTag
        id={id}
        data-reveal
        className={cn('heading-lg text-balance', isLight ? 'text-pear' : 'text-midnight', titleClassName)}
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={viewportOnce}
        transition={{ ...softSpring, delay: 0.1 }}
      >
        {title}
      </TitleTag>

      {underline ? (
        <svg
          viewBox="0 0 220 14"
          aria-hidden="true"
          className={cn(
            'mt-4 h-3 w-44 sm:w-52',
            centered ? 'mx-auto' : '',
            isLight ? 'text-dawn-300' : 'text-midnight/30',
          )}
        >
          <motion.path
            d="M4 9 C38 3 76 12 112 6 C150 0 190 8 216 4"
            fill="none"
            stroke="currentColor"
            strokeWidth="4"
            strokeLinecap="round"
            pathLength={1}
            strokeDasharray="1"
            initial={{ strokeDashoffset: 1, opacity: 0 }}
            whileInView={{ strokeDashoffset: 0, opacity: 1 }}
            viewport={viewportOnce}
            transition={{ duration: 1.05, ease: easeSoft, delay: 0.35 }}
          />
        </svg>
      ) : null}

      {description ? (
        <motion.p
          data-reveal
          className={cn(
            'body-lg mt-5 max-w-2xl text-pretty',
            isLight ? 'text-pear/75' : 'text-midnight/72',
            centered && 'mx-auto',
            descriptionClassName,
          )}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={{ ...softSpring, delay: 0.2 }}
        >
          {description}
        </motion.p>
      ) : null}
    </div>
  );
}
