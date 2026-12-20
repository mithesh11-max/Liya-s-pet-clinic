import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { ClayButton } from './ClayButton';
import { Icon } from './Icon';
import { FloatDecor } from './Decor';
import { PetVisual } from './PetPhoto';
import { appointmentChecklist } from '../../data/content';
import { site } from '../../data/site';
import type { AppointmentServiceId } from '../booking/bookingTypes';
import { cn } from '../../lib/utils';
import { bouncySpring, softSpring, viewportOnce } from '../../lib/motion';

interface PageCtaProps {
  eyebrow?: string;
  title: ReactNode;
  text: ReactNode;
  /** Prefilled WhatsApp message (legacy fallback). */
  message?: string;
  /** Optional appointment service preselected in /book-appointment. */
  bookingService?: AppointmentServiceId;
  showChecklist?: boolean;
  className?: string;
  id?: string;
}

/**
 * Midnight "Book an appointment" panel used on inner pages.
 */
export function PageCta({
  eyebrow = 'Book an appointment',
  title,
  text,
  bookingService,
  showChecklist = false,
  className,
  id = 'book-appointment',
}: PageCtaProps) {
  const bookingPath = bookingService ? `/book-appointment?service=${bookingService}` : '/book-appointment';
  return (
    <section id={id} className={cn('relative py-14 sm:py-20 lg:py-24', className)}>
      <div className="container-page">
        <motion.div
          data-reveal
          initial={{ opacity: 0, y: 36, scale: 0.985 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={viewportOnce}
          transition={softSpring}
          className="relative overflow-hidden rounded-[2.25rem] bg-[radial-gradient(125%_125%_at_12%_0%,#1B4190_0%,#0C2A66_44%,#081F5C_100%)] px-5 pb-8 pt-10 shadow-clay-lg sm:rounded-[2.75rem] sm:px-10 sm:pb-10 sm:pt-12 lg:px-14 lg:py-14"
        >
          {/* Ambient shapes + decorations */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-dot-grid-light opacity-35" />
          <div aria-hidden="true" className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-dawn-300/20 blur-3xl" />
          <div aria-hidden="true" className="pointer-events-none absolute -bottom-28 right-1/4 h-80 w-80 rounded-full bg-logo/25 blur-3xl" />
          <FloatDecor type="heart" animation="drift" delay={0.3} className="left-[5%] top-7 w-6 text-dawn-200/40 sm:w-8" />
          <FloatDecor type="feather" animation="drift" delay={1} className="right-[6%] top-6 hidden w-8 text-pear/25 lg:block" />
          <FloatDecor type="star" animation="twinkle" className="left-[46%] top-8 hidden w-5 text-pear/35 md:block" />
          <FloatDecor type="paw" animation="drift" delay={0.7} className="bottom-8 left-[38%] hidden w-7 rotate-12 text-pear/12 lg:block" />

          <div className="relative grid items-center gap-10 lg:grid-cols-[1.06fr_0.94fr] lg:gap-12">
            {/* Copy + CTAs */}
            <div>
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={viewportOnce}
                transition={{ ...softSpring, delay: 0.08 }}
                className="eyebrow mb-4 text-dawn-200"
              >
                <span className="inline-block h-2 w-2 rounded-full bg-dawn-200" aria-hidden="true" />
                {eyebrow}
              </motion.p>

              <motion.h2
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={viewportOnce}
                transition={{ ...softSpring, delay: 0.14 }}
                className="heading-lg max-w-xl text-balance text-pear"
              >
                {title}
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={viewportOnce}
                transition={{ ...softSpring, delay: 0.2 }}
                className="body-lg mt-5 max-w-xl text-pretty text-pear/75"
              >
                {text}
              </motion.p>

              {showChecklist ? (
                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={viewportOnce}
                  transition={{ ...softSpring, delay: 0.26 }}
                  className="mt-6"
                >
                  <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.18em] text-dawn-200/85">
                    Help us prepare — include these in your message
                  </p>
                  <ul className="grid gap-2 sm:grid-cols-2">
                    {appointmentChecklist.map((item, index) => (
                      <motion.li
                        key={item}
                        initial={{ opacity: 0, x: -12 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={viewportOnce}
                        transition={{ ...softSpring, delay: 0.3 + index * 0.06 }}
                        className="flex items-start gap-2.5 rounded-2xl border border-pear/10 bg-white/[0.055] px-3 py-2.5 text-[0.84rem] font-semibold leading-snug text-pear/85 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
                      >
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-dawn-200 text-midnight">
                          <Icon name="Check" size={12} strokeWidth={3.2} />
                        </span>
                        {item}
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>
              ) : null}

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={viewportOnce}
                transition={{ ...softSpring, delay: 0.32 }}
                className="mt-7 flex flex-wrap items-center gap-3"
              >
                <ClayButton to={bookingPath} variant="dawn" size="lg" icon="CalendarCheck" arrow>
                  Book an Appointment
                </ClayButton>
                <ClayButton href={site.phonePrimaryHref} variant="outline-light" size="lg" icon="Phone">
                  Call {site.phonePrimary}
                </ClayButton>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={viewportOnce}
                transition={{ delay: 0.42, duration: 0.5 }}
                className="mt-5 flex flex-col gap-1.5 text-[0.8rem] font-semibold text-pear/60"
              >
                <span className="inline-flex items-center gap-2">
                  <Icon name="Clock" size={14} strokeWidth={2.4} className="text-dawn-200" />
                  {site.hoursSummary}
                </span>
                <span className="inline-flex items-start gap-2">
                  <Icon name="Info" size={14} strokeWidth={2.4} className="mt-0.5 shrink-0 text-dawn-200" />
                  Appointments recommended. Please confirm availability, especially on Wednesdays. Not a
                  24-hour emergency hospital.
                </span>
              </motion.div>
            </div>

            {/* Clay appointment card */}
            <motion.div
              initial={{ opacity: 0, y: 34, rotate: 4 }}
              whileInView={{ opacity: 1, y: 0, rotate: 0 }}
              viewport={viewportOnce}
              transition={{ ...bouncySpring, delay: 0.16 }}
              className="relative mx-auto w-full max-w-sm lg:mr-2"
            >
              <div
                aria-hidden="true"
                className="absolute inset-0 -rotate-[4deg] rounded-[2.1rem] border border-white/15 bg-dawn-200/15"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 rotate-[2.5deg] rounded-[2.1rem] bg-white/[0.06]"
              />
              <div className="clay-card-solid relative rounded-[2.1rem] p-4 shadow-clay-lg sm:p-5">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-midnight text-pear shadow-[0_4px_0_#051540]">
                      <Icon name="CalendarCheck" size={19} strokeWidth={2.4} />
                    </span>
                    <div>
                      <p className="font-display text-[0.98rem] font-extrabold leading-tight text-midnight">
                        Your visit
                      </p>
                      <p className="text-[0.7rem] font-extrabold uppercase tracking-[0.14em] text-midnight/45">
                        Kothanur · Bengaluru
                      </p>
                    </div>
                  </div>
                  <span className="rounded-full bg-dawn-100 px-2.5 py-1 text-[0.68rem] font-extrabold uppercase tracking-[0.12em] text-midnight/70">
                    Open all days
                  </span>
                </div>

                <div className="group relative mt-4 h-52 overflow-hidden rounded-[1.6rem] border border-midnight/8 bg-dawn sm:h-56">
                  <div className="absolute inset-x-0 bottom-0 flex h-[94%] items-end justify-center gap-0.5 px-2">
                    <div className="h-[82%] w-auto shrink-0">
                      <PetVisual character="persianKitten" decorative />
                    </div>
                    <div className="h-[96%] w-auto shrink-0">
                      <PetVisual character="goldenPuppy" decorative />
                    </div>
                    <div className="h-[88%] w-auto shrink-0">
                      <PetVisual character="cockatiel" decorative />
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between gap-3 rounded-2xl bg-midnight px-4 py-3 text-pear">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-dawn text-midnight">
                      <Icon name="MessageCircle" size={15} strokeWidth={2.5} />
                    </span>
                    <div className="min-w-0">
                      <p className="font-display text-[0.86rem] font-bold leading-tight">We&rsquo;ll confirm your slot</p>
                      <p className="truncate text-[0.72rem] font-semibold text-pear/60">Usually over WhatsApp</p>
                    </div>
                  </div>
                  <div className="flex -space-x-2" aria-hidden="true">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-midnight bg-dawn-200 text-midnight">
                      <Icon name="Dog" size={14} strokeWidth={2.4} />
                    </span>
                    <span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-midnight bg-pear text-midnight">
                      <Icon name="Cat" size={14} strokeWidth={2.4} />
                    </span>
                    <span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-midnight bg-dawn text-midnight">
                      <Icon name="Bird" size={14} strokeWidth={2.4} />
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
