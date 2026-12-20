import { useEffect, useRef } from 'react';
import { PetVisual } from '../ui/PetPhoto';
import { ClayButton } from '../ui/ClayButton';
import { Icon } from '../ui/Icon';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';
import { Stars } from '../ui/Stars';
import { whyFeatures } from '../../data/content';
import { site } from '../../data/site';
import { prefersReducedMotion } from '../../lib/utils';
import { Link } from 'react-router-dom';

const featureTones = [
  'bg-midnight text-pear shadow-[0_4px_0_#051540]',
  'bg-dawn-300 text-midnight shadow-[0_4px_0_#8FB8F2]',
  'bg-pear-300 text-midnight shadow-[0_4px_0_#C9C19A]',
  'bg-logo text-white shadow-[0_4px_0_#075A90]',
];

const familyPhotos = [
  { character: 'goldenPuppy', pos: 'bottom-0 left-[2%] z-20 h-[76%]', depth: 0.45 },
  { character: 'persianKitten', pos: 'bottom-0 right-[2%] z-20 h-[62%]', depth: 0.6 },
  { character: 'rabbit', pos: 'bottom-0 left-1/2 z-30 h-[56%] -translate-x-1/2', depth: 0.72 },
  { character: 'cockatiel', pos: 'right-[6%] top-[4%] z-10 h-[50%]', depth: 0.9 },
];

export function WhyChooseUs() {
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return undefined;
    let cancelled = false;
    let cleanup: (() => void) | undefined;

    (async () => {
      try {
        const [gsapModule, stModule] = await Promise.all([import('gsap'), import('gsap/ScrollTrigger')]);
        if (cancelled) return;
        const gsap = gsapModule.gsap ?? gsapModule.default;
        const ScrollTrigger = stModule.ScrollTrigger ?? stModule.default;
        gsap.registerPlugin(ScrollTrigger);
        const ctx = gsap.context(() => {
          const scope = rootRef.current;
          if (!scope) return;
          scope.querySelectorAll<HTMLElement>('[data-depth]').forEach((el) => {
            const depth = Number.parseFloat(el.dataset.depth || '0.4');
            gsap.fromTo(
              el,
              { y: depth * 36 },
              {
                y: depth * -36,
                ease: 'none',
                scrollTrigger: {
                  trigger: scope,
                  start: 'top bottom',
                  end: 'bottom top',
                  scrub: 1.1,
                },
              },
            );
          });
        }, rootRef);
        cleanup = () => ctx.revert();
      } catch {
        /* GSAP is an enhancement — the section works without it. */
      }
    })();

    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, []);

  return (
    <section ref={rootRef} id="why-us" className="section-pad relative overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-transparent via-dawn-50/70 to-transparent" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-24 top-10 -z-10 h-80 w-80 rounded-full bg-dawn-100/80 blur-3xl" />

      <div className="container-page">
        <div className="grid items-center gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
          {/* Editorial photo family stage */}
          <Reveal y={34} className="relative mx-auto w-full max-w-[31rem] lg:max-w-none">
            <div className="relative">
              <div
                aria-hidden="true"
                className="absolute -inset-2 -rotate-2 rounded-[3rem] border border-midnight/8 bg-dawn/50 sm:-inset-3"
              />
              <div className="relative aspect-[4/4.2] w-full overflow-hidden rounded-[2.6rem] border border-midnight/8 bg-dawn shadow-clay-lg sm:rounded-[3rem]">
                <span
                  aria-hidden="true"
                  data-depth="0.2"
                  className="pointer-events-none absolute inset-x-0 top-[10%] select-none text-center font-editorial text-[4.8rem] font-bold leading-none tracking-[-0.04em] text-midnight/10 sm:text-[6.2rem]"
                >
                  family.
                </span>

                {familyPhotos.map((item) => (
                  <div key={item.character} data-depth={item.depth} className={`pointer-events-none absolute ${item.pos}`}>
                    <PetVisual character={item.character} decorative />
                  </div>
                ))}
              </div>

              <div className="clay-card-solid absolute -bottom-4 left-1/2 z-40 flex -translate-x-1/2 items-center gap-2 rounded-full whitespace-nowrap px-3.5 py-2 shadow-clay-lg sm:-bottom-5 sm:gap-2.5 sm:px-4 sm:py-2.5">
                <span className="flex -space-x-1.5" aria-hidden="true">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-midnight text-pear sm:h-6 sm:w-6">
                    <Icon name="Heart" size={10} strokeWidth={2.8} fill="currentColor" />
                  </span>
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-dawn-200 text-midnight sm:h-6 sm:w-6">
                    <Icon name="Feather" size={10} strokeWidth={2.6} />
                  </span>
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-pear-300 text-midnight sm:h-6 sm:w-6">
                    <Icon name="PawPrint" size={10} strokeWidth={2.6} />
                  </span>
                </span>
                <span className="font-display text-[0.78rem] font-bold text-midnight sm:text-[0.88rem]">Every companion welcome</span>
              </div>
            </div>
          </Reveal>

          {/* Copy */}
          <div>
            <SectionHeading
              align="left"
              eyebrow="Why pet parents choose Liya's"
              title={
                <>
                  Big-clinic care, wrapped in neighbourhood warmth.
                </>
              }
              description="We are a small, hands-on team in Kothanur with a soft spot for the patients others might find tricky — and a calm, clear approach for every visit."
              titleClassName="!text-[clamp(2rem,4.1vw,3.3rem)]"
            />

            <ul className="mt-8 grid gap-3.5 sm:grid-cols-2" role="list">
              {whyFeatures.map((feature, index) => (
                <Reveal
                  as="li"
                  key={feature.title}
                  delay={0.1 + index * 0.07}
                  y={20}
                  className="clay-card group h-full rounded-[1.6rem] p-4 transition-transform duration-300 hover:-translate-y-1 sm:p-5"
                >
                  <span
                    className={`flex h-11 w-11 items-center justify-center rounded-[1rem] transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:-rotate-6 group-hover:scale-105 ${featureTones[index % featureTones.length]}`}
                  >
                    <Icon name={feature.icon} size={21} strokeWidth={2.4} />
                  </span>
                  <h3 className="mt-3.5 font-display text-[1.08rem] font-bold leading-tight text-midnight">
                    {feature.title}
                  </h3>
                  <p className="mt-1.5 text-[0.88rem] font-semibold leading-relaxed text-midnight/65">
                    {feature.text}
                  </p>
                </Reveal>
              ))}
            </ul>

            <Reveal delay={0.28} className="mt-7">
              <div className="flex flex-wrap items-center gap-x-5 gap-y-4">
                <ClayButton to="/book-appointment" icon="CalendarCheck" arrow>
                  Book a visit
                </ClayButton>
                <Link
                  to="/about-us"
                  className="group inline-flex items-center gap-1.5 font-display text-[0.95rem] font-bold text-midnight/75 transition-colors hover:text-midnight"
                >
                  <span className="link-underline">More about our clinic</span>
                  <Icon
                    name="ArrowUpRight"
                    size={16}
                    strokeWidth={2.6}
                    className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </Link>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[0.84rem] font-bold text-midnight/65">
                <Stars value={4.7} starClassName="h-4 w-4" label="4.7 out of 5 stars" />
                <span>
                  {site.rating.value} rating · {site.rating.count} reviews from pet parents around Kothanur
                </span>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
