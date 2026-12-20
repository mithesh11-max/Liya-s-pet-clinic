import { motion } from 'framer-motion';
import { Seo } from '../components/ui/Seo';
import { JsonLd } from '../components/ui/JsonLd';
import { PageHero } from '../components/ui/PageHero';
import { PageCta } from '../components/ui/PageCta';
import { ClayButton } from '../components/ui/ClayButton';
import { FloatDecor } from '../components/ui/Decor';
import { Icon } from '../components/ui/Icon';
import { Reveal } from '../components/ui/Reveal';
import { SectionHeading } from '../components/ui/SectionHeading';
import { PetVisual } from '../components/ui/PetPhoto';
import { testimonials, type Testimonial } from '../data/content';
import { OG_IMAGE, PAGE_META } from '../data/routes';
import { webPageSchema } from '../data/schema';
import { site } from '../data/site';
import { bouncySpring, viewportOnce } from '../lib/motion';
import { cn, cssVars } from '../lib/utils';

const accentStyles: Record<
  Testimonial['accent'],
  { card: string; stage: string; blob: string; label: string; quote: string; meta: string; decor: string; divider: string }
> = {
  dawn: {
    card: 'border-white/75 bg-gradient-to-br from-white/95 via-dawn-50/95 to-dawn-100/90 text-midnight shadow-clay-lg',
    stage: 'border-white/70 bg-gradient-to-br from-dawn-100 via-dawn-200/80 to-pear-50',
    blob: 'bg-white/55',
    label: 'border-midnight/10 bg-white/70 text-midnight/70',
    quote: 'text-midnight/82',
    meta: 'text-midnight/50',
    decor: 'text-logo',
    divider: 'border-midnight/10',
  },
  pear: {
    card: 'border-white/75 bg-gradient-to-br from-white/95 via-pear-50/95 to-pear-100/90 text-midnight shadow-clay-lg',
    stage: 'border-white/70 bg-gradient-to-br from-pear-100 via-pear-200/80 to-dawn-100',
    blob: 'bg-white/55',
    label: 'border-midnight/10 bg-white/70 text-midnight/70',
    quote: 'text-midnight/82',
    meta: 'text-midnight/50',
    decor: 'text-midnight',
    divider: 'border-midnight/10',
  },
  midnight: {
    card: 'border-white/12 bg-[radial-gradient(125%_125%_at_15%_0%,#1B4190_0%,#0C2A66_46%,#081F5C_100%)] text-pear shadow-clay-lg',
    stage: 'border-white/10 bg-white/[0.065]',
    blob: 'bg-dawn-300/25',
    label: 'border-pear/15 bg-white/[0.07] text-pear/80',
    quote: 'text-pear/88',
    meta: 'text-pear/50',
    decor: 'text-dawn-200',
    divider: 'border-pear/12',
  },
};

const characterSettings: Record<string, { flap?: boolean; wag?: boolean; className?: string }> = {
  africanGrey: { flap: true },
  cockatiel: { flap: true },
  tortoise: { wag: true, className: 'peek-loop' },
};

function AnimatedRating() {
  return (
    <div className="relative inline-flex" role="img" aria-label="4.7 out of 5 stars">
      <div className="flex gap-1.5 text-pear/18">
        {Array.from({ length: 5 }).map((_, index) => (
          <Icon key={index} name="Star" size={34} strokeWidth={0} fill="currentColor" />
        ))}
      </div>
      <div className="absolute inset-y-0 left-0 overflow-hidden text-dawn-200" style={{ width: '94%' }}>
        <div className="flex w-max gap-1.5">
          {Array.from({ length: 5 }).map((_, index) => (
            <motion.span
              key={index}
              initial={{ opacity: 0, scale: 0.2, rotate: -35, y: 8 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 0, y: 0 }}
              viewport={viewportOnce}
              transition={{ ...bouncySpring, delay: 0.25 + index * 0.13 }}
              className="inline-flex drop-shadow-[0_4px_8px_rgba(208,227,255,0.25)]"
            >
              <Icon name="Star" size={34} strokeWidth={0} fill="currentColor" />
            </motion.span>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ReviewsPage() {
  return (
    <>
      <Seo page="reviews" path="/reviews" />
      <JsonLd
        data={webPageSchema({
          type: 'WebPage',
          path: '/reviews',
          name: PAGE_META.reviews.title,
          description: PAGE_META.reviews.description,
          primaryImage: OG_IMAGE,
        })}
        id="schema-webpage"
      />

      <PageHero
        breadcrumbs={[{ label: 'Reviews' }]}
        path="/reviews"
        eyebrow="Pet parent stories"
        title={
          <>
            Tail wags, happy chirps &amp; <span className="text-dawn-200">healed shells.</span>
          </>
        }
        highlight="Rated 4.7 stars by pet parents on Google"
        description="A few notes shared by families who trusted us with their parrots, cockatiels, conures, tortoises and little companions in Kothanur."
        actions={
          <>
            <ClayButton href={site.maps.reviews} variant="dawn" size="lg" icon="Star" arrow>
              Read all reviews on Google
            </ClayButton>
            <ClayButton to="/services" variant="outline-light" size="lg" arrow>
              Explore our services
            </ClayButton>
          </>
        }
        meta={
          <span className="inline-flex flex-wrap items-center gap-x-4 gap-y-1">
            <span className="inline-flex items-center gap-1.5">
              <Icon name="Star" size={14} strokeWidth={2.5} className="text-dawn-200" />
              {site.rating.value} rating
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Icon name="MessageCircle" size={14} strokeWidth={2.5} className="text-dawn-200" />
              {site.rating.count} reviews
            </span>
          </span>
        }
        visual={
          <div className="relative aspect-[5/4] w-full">
            <div className="absolute inset-x-[3%] bottom-[5%] top-[6%] overflow-hidden rounded-[3rem] border border-white/15 bg-gradient-to-br from-dawn-200 via-dawn-100 to-pear shadow-[inset_0_2px_0_rgba(255,255,255,0.85),0_40px_70px_-36px_rgba(0,0,0,0.6)]">
              <div aria-hidden="true" className="absolute inset-0 bg-dot-grid opacity-25" />
              <span aria-hidden="true" className="absolute left-1/2 top-1/2 h-[68%] w-[66%] -translate-x-1/2 -translate-y-1/2 rounded-[48%_52%_45%_55%/50%_46%_54%_50%] bg-white/45" />

              <div className="absolute inset-x-0 bottom-0 flex h-[74%] items-end justify-center gap-1 px-4 sm:h-[82%]">
                <div className="h-[80%] w-auto shrink-0">
                  <PetVisual character="persianKitten" decorative />
                </div>
                <div className="h-[95%] w-auto shrink-0">
                  <PetVisual character="cockatiel" decorative />
                </div>
              </div>

              <div className="clay-card-solid absolute left-3 top-3 z-30 rounded-[1.15rem] px-3 py-2 sm:left-[6%] sm:top-[8%] sm:rounded-[1.3rem] sm:px-3.5 sm:py-2.5">
                <p className="flex items-center gap-1.5 font-display text-[1rem] font-extrabold leading-none text-midnight sm:text-[1.1rem]">
                  4.7
                  <span className="flex text-logo" aria-hidden="true">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Icon key={i} name="Star" size={12} strokeWidth={0} fill="currentColor" />
                    ))}
                  </span>
                </p>
                <p className="mt-1 text-[0.62rem] font-extrabold uppercase tracking-[0.12em] text-midnight/50 sm:text-[0.66rem]">{site.rating.count} Google reviews</p>
              </div>
            </div>

            <FloatDecor type="heart" animation="drift" delay={0.2} className="absolute right-[1%] top-[2%] z-30 w-7 text-[#E08E86]" />
            <FloatDecor type="star" animation="twinkle" delay={0.4} className="absolute left-[0%] top-[22%] z-30 w-6 text-dawn-200" />
          </div>
        }
      />

      {/* Rating band */}
      <section className="relative pb-4 pt-10 sm:pb-6 sm:pt-14">
        <div className="container-page">
          <Reveal y={24}>
            <div className="relative overflow-hidden rounded-[2.2rem] border border-white/12 bg-[radial-gradient(125%_125%_at_12%_0%,#1B4190_0%,#0C2A66_46%,#081F5C_100%)] p-6 text-pear shadow-clay-lg sm:p-8">
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-dot-grid-light opacity-35" />
              <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-dawn-300/20 blur-3xl" />
              <FloatDecor type="heart" animation="drift" delay={0.4} className="right-[6%] top-7 hidden w-8 text-dawn-200/30 lg:block" />

              <div className="relative flex flex-col items-center gap-6 text-center lg:flex-row lg:justify-between lg:text-left">
                <div className="flex flex-col items-center gap-4 sm:flex-row sm:gap-6">
                  <AnimatedRating />
                  <div>
                    <p className="font-display text-[2.5rem] font-extrabold leading-none text-pear">
                      4.7 <span className="text-lg font-bold text-pear/60">out of 5</span>
                    </p>
                    <p className="mt-2 text-[0.95rem] font-bold text-pear/68">
                      {site.rating.count} reviews from pet parents on Google
                    </p>
                  </div>
                </div>

                <a
                  href={site.maps.reviews}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 rounded-full bg-dawn-200 px-5 py-3 font-display text-[0.92rem] font-bold text-midnight shadow-[0_5px_0_#8FB8F2] transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0.5 active:shadow-[0_2px_0_#8FB8F2]"
                >
                  View on Google Maps
                  <Icon name="ArrowUpRight" size={17} strokeWidth={2.6} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-pad relative overflow-hidden pt-10 sm:pt-12 lg:pt-14">
        <div aria-hidden="true" className="pointer-events-none absolute -left-24 top-24 -z-10 h-80 w-80 rounded-full bg-dawn-100/80 blur-3xl" />
        <div aria-hidden="true" className="pointer-events-none absolute -right-24 bottom-10 -z-10 h-80 w-80 rounded-full bg-pear-200/80 blur-3xl" />

        <div className="container-page">
          <SectionHeading
            align="center"
            eyebrow="In their words"
            title="Three stories we hold close."
            description="Shared with permission from pet parents on our Google listing. We leave out names to keep things private."
            className="max-w-3xl"
          />

          <div className="mt-10 grid gap-5 md:grid-cols-3 lg:mt-12 lg:gap-6">
            {testimonials.map((testimonial, index) => {
              const accent = accentStyles[testimonial.accent];
              const settings = characterSettings[testimonial.character] ?? {};
              return (
                <Reveal key={testimonial.id} delay={index * 0.09} className="h-full">
                  <article
                    className={cn(
                      'group relative flex h-full flex-col overflow-hidden rounded-[2.2rem] border p-3.5 backdrop-blur-sm sm:p-4',
                      accent.card,
                    )}
                  >
                    <div className={cn('relative h-44 overflow-hidden rounded-[1.7rem] border sm:h-48', accent.stage)}>
                      <span aria-hidden="true" className={cn('absolute left-1/2 top-1/2 h-[82%] w-[68%] -translate-x-1/2 -translate-y-1/2 rounded-[48%_52%_45%_55%/50%_46%_54%_50%]', accent.blob)} />
                      <span aria-hidden="true" className="absolute left-[12%] top-[14%] h-9 w-9 rounded-full bg-white/25 blur-[1px]" />
                      <FloatDecor type="heart" animation="drift" delay={0.2 + index * 0.2} className={cn('absolute left-[10%] top-[16%] z-20 w-5', accent.decor)} />
                      <FloatDecor type="star" animation="twinkle" delay={0.4} className={cn('absolute right-[12%] top-[18%] z-20 w-4 opacity-70', accent.decor)} />
                      <FloatDecor type="feather" animation="drift" delay={0.8} className={cn('absolute bottom-[14%] left-[16%] z-10 w-5 -rotate-12 opacity-50', accent.decor)} />
                      <div className="absolute inset-x-0 bottom-0 z-10 flex h-[92%] justify-center px-3 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1.5 group-hover:scale-[1.05]">
                        <PetVisual
                          character={testimonial.character}
                          decorative
                          dark={testimonial.accent === 'midnight'}
                        />
                      </div>
                      <span className={cn('absolute left-3.5 top-3.5 z-30 rounded-full border px-2.5 py-1 text-[0.66rem] font-extrabold uppercase tracking-[0.13em] backdrop-blur-sm', accent.label)}>
                        {testimonial.label}
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col px-1.5 pb-1 pt-4 sm:px-2">
                      <Icon name="Quote" size={28} strokeWidth={0} fill="currentColor" className="opacity-15" aria-hidden="true" />
                      <blockquote className={cn('-mt-1.5 text-[0.97rem] font-semibold leading-relaxed', accent.quote)}>
                        <p>&ldquo;{testimonial.quote}&rdquo;</p>
                      </blockquote>
                      <div className={cn('mt-auto flex items-center gap-2 border-t pt-4 text-[0.72rem] font-extrabold uppercase tracking-[0.12em]', accent.divider, accent.meta)}>
                        <span className="inline-flex items-center gap-1.5">
                          <Icon name="PawPrint" size={13} strokeWidth={2.6} />
                          {testimonial.label}
                        </span>
                        <span aria-hidden="true" className="h-1 w-1 rounded-full bg-current opacity-60" />
                        <span>Google review highlight</span>
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>

          <Reveal delay={0.12} className="mt-8">
            <div className="clay-card mx-auto flex max-w-3xl flex-col items-start gap-4 rounded-[1.9rem] p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
              <div className="flex items-start gap-3.5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[1rem] bg-dawn-200 text-midnight shadow-[0_4px_0_#8FB8F2]" aria-hidden="true">
                  <Icon name="Info" size={20} strokeWidth={2.4} />
                </span>
                <div>
                  <p className="font-display text-[1.05rem] font-bold leading-tight text-midnight">A note on these reviews</p>
                  <p className="mt-1.5 text-[0.88rem] font-semibold leading-relaxed text-midnight/62">
                    Ratings and review counts come from the clinic&rsquo;s Google Maps listing. The three quotes above are
                    highlights from that listing, shown without reviewer names. Visit Google to read every review at the
                    source.
                  </p>
                </div>
              </div>
              <ClayButton href={site.maps.reviews} variant="outline" icon="ExternalLink" className="shrink-0">
                Open Google listing
              </ClayButton>
            </div>
          </Reveal>
        </div>
      </section>

      <PageCta
        eyebrow="Share your experience"
        title={
          <>
            Your pet&rsquo;s story could be <span className="text-dawn-200">the next one.</span>
          </>
        }
        text="Visited the clinic recently? Book a follow-up or checkup on WhatsApp — and if you'd like, leave a review on our Google listing to help other pet parents find us."
        message="Hello Liya's Animal & Bird Clinic! I'd like to book a visit for my pet. Species: ___, age: ___, concern: ___."
      />
    </>
  );
}
