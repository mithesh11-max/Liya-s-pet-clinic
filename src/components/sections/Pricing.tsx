import { Link } from 'react-router-dom';
import { PetVisual } from '../ui/PetPhoto';
import { ClayButton } from '../ui/ClayButton';
import { FloatDecor } from '../ui/Decor';
import { Icon } from '../ui/Icon';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';
import { pricingDisclaimer, pricingItems, type PricingItem } from '../../data/content';
import { whatsappUrl } from '../../data/site';
import { cn } from '../../lib/utils';

const cardTones: Record<string, { stage: string; blob: string; badge: string; price: string }> = {
  persianKitten: {
    stage: 'from-dawn-100 to-dawn-200/80',
    blob: 'bg-white/55',
    badge: 'bg-midnight text-pear shadow-[0_4px_0_#051540]',
    price: 'text-midnight',
  },
  goldenPuppy: {
    stage: 'from-pear-100 to-pear-200/80',
    blob: 'bg-white/55',
    badge: 'bg-logo text-white shadow-[0_4px_0_#075A90]',
    price: 'text-midnight',
  },
  shihTzu: {
    stage: 'from-dawn-100 to-pear-100',
    blob: 'bg-white/55',
    badge: 'bg-dawn-300 text-midnight shadow-[0_4px_0_#8FB8F2]',
    price: 'text-midnight',
  },
  rabbit: {
    stage: 'from-pear-50 to-dawn-100',
    blob: 'bg-white/60',
    badge: 'bg-midnight text-pear shadow-[0_4px_0_#051540]',
    price: 'text-midnight',
  },
  fluffyKitten: {
    stage: 'from-dawn-200/70 to-dawn-100',
    blob: 'bg-white/50',
    badge: 'bg-pear-300 text-midnight shadow-[0_4px_0_#C9C19A]',
    price: 'text-midnight',
  },
  cockatiel: {
    stage: 'from-pear-100 to-dawn-200/70',
    blob: 'bg-white/55',
    badge: 'bg-logo text-white shadow-[0_4px_0_#075A90]',
    price: 'text-midnight',
  },
};

export function Pricing() {
  return (
    <section id="pricing" className="section-pad relative overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-pear via-dawn-50/60 to-pear" />
      <div aria-hidden="true" className="pointer-events-none absolute -left-24 top-20 -z-10 h-80 w-80 rounded-full bg-dawn-100/80 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-20 bottom-16 -z-10 h-80 w-80 rounded-full bg-pear-200/80 blur-3xl" />

      <FloatDecor type="paw" animation="drift" delay={0.4} className="left-[4%] top-[10%] hidden w-9 rotate-12 text-midnight/10 lg:block" />
      <FloatDecor type="heart" animation="drift" delay={0.9} className="right-[6%] top-[14%] hidden w-7 text-[#E08E86]/60 lg:block" />

      <div className="container-page">
        <SectionHeading
          align="center"
          eyebrow="Transparent pricing"
          title={
            <>
              Gentle care, with <span className="text-logo">clear</span> starting prices.
            </>
          }
          description="A few everyday services and what they start from. Every pet is different, so your vet will always confirm the plan and cost before treatment."
          className="max-w-3xl"
        />

        <div className="mt-10 grid gap-4 sm:grid-cols-2 sm:gap-5 lg:mt-14 lg:grid-cols-3">
          {pricingItems.map((item, index) => {
            const tone = cardTones[item.character] ?? cardTones.persianKitten;
            return (
              <Reveal key={item.id} delay={(index % 3) * 0.07} className="h-full">
                <article className="clay-card group relative flex h-full flex-col overflow-hidden rounded-[2rem] p-4 transition-transform duration-300 hover:-translate-y-1 sm:p-5">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-3">
                      <span
                        className={cn(
                          'flex h-11 w-11 shrink-0 items-center justify-center rounded-[1rem] transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:-rotate-6 group-hover:scale-105',
                          tone.badge,
                        )}
                        aria-hidden="true"
                      >
                        <Icon name={item.icon} size={21} strokeWidth={2.4} />
                      </span>
                      <div>
                        <h3 className="font-display text-[1.12rem] font-bold leading-tight text-midnight">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-[0.84rem] font-semibold leading-snug text-midnight/60">
                          {item.note}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-auto flex items-end justify-between gap-3 pt-5 sm:gap-4">
                    <div className="min-w-0 flex-1">
                      <p className="text-[0.68rem] font-extrabold uppercase tracking-[0.16em] text-midnight/55">
                        Starting from
                      </p>
                      <p
                        aria-label={`${item.prefix}${item.price}`}
                        className={cn(
                          'mt-1.5 inline-flex items-baseline gap-1 whitespace-nowrap font-display text-[1.85rem] font-extrabold leading-none tracking-[-0.02em] tabular-nums min-[375px]:text-[2rem] sm:text-[2.15rem]',
                          tone.price,
                        )}
                      >
                        <span className="font-sans text-[0.92em] font-extrabold leading-none" aria-hidden="true">
                          ₹
                        </span>
                        <span>{item.price}</span>
                      </p>
                    </div>

                    <div
                      className={cn(
                        'relative h-20 w-24 shrink-0 overflow-hidden rounded-[1.25rem] border border-white/70 bg-gradient-to-br sm:h-24 sm:w-28 sm:rounded-[1.4rem] md:w-32',
                        tone.stage,
                      )}
                    >
                      <span aria-hidden="true" className={cn('absolute left-1/2 top-1/2 h-[78%] w-[68%] -translate-x-1/2 -translate-y-1/2 rounded-[48%_52%_45%_55%/50%_46%_54%_50%]', tone.blob)} />
                      <FloatDecor type="star" animation="twinkle" delay={0.3} className="absolute left-[12%] top-[14%] z-20 w-4 text-midnight/35" />
                      <FloatDecor type="heart" animation="drift" delay={0.7} className="absolute right-[12%] top-[18%] z-20 w-4 text-[#E08E86]" />
                      <div className="absolute inset-x-0 bottom-0 z-10 flex h-[92%] justify-center transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1 group-hover:scale-105">
                        <PetVisual character={item.character} decorative />
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.1} className="mt-7">
          <div className="clay-card flex flex-col items-start gap-4 rounded-[1.8rem] p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
            <div className="flex items-start gap-3.5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[0.95rem] bg-dawn-200 text-midnight shadow-[0_4px_0_#8FB8F2]" aria-hidden="true">
                <Icon name="Info" size={19} strokeWidth={2.5} />
              </span>
              <div>
                <p className="text-[0.88rem] font-semibold leading-relaxed text-midnight/70">{pricingDisclaimer}</p>
                <Link
                  to="/services/pet-vaccination"
                  className="group mt-2 inline-flex items-center gap-1.5 font-display text-[0.86rem] font-bold text-midnight underline decoration-dawn-400 decoration-2 underline-offset-4 transition-colors hover:text-logo"
                >
                  What to bring for vaccination
                  <Icon name="ArrowUpRight" size={15} strokeWidth={2.6} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </Link>
              </div>
            </div>
            <ClayButton href={whatsappUrl("Hello Liya's Animal & Bird Clinic! Could you help me with a cost estimate for my pet's care?")} icon="MessageCircle" className="shrink-0">
              Ask for an estimate
            </ClayButton>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
