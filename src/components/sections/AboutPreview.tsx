import { motion } from 'framer-motion';
import { PetVisual } from '../ui/PetPhoto';
import { ClayButton } from '../ui/ClayButton';
import { Icon } from '../ui/Icon';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';
import { aboutFeatures } from '../../data/content';
import { bouncySpring, viewportOnce } from '../../lib/motion';

const featureBadgeTones = [
  'bg-midnight text-pear shadow-[0_4px_0_#051540]',
  'bg-dawn-300 text-midnight shadow-[0_4px_0_#8FB8F2]',
  'bg-pear-300 text-midnight shadow-[0_4px_0_#C9C19A]',
];

export function AboutPreview() {
  return (
    <section id="about-preview" className="section-pad relative overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-transparent via-dawn-50/60 to-transparent" />
      <div aria-hidden="true" className="pointer-events-none absolute -left-28 top-1/3 -z-10 h-80 w-80 rounded-full bg-dawn-100/80 blur-3xl" />

      <div className="container-page">
        <div className="grid items-center gap-12 lg:grid-cols-[0.92fr_1.08fr] lg:gap-14">
          {/* Portrait stage */}
          <Reveal className="order-1" y={34}>
            <div className="group relative mx-auto w-full max-w-[29rem]">
              <div className="relative aspect-square w-full">
                {/* Clean editorial arch portrait showcase (photorealistic cutouts, zero clay) */}
                <div className="absolute inset-x-[7%] bottom-[3%] top-[3%] overflow-hidden rounded-t-[11rem] rounded-b-[2.8rem] border border-midnight/8 bg-dawn shadow-clay-lg">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-[14%] select-none text-center font-editorial text-[4.5rem] font-bold leading-none tracking-[-0.04em] text-midnight/8"
                  >
                    care.
                  </span>
                  <div className="absolute inset-x-0 bottom-0 flex h-[86%] items-end justify-center gap-1 px-4">
                    <div className="h-[96%] w-auto shrink-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]">
                      <PetVisual character="goldenPuppy" decorative />
                    </div>
                    <div className="h-[74%] w-auto shrink-0 -ml-6 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1">
                      <PetVisual character="persianKitten" decorative />
                    </div>
                  </div>
                </div>

                {/* companion cockatiel cutout */}
                <motion.div
                  initial={{ opacity: 0, y: -18, x: 14 }}
                  whileInView={{ opacity: 1, y: 0, x: 0 }}
                  viewport={viewportOnce}
                  transition={{ ...bouncySpring, delay: 0.2 }}
                  className="pointer-events-none absolute right-2 top-[2%] z-20 h-[32%] sm:right-[-2%] sm:h-[36%]"
                >
                  <PetVisual character="cockatiel" decorative />
                </motion.div>

                {/* name plate */}
                <motion.div
                  initial={{ opacity: 0, y: 20, scale: 0.94 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={viewportOnce}
                  transition={{ ...bouncySpring, delay: 0.4 }}
                  className="absolute bottom-[4%] right-1 z-30 sm:bottom-[5%] sm:right-[-6%]"
                >
                  <div className="clay-card-solid flex items-center gap-2.5 rounded-[1.25rem] px-3 py-2 shadow-clay-lg sm:gap-3 sm:rounded-[1.4rem] sm:px-4 sm:py-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[0.85rem] bg-midnight text-pear shadow-[0_4px_0_#051540] sm:h-10 sm:w-10 sm:rounded-[0.95rem]">
                      <Icon name="Stethoscope" size={18} strokeWidth={2.4} />
                    </span>
                    <div>
                      <p className="font-display text-[0.88rem] font-extrabold leading-tight text-midnight sm:text-[0.98rem]">
                        Dr. Abhishek Gupta
                      </p>
                      <p className="mt-0.5 text-[0.62rem] font-extrabold uppercase tracking-[0.14em] text-midnight/50 sm:text-[0.68rem]">
                        Lead Veterinarian
                      </p>
                    </div>
                  </div>
                </motion.div>

                {/* corner chip */}
                <div className="clay-card absolute left-2 top-[7%] z-30 flex items-center gap-2 rounded-full px-2.5 py-1.5 text-[0.68rem] font-extrabold text-midnight sm:left-[-4%] sm:top-[8%] sm:px-3 sm:py-2 sm:text-[0.72rem]">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-dawn-200 text-midnight" aria-hidden="true">
                    <Icon name="HeartHandshake" size={13} strokeWidth={2.6} />
                  </span>
                  Compassion first
                </div>
              </div>
            </div>
          </Reveal>

          {/* Copy */}
          <div className="order-2">
            <SectionHeading
              align="left"
              eyebrow="Meet your vet"
              title={
                <>
                  Gentle hands, honest answers &amp; a big heart for little lives.
                </>
              }
              description="At Liya's Animal & Bird Clinic in Kothanur, care begins with listening. Led by Dr. Abhishek Gupta, our team looks after dogs, cats, birds and exotic companions with the patience we would want for our own."
              titleClassName="!text-[clamp(2rem,4.2vw,3.35rem)]"
            />

            <Reveal delay={0.12}>
              <p className="body-lg mt-4 max-w-2xl text-pretty text-midnight/70">
                From a nervous first puppy checkup to a cockatiel&rsquo;s egg-binding worry or a tortoise&rsquo;s
                shell review, we take time to understand what is going on — then explain the next step clearly,
                without jargon or hurry.
              </p>
            </Reveal>

            <ul className="mt-7 grid gap-3" role="list">
              {aboutFeatures.map((feature, index) => (
                <Reveal
                  as="li"
                  key={feature.title}
                  delay={0.16 + index * 0.08}
                  y={20}
                  className="clay-card group flex items-start gap-4 rounded-[1.5rem] p-4 transition-transform duration-300 hover:-translate-y-0.5 sm:p-5"
                >
                  <span
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-[1rem] transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:-rotate-6 group-hover:scale-105 ${featureBadgeTones[index % featureBadgeTones.length]}`}
                  >
                    <Icon name={feature.icon} size={21} strokeWidth={2.4} />
                  </span>
                  <div>
                    <h3 className="font-display text-[1.08rem] font-bold leading-tight text-midnight">
                      {feature.title}
                    </h3>
                    <p className="mt-1 text-[0.9rem] font-semibold leading-relaxed text-midnight/65">
                      {feature.text}
                    </p>
                  </div>
                </Reveal>
              ))}
            </ul>

            <Reveal delay={0.3} className="mt-7">
              <div className="flex flex-wrap items-center gap-3">
                <ClayButton to="/about-us" icon="Stethoscope" arrow>
                  Meet Dr. Abhishek Gupta
                </ClayButton>
                <ClayButton to="/book-appointment" variant="outline" icon="CalendarCheck">
                  Book a visit
                </ClayButton>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
