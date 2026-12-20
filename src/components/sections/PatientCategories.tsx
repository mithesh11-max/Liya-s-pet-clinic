import { Link } from 'react-router-dom';
import { TiltCard } from '../ui/TiltCard';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';
import { Icon } from '../ui/Icon';
import { FloatDecor } from '../ui/Decor';
import { PetVisual } from '../ui/PetPhoto';
import { patientCategories, type PatientCategory } from '../../data/content';
import { cn } from '../../lib/utils';

const themeStyles: Record<
  PatientCategory['theme'],
  { card: string; stage: string; blob: string; chip: string; blurb: string; arrow: string; decor: string; divider: string }
> = {
  pear: {
    card: 'border-white/70 bg-gradient-to-br from-white/90 via-pear-50/95 to-pear-100/90 text-midnight shadow-clay',
    stage: 'border-white/70 bg-gradient-to-b from-white/75 to-pear-100/70',
    blob: 'bg-dawn-200/70',
    chip: 'border-midnight/10 bg-white/65 text-midnight/70',
    blurb: 'text-midnight/68',
    arrow: 'bg-midnight text-pear shadow-[0_4px_0_#051540]',
    decor: 'text-logo',
    divider: 'border-midnight/10',
  },
  dawn: {
    card: 'border-white/70 bg-gradient-to-br from-white/85 via-dawn-100/90 to-dawn-200/80 text-midnight shadow-clay',
    stage: 'border-white/70 bg-gradient-to-b from-white/70 to-dawn-100/80',
    blob: 'bg-pear-200/80',
    chip: 'border-midnight/10 bg-white/65 text-midnight/70',
    blurb: 'text-midnight/68',
    arrow: 'bg-midnight text-pear shadow-[0_4px_0_#051540]',
    decor: 'text-midnight',
    divider: 'border-midnight/10',
  },
  midnight: {
    card: 'border-white/12 bg-[radial-gradient(125%_125%_at_15%_0%,#1B4190_0%,#0C2A66_46%,#081F5C_100%)] text-pear shadow-clay-lg',
    stage: 'border-white/10 bg-white/[0.065]',
    blob: 'bg-dawn-300/25',
    chip: 'border-pear/15 bg-white/[0.07] text-pear/80',
    blurb: 'text-pear/72',
    arrow: 'bg-dawn-200 text-midnight shadow-[0_4px_0_#8FB8F2]',
    decor: 'text-dawn-200',
    divider: 'border-pear/12',
  },
};

export function PatientCategories() {
  return (
    <section id="patients" className="section-pad relative overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-24 top-24 h-72 w-72 rounded-full bg-dawn-100/70 blur-3xl" />
        <div className="absolute -right-20 bottom-10 h-80 w-80 rounded-full bg-pear-200/70 blur-3xl" />
        <FloatDecor type="paw" animation="drift" delay={0.4} className="left-[4%] top-[12%] hidden w-10 rotate-12 text-midnight/10 lg:block" />
        <FloatDecor type="heart" animation="drift" delay={1.2} className="right-[5%] top-[16%] hidden w-8 text-[#E08E86]/50 lg:block" />
        <FloatDecor type="bone" animation="drift" delay={0.8} className="right-[8%] bottom-[8%] hidden w-10 -rotate-12 text-midnight/10 lg:block" />
      </div>

      <div className="container-page">
        <SectionHeading
          align="center"
          eyebrow="Little patients, big personalities"
          title={
            <>
              Care for every kind of <span className="relative inline-block">companion.</span>
            </>
          }
          description="Furry, feathery, hoppy or scaly — every little patient is welcomed with gentle hands, patient explanations and species-aware care."
          className="max-w-3xl"
        />

        <div className="mt-9 grid grid-cols-1 gap-3.5 sm:mt-10 sm:grid-cols-2 sm:gap-5 lg:mt-14 lg:grid-cols-3 lg:gap-6">
          {patientCategories.map((category, index) => {
            const theme = themeStyles[category.theme];
            return (
              <div key={category.id} className="h-full">
                <Reveal delay={(index % 3) * 0.06} className="h-full">
                  <TiltCard as="article" className="h-full rounded-[1.75rem] sm:rounded-[2.1rem]" innerClassName="h-full" maxTilt={5}>
                    <Link
                      to={category.href}
                      className={cn(
                        'relative flex h-full flex-row items-stretch gap-3.5 overflow-hidden rounded-[1.75rem] border p-3 backdrop-blur-sm transition-all duration-300 active:scale-[0.99] sm:flex-col sm:gap-0 sm:rounded-[2.1rem] sm:p-5',
                        theme.card,
                      )}
                    >
                      {/* soft spotlight border highlight */}
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-white/80 to-transparent opacity-70"
                      />

                      {/* Desktop top bar */}
                      <div className="hidden items-center justify-between gap-3 px-1 pt-1 sm:flex">
                        <span className="font-display text-sm font-extrabold tracking-[0.16em] opacity-45">
                          {category.number}
                        </span>
                        <span className={cn('rounded-full border px-2.5 py-1 text-[0.66rem] font-extrabold uppercase tracking-[0.12em]', theme.chip)}>
                          {category.tags[0]}
                        </span>
                      </div>

                      {/* Character photo stage (compact portrait card left on mobile, wide showcase top on tablet/desktop) */}
                      <div
                        className={cn(
                          'relative w-[108px] shrink-0 overflow-hidden rounded-[1.35rem] border min-[375px]:w-[122px] sm:mt-3 sm:h-48 sm:w-full sm:rounded-[1.7rem]',
                          theme.stage,
                        )}
                      >
                        <span
                          aria-hidden="true"
                          className={cn(
                            'absolute left-1/2 top-1/2 h-[74%] w-[74%] -translate-x-1/2 -translate-y-1/2 rounded-[48%_52%_45%_55%/50%_46%_54%_50%] blur-[1px] sm:h-[76%] sm:w-[64%]',
                            theme.blob,
                          )}
                        />
                        <span
                          aria-hidden="true"
                          className="absolute left-[14%] top-[14%] h-7 w-7 rounded-full bg-white/55 blur-[1px] sm:h-9 sm:w-9"
                        />

                        {/* Mobile index pill inside stage */}
                        <span
                          className={cn(
                            'absolute left-2 top-2 z-30 rounded-full border px-2 py-0.5 font-display text-[0.62rem] font-extrabold tracking-[0.14em] sm:hidden',
                            theme.chip,
                          )}
                        >
                          {category.number}
                        </span>

                        <FloatDecor
                          type="heart"
                          animation="drift"
                          delay={0.3 + index * 0.1}
                          className={cn('left-[10%] top-[14%] z-20 hidden w-5 opacity-80 sm:block', theme.decor)}
                        />
                        <FloatDecor
                          type="star"
                          animation="twinkle"
                          delay={0.5}
                          className={cn('right-[10%] top-[16%] z-20 w-3.5 opacity-75 sm:w-4', theme.decor)}
                        />
                        <FloatDecor
                          type="paw"
                          animation="drift"
                          delay={0.9}
                          className={cn('bottom-[10%] right-[8%] z-10 hidden w-5 rotate-12 opacity-30 sm:block', theme.decor)}
                        />

                        <div className="absolute inset-x-0 bottom-0 z-10 flex h-[86%] items-end justify-center px-2 pt-3 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1.5 group-hover:scale-[1.04] sm:h-[90%] sm:px-3 sm:pt-0">
                          <PetVisual
                            character={category.character}
                            decorative
                            dark={category.theme === 'midnight'}
                          />
                        </div>
                      </div>

                      {/* Card copy & CTA */}
                      <div className="flex min-w-0 flex-1 flex-col justify-between py-0.5 sm:px-1 sm:pb-1 sm:pt-4">
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <h3 className="font-display text-[1.15rem] font-bold leading-tight tracking-[-0.01em] sm:text-[1.4rem]">
                              {category.title}
                            </h3>
                            <span
                              className={cn(
                                'flex h-7 w-7 shrink-0 items-center justify-center rounded-full sm:hidden',
                                theme.arrow,
                              )}
                              aria-hidden="true"
                            >
                              <Icon name="ArrowRight" size={14} strokeWidth={2.6} />
                            </span>
                          </div>
                          <p className={cn('mt-1.5 line-clamp-2 text-[0.82rem] font-semibold leading-snug sm:mt-2 sm:line-clamp-none sm:text-[0.9rem] sm:leading-relaxed', theme.blurb)}>
                            {category.blurb}
                          </p>
                        </div>

                        <div className="mt-2.5 flex flex-wrap gap-1 sm:mt-4 sm:gap-1.5">
                          {category.tags.map((tag, tagIdx) => (
                            <span
                              key={tag}
                              className={cn(
                                'rounded-full border px-2 py-0.5 text-[0.65rem] font-extrabold sm:px-2.5 sm:py-1 sm:text-[0.7rem]',
                                theme.chip,
                                tagIdx >= 2 && 'hidden sm:inline-flex',
                              )}
                            >
                              {tag}
                            </span>
                          ))}
                        </div>

                        <div className={cn('mt-4 hidden items-center justify-between gap-3 border-t pt-4 sm:mt-5 sm:flex', theme.divider)}>
                          <span className="font-display text-[0.92rem] font-bold">{category.cta}</span>
                          <span
                            className={cn(
                              'flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:translate-x-1 group-hover:scale-105',
                              theme.arrow,
                            )}
                            aria-hidden="true"
                          >
                            <Icon name="ArrowRight" size={16} strokeWidth={2.6} />
                          </span>
                        </div>
                      </div>
                    </Link>
                  </TiltCard>
                </Reveal>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
