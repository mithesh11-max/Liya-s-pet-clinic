import { motion } from 'framer-motion';
import { Icon } from '../ui/Icon';
import { Stars } from '../ui/Stars';
import { trustIndicators } from '../../data/content';
import { fadeUpSmall, stagger, viewportOnce } from '../../lib/motion';
import { cn } from '../../lib/utils';

const badgeTones = [
  'bg-midnight text-pear shadow-[0_5px_0_#051540]',
  'bg-dawn-200 text-midnight shadow-[0_5px_0_#8FB8F2]',
  'bg-pear-200 text-midnight shadow-[0_5px_0_#C9C19A]',
  'bg-logo text-white shadow-[0_5px_0_#075A90]',
];

export function TrustStrip() {
  return (
    <section aria-label="Why pet parents trust Liya's Animal & Bird Clinic" className="relative z-10 bg-pear pb-4 pt-12 sm:pb-8 sm:pt-16">
      <div className="container-page">
        <motion.div
          variants={stagger(0.08)}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="clay-card rounded-[2rem] p-2 sm:rounded-[2.2rem] sm:p-2.5"
        >
          <ul className="grid gap-1 sm:grid-cols-2 lg:grid-cols-4" role="list">
            {trustIndicators.map((item, index) => (
              <motion.li
                key={item.title}
                variants={fadeUpSmall}
                className={cn(
                  'group relative flex items-start gap-3.5 rounded-[1.55rem] px-4 py-4 transition-colors duration-300 hover:bg-white/60 sm:px-5',
                  index > 0 && 'lg:before:absolute lg:before:left-0 lg:before:top-1/4 lg:before:h-1/2 lg:before:w-px lg:before:bg-midnight/10',
                )}
              >
                <span
                  className={cn(
                    'flex h-11 w-11 shrink-0 items-center justify-center rounded-[1rem] transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:-rotate-6 group-hover:scale-105',
                    badgeTones[index % badgeTones.length],
                  )}
                >
                  <Icon name={item.icon} size={21} strokeWidth={2.4} />
                </span>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                    <p className="font-display text-[1.05rem] font-bold leading-tight text-midnight">{item.title}</p>
                    {item.stars ? (
                      <Stars value={4.7} starClassName="h-3.5 w-3.5" label="4.7 out of 5 stars" />
                    ) : null}
                  </div>
                  <p className="mt-1 text-[0.83rem] font-semibold leading-snug text-midnight/60">{item.subtitle}</p>
                </div>
              </motion.li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
