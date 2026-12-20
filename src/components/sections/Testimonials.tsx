import { motion } from 'framer-motion';
import { FloatDecor } from '../ui/Decor';
import { Icon } from '../ui/Icon';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';
import { site } from '../../data/site';
import { bouncySpring, viewportOnce } from '../../lib/motion';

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

      <div className="relative overflow-hidden bg-midnight pb-20 pt-6 text-pear sm:pb-24 lg:pb-28 lg:pt-8">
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
