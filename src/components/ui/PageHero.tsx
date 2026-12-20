import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { Breadcrumbs, type Crumb } from './Breadcrumbs';
import { FloatDecor } from './Decor';
import { bouncySpring, easeSoft, softSpring } from '../../lib/motion';
import { cn } from '../../lib/utils';

interface PageHeroProps {
  breadcrumbs: Crumb[];
  path: string;
  eyebrow?: ReactNode;
  title: ReactNode;
  highlight?: ReactNode;
  description?: ReactNode;
  actions?: ReactNode;
  visual?: ReactNode;
  /** Small trust / info chips under the actions. */
  meta?: ReactNode;
  className?: string;
}

/**
 * Midnight clay opening band for inner pages: breadcrumbs, spring-in headline,
 * a clay scene and an organic wave that flows into the pear page body.
 */
export function PageHero({
  breadcrumbs,
  path,
  eyebrow,
  title,
  highlight,
  description,
  actions,
  visual,
  meta,
  className,
}: PageHeroProps) {
  const hasVisual = Boolean(visual);

  return (
    <section className={cn('relative isolate', className)}>
      <div className="relative overflow-hidden bg-[radial-gradient(120%_120%_at_12%_0%,#1D4496_0%,#0D2A68_46%,#081F5C_100%)] pb-14 pt-[4.5rem] text-pear sm:pb-16 sm:pt-[5rem] lg:pb-20 lg:pt-[5.5rem]">
        {/* Ambient backdrop */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-dot-grid-light opacity-35" />
        <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 h-[28rem] w-[28rem] rounded-full bg-dawn-300/15 blur-3xl" />
        <div aria-hidden="true" className="pointer-events-none absolute -bottom-28 -left-20 h-96 w-96 rounded-full bg-logo/25 blur-3xl" />
        <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/3 h-72 w-72 -translate-x-1/2 rounded-full bg-dawn-200/[0.06] blur-3xl" />

        <FloatDecor type="heart" animation="drift" delay={0.3} className="left-[5%] top-[22%] hidden w-7 text-dawn-200/30 lg:block" />
        <FloatDecor type="feather" animation="drift" delay={1} className="right-[7%] bottom-[26%] hidden w-8 rotate-12 text-pear/25 lg:block" />
        <FloatDecor type="star" animation="twinkle" className="left-[42%] top-[12%] hidden w-5 text-dawn-200/40 md:block" delay={0.4} />
        <FloatDecor type="paw" animation="drift" delay={0.7} className="left-[8%] bottom-[22%] hidden w-7 rotate-12 text-pear/12 md:block" />
        <FloatDecor type="bubble" animation="drift" delay={1.3} className="right-[4%] top-[20%] hidden w-7 text-dawn-200/25 md:block" />

        <div className="container-page relative">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...softSpring, delay: 0.1 }}
          >
            <Breadcrumbs items={breadcrumbs} path={path} tone="light" />
          </motion.div>

          <div
            className={cn(
              'mt-4 grid items-center gap-8 lg:mt-5 lg:gap-10',
              hasVisual ? 'lg:grid-cols-[1.08fr_0.92fr]' : 'max-w-4xl',
            )}
          >
            <div className={hasVisual ? '' : 'mx-auto text-center'}>
              {eyebrow ? (
                <motion.p
                  data-reveal
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ ...softSpring, delay: 0.16 }}
                  className={cn('eyebrow mb-5 text-dawn-200', !hasVisual && 'justify-center')}
                >
                  <span aria-hidden="true" className="inline-block h-2 w-2 rounded-full bg-dawn-200" />
                  {eyebrow}
                </motion.p>
              ) : null}

              <motion.h1
                data-reveal
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ ...softSpring, delay: 0.2 }}
                className="heading-xl text-balance text-pear"
              >
                {title}
              </motion.h1>

              {highlight ? (
                <motion.p
                  data-reveal
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ ...softSpring, delay: 0.28 }}
                  className="mt-5 font-display text-[1.15rem] font-bold leading-snug tracking-[-0.005em] text-dawn-200 sm:text-[1.32rem]"
                >
                  {highlight}
                </motion.p>
              ) : null}

              {description ? (
                <motion.p
                  data-reveal
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ ...softSpring, delay: 0.34 }}
                  className={cn('body-lg mt-4 text-pretty text-pear/75', !hasVisual && 'mx-auto')}
                >
                  {description}
                </motion.p>
              ) : null}

              {actions ? (
                <motion.div
                  data-reveal
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ ...softSpring, delay: 0.4 }}
                  className={cn('mt-7 flex flex-wrap items-center gap-3', !hasVisual && 'justify-center')}
                >
                  {actions}
                </motion.div>
              ) : null}

              {meta ? (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5, duration: 0.5, ease: easeSoft }}
                  className={cn('mt-5 text-[0.82rem] font-semibold text-pear/60', !hasVisual && 'mx-auto')}
                >
                  {meta}
                </motion.div>
              ) : null}
            </div>

            {hasVisual ? (
              <motion.div
                data-reveal
                initial={{ opacity: 0, y: 34, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ ...bouncySpring, delay: 0.26 }}
                className="relative mx-auto w-full max-w-[30rem] lg:max-w-none"
              >
                {visual}
              </motion.div>
            ) : null}
          </div>
        </div>
      </div>

      {/* Organic wave into the pear body */}
      <div aria-hidden="true" className="-mt-px text-pear">
        <svg viewBox="0 0 1440 90" preserveAspectRatio="none" className="block h-11 w-full sm:h-16 lg:h-20">
          <path d="M0 44 C230 86 470 10 740 32 C1010 54 1220 84 1440 38 L1440 90 L0 90 Z" fill="currentColor" />
        </svg>
      </div>
    </section>
  );
}
