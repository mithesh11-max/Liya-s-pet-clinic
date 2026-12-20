import { motion } from 'framer-motion';
import { PetVisual } from '../ui/PetPhoto';
import { FloatDecor } from '../ui/Decor';
import { Icon } from '../ui/Icon';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';
import { testimonials, type Testimonial } from '../../data/content';
import { site } from '../../data/site';
import { bouncySpring, viewportOnce } from '../../lib/motion';
import { cn } from '../../lib/utils';

const accentStyles: Record<
  Testimonial['accent'],
  { card: string; stage: string; blob: string; label: string; quote: string; meta: string; decor: string; divider: string }
> = {
  dawn: {
    card: 'border-white/70 bg-gradient-to-br from-white/95 via-dawn-50/95 to-dawn-100/90 text-midnight shadow-clay-lg',
    stage: 'border-white/70 bg-gradient-to-br from-dawn-100 via-dawn-200/80 to-pear-50',
    blob: 'bg-white/55',
    label: 'border-midnight/10 bg-white/70 text-midnight/70',
    quote: 'text-midnight/82',
    meta: 'text-midnight/50',
    decor: 'text-logo',
    divider: 'border-midnight/10',
  },
  pear: {
    card: 'border-white/70 bg-gradient-to-br from-white/95 via-pear-50/95 to-pear-100/90 text-midnight shadow-clay-lg',
    stage: 'border-white/70 bg-gradient-to-br from-pear-100 via-pear-200/80 to-dawn-100',
    blob: 'bg-white/55',
    label: 'border-midnight/10 bg-white/70 text-midnight/70',
    quote: 'text-midnight/82',
    meta: 'text-midnight/50',
    decor: 'text-midnight',
    divider: 'border-midnight/10',
  },
  midnight: {
    card: 'border-white/14 bg-[radial-gradient(125%_125%_at_15%_0%,#20489B_0%,#123172_46%,#0A235F_100%)] text-pear shadow-clay-lg',
    stage: 'border-white/12 bg-white/[0.075]',
    blob: 'bg-dawn-300/20',
    label: 'border-pear/15 bg-white/[0.08] text-pear/80',
    quote: 'text-pear/88',
    meta: 'text-pear/50',
    decor: 'text-dawn-200',
    divider: 'border-pear/12',
  },
};

function OverallStars() {
  return (
    <div className="relative inline-flex" role="img" aria-label="4.7 out of 5 stars">
      <div className="flex gap-1 text-pear/18">
        {Array.from({ length: 5 }).map((_, index) => (
          <Icon key={index} name="Star" size={30} strokeWidth={0} fill="currentColor" />
        ))}
      </div>
      <div className="absolute inset-y-0 left-0 overflow-hidden text-dawn-200" style={{ width: '94%' }}>
        <div className="flex w-max gap-1">
          {Array.from({ length: 5 }).map((_, index) => (
            <motion.span
              key={index}
              initial={{ opacity: 0, scale: 0.2, rotate: -35, y: 8 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 0, y: 0 }}
              viewport={viewportOnce}
              transition={{ ...bouncySpring, delay: 0.2 + index * 0.13 }}
              className="inline-flex drop-shadow-[0_4px_8px_rgba(208,227,255,0.25)]"
            >
              <Icon name="Star" size={30} strokeWidth={0} fill="currentColor" />
            </motion.span>
          ))}
        </div>
      </div>
    </div>
  );
}

export function Testimonials() {
  return (
    <section id="reviews" className="relative">
      {/* Organic top edge */}
      <div aria-hidden="true" className="-mb-px text-midnight">
        <svg viewBox="0 0 1440 84" preserveAspectRatio="none" className="block h-11 w-full sm:h-16 lg:h-[5.5rem]">
          <path d="M0 50 C200 8 430 76 720 54 C1010 32 1200 4 1440 46 L1440 84 L0 84 Z" fill="currentColor" />
        </svg>
      </div>

      <div className="relative overflow-hidden bg-midnight pb-24 pt-6 text-pear sm:pb-28 lg:pb-36 lg:pt-8">
        {/* Ambient background */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-dot-grid-light opacity-35" />
        <div aria-hidden="true" className="pointer-events-none absolute -left-24 top-16 h-80 w-80 rounded-full bg-dawn-300/12 blur-3xl" />
        <div aria-hidden="true" className="pointer-events-none absolute -right-20 bottom-10 h-96 w-96 rounded-full bg-logo/20 blur-3xl" />
        <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/3 h-72 w-72 -translate-x-1/2 rounded-full bg-dawn-200/[0.07] blur-3xl" />

        <FloatDecor type="feather" animation="drift" delay={0.3} className="left-[5%] top-[18%] hidden w-9 -rotate-12 text-dawn-200/25 lg:block" />
        <FloatDecor type="heart" animation="drift" delay={1.1} className="right-[7%] top-[14%] hidden w-7 text-dawn-200/25 lg:block" />
        <FloatDecor type="paw" animation="drift" delay={0.6} className="left-[8%] bottom-[18%] hidden w-8 rotate-12 text-dawn-200/15 lg:block" />
        <FloatDecor type="star" animation="twinkle" className="right-[10%] bottom-[22%] hidden w-6 text-pear/25 lg:block" delay={0.4} />
        <FloatDecor type="bubble" animation="drift" delay={1.4} className="left-[16%] top-[44%] hidden w-7 text-dawn-200/20 xl:block" />

        <div className="container-page relative">
          <SectionHeading
            align="center"
            tone="light"
            eyebrow="Kind words"
            title={
              <>
                Tail wags, happy chirps &amp; healed shells.
              </>
            }
            description="Real notes from pet parents who trusted us with their birds, reptiles and little companions."
            className="max-w-3xl"
            titleClassName="text-pear"
            descriptionClassName="text-pear/70"
          />

          {/* Overall rating */}
          <Reveal delay={0.12} className="mt-9">
            <div className="clay-card-dark mx-auto flex max-w-3xl flex-col items-center gap-4 rounded-[2rem] px-6 py-5 sm:flex-row sm:justify-between sm:gap-6 sm:px-8">
              <div className="flex flex-col items-center gap-2 sm:flex-row sm:gap-5">
                <OverallStars />
                <div className="text-center sm:text-left">
                  <p className="font-display text-2xl font-extrabold leading-none text-pear">
                    4.7 <span className="text-base font-bold text-pear/60">out of 5</span>
                  </p>
                  <p className="mt-1.5 text-sm font-bold text-pear/65">
                    {site.rating.count} reviews from pet parents
                  </p>
                </div>
              </div>
              <a
                href={site.maps.reviews}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-full bg-dawn-200 px-4 py-2.5 text-[0.82rem] font-extrabold text-midnight shadow-[0_4px_0_#8FB8F2] transition-transform duration-300 hover:-translate-y-0.5 active:translate-y-0.5"
              >
                Read reviews on Google
                <Icon
                  name="ArrowUpRight"
                  size={16}
                  strokeWidth={2.6}
                  className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>
            </div>
          </Reveal>

          {/* Testimonial cards */}
          <div className="-mx-5 mt-9 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pb-5 no-scrollbar sm:-mx-8 sm:scroll-px-8 sm:gap-5 sm:px-8 md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0 md:pb-0 lg:mt-11">
            {testimonials.map((testimonial, index) => {
              const accent = accentStyles[testimonial.accent];
              return (
                <div key={testimonial.id} className="min-w-[85vw] max-w-[350px] shrink-0 snap-center sm:min-w-[60%] sm:max-w-none md:min-w-0 md:shrink">
                  <Reveal delay={index * 0.09} className="h-full">
                    <article
                      className={cn(
                        'group relative flex h-full flex-col overflow-hidden rounded-[2.1rem] border p-3.5 backdrop-blur-sm sm:p-4',
                        accent.card,
                      )}
                    >
                      {/* Character stage */}
                      <div className={cn('relative h-40 overflow-hidden rounded-[1.65rem] border sm:h-44', accent.stage)}>
                        <span aria-hidden="true" className={cn('absolute left-1/2 top-1/2 h-[82%] w-[68%] -translate-x-1/2 -translate-y-1/2 rounded-[48%_52%_45%_55%/50%_46%_54%_50%]', accent.blob)} />
                        <span aria-hidden="true" className="absolute left-[12%] top-[14%] h-9 w-9 rounded-full bg-white/25 blur-[1px]" />
                        <FloatDecor type="heart" animation="drift" delay={0.2 + index * 0.2} className={cn('absolute left-[10%] top-[16%] z-20 w-5', accent.decor)} />
                        <FloatDecor type="star" animation="twinkle" delay={0.4} className={cn('absolute right-[12%] top-[18%] z-20 w-4 opacity-70', accent.decor)} />
                        <FloatDecor type="feather" animation="drift" delay={0.8} className={cn('absolute bottom-[14%] left-[16%] z-10 w-5 -rotate-12 opacity-50', accent.decor)} />
                        <div className="absolute inset-x-0 bottom-0 z-10 flex h-[90%] justify-center px-3 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1.5 group-hover:scale-[1.05]">
                          <PetVisual
                            character={testimonial.character}
                            decorative
                            dark={testimonial.accent === 'midnight'}
                          />
                        </div>
                        <span
                          className={cn(
                            'absolute left-3.5 top-3.5 z-30 rounded-full border px-2.5 py-1 text-[0.66rem] font-extrabold uppercase tracking-[0.13em] backdrop-blur-sm',
                            accent.label,
                          )}
                        >
                          {testimonial.label}
                        </span>
                      </div>

                      {/* Quote */}
                      <div className="flex flex-1 flex-col px-1.5 pb-1 pt-4 sm:px-2">
                        <Icon
                          name="Quote"
                          size={26}
                          strokeWidth={0}
                          fill="currentColor"
                          className="opacity-15"
                          aria-hidden="true"
                        />
                        <blockquote className={cn('-mt-1.5 text-[0.97rem] font-semibold leading-relaxed', accent.quote)}>
                          <p>&ldquo;{testimonial.quote}&rdquo;</p>
                        </blockquote>
                        <div className={cn('mt-auto flex items-center gap-2 border-t pt-4 text-[0.74rem] font-extrabold uppercase tracking-[0.12em]', accent.divider, accent.meta)}>
                          <span className="inline-flex items-center gap-1.5">
                            <Icon name="PawPrint" size={13} strokeWidth={2.6} />
                            {testimonial.label}
                          </span>
                          <span aria-hidden="true" className="h-1 w-1 rounded-full bg-current opacity-60" />
                          <span>Pet parent review</span>
                        </div>
                      </div>
                    </article>
                  </Reveal>
                </div>
              );
            })}
          </div>

          <p className="mt-2 flex items-center justify-center gap-2 text-xs font-extrabold uppercase tracking-[0.16em] text-pear/45 md:hidden">
            Swipe for more stories
            <Icon name="ArrowRight" size={14} strokeWidth={2.8} />
          </p>
        </div>

        {/* Organic bottom edge into the next pear section */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 text-pear">
          <svg viewBox="0 0 1440 70" preserveAspectRatio="none" className="block h-10 w-full sm:h-14">
            <path d="M0 20 C240 66 480 6 760 26 C1040 46 1220 4 1440 34 L1440 70 L0 70 Z" fill="currentColor" />
          </svg>
        </div>
      </div>
    </section>
  );
}
