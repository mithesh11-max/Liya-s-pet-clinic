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

        <div className="-mx-5 mt-10 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pb-6 no-scrollbar sm:-mx-8 sm:scroll-px-8 sm:px-8 md:mx-0 md:grid md:grid-cols-2 md:gap-5 md:overflow-visible md:px-0 md:pb-0 lg:mt-14 lg:grid-cols-3 lg:gap-6">
          {patientCategories.map((category, index) => {
            const theme = themeStyles[category.theme];
            return (
              <div key={category.id} className="min-w-[84vw] max-w-[340px] shrink-0 snap-center sm:min-w-[54%] sm:max-w-none md:min-w-0 md:shrink">
                <Reveal delay={(index % 3) * 0.07} className="h-full">
                  <TiltCard as="article" className="h-full rounded-[2.1rem]" innerClassName="h-full" maxTilt={5}>
                    <Link
                      to={category.href}
                      className={cn(
                        'relative flex h-full flex-col overflow-hidden rounded-[2.1rem] border p-4 backdrop-blur-sm transition-shadow duration-500 sm:p-5',
                        theme.card,
                      )}
                    >
                      {/* soft spotlight border highlight */}
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-white/80 to-transparent opacity-70"
                      />

                      <div className="flex items-center justify-between gap-3 px-1 pt-1">
                        <span className="font-display text-sm font-extrabold tracking-[0.16em] opacity-45">
                          {category.number}
                        </span>
                        <span className={cn('rounded-full border px-2.5 py-1 text-[0.66rem] font-extrabold uppercase tracking-[0.12em]', theme.chip)}>
                          {category.tags[0]}
                        </span>
                      </div>

                      {/* Character stage */}
                      <div className={cn('relative mt-3 h-44 overflow-hidden rounded-[1.7rem] border sm:h-48', theme.stage)}>
                        <span aria-hidden="true" className={cn('absolute left-1/2 top-1/2 h-[76%] w-[64%] -translate-x-1/2 -translate-y-1/2 rounded-[48%_52%_45%_55%/50%_46%_54%_50%] blur-[1px]', theme.blob)} />
                        <span aria-hidden="true" className="absolute left-[16%] top-[15%] h-9 w-9 rounded-full bg-white/55 blur-[1px]" />
                        <FloatDecor
                          type="heart"
                          animation="drift"
                          delay={0.3 + index * 0.1}
                          className={cn('absolute left-[10%] top-[14%] z-20 w-5 opacity-80', theme.decor)}
                        />
                        <FloatDecor
                          type="star"
                          animation="twinkle"
                          delay={0.5}
                          className={cn('absolute right-[10%] top-[18%] z-20 w-4 opacity-70', theme.decor)}
                        />
                        <FloatDecor
                          type="paw"
                          animation="drift"
                          delay={0.9}
                          className={cn('absolute bottom-[12%] right-[8%] z-10 w-5 rotate-12 opacity-30', theme.decor)}
                        />
                        <div className="absolute inset-x-0 bottom-0 z-10 flex h-[90%] justify-center px-3 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1.5 group-hover:scale-[1.04]">
                          <PetVisual
                            character={category.character}
                            decorative
                            dark={category.theme === 'midnight'}
                          />
                        </div>
                      </div>

                      <div className="flex flex-1 flex-col px-1 pb-1 pt-4">
                        <h3 className="font-display text-[1.4rem] font-bold leading-tight tracking-[-0.01em]">
                          {category.title}
                        </h3>
                        <p className={cn('mt-2 text-[0.9rem] font-semibold leading-relaxed', theme.blurb)}>
                          {category.blurb}
                        </p>

                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {category.tags.map((tag) => (
                            <span
                              key={tag}
                              className={cn(
                                'rounded-full border px-2.5 py-1 text-[0.7rem] font-extrabold',
                                theme.chip,
                              )}
                            >
                              {tag}
                            </span>
                          ))}
                        </div>

                        <div className={cn('mt-5 flex items-center justify-between gap-3 border-t pt-4', theme.divider)}>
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

        <p className="mt-1 flex items-center justify-center gap-2 text-xs font-extrabold uppercase tracking-[0.16em] text-midnight/45 md:hidden">
          Swipe to meet everyone
          <Icon name="ArrowRight" size={14} strokeWidth={2.8} />
        </p>
      </div>
    </section>
  );
}
