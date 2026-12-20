import { Seo } from '../components/ui/Seo';
import { JsonLd } from '../components/ui/JsonLd';
import { PageHero } from '../components/ui/PageHero';
import { PageCta } from '../components/ui/PageCta';
import { ClayButton } from '../components/ui/ClayButton';
import { Accordion } from '../components/ui/Accordion';
import { MapEmbed } from '../components/ui/MapEmbed';
import { Reveal } from '../components/ui/Reveal';
import { SectionHeading } from '../components/ui/SectionHeading';
import { FloatDecor } from '../components/ui/Decor';
import { Icon } from '../components/ui/Icon';
import { PetVisual } from '../components/ui/PetPhoto';
import { OG_IMAGE, PAGE_META } from '../data/routes';
import { faqSchema, webPageSchema } from '../data/schema';
import { homeFaqs } from '../data/content';
import { fullAddress, site } from '../data/site';

const locationFaqIndexes = [0, 1, 8, 11];
const locationFaqs = locationFaqIndexes.map((index) => homeFaqs[index]).filter(Boolean);

const faqItems = locationFaqs.map((faq, index) => ({
  id: `location-faq-${index}`,
  number: String(index + 1).padStart(2, '0'),
  title: faq.question,
  content: <p className="text-[0.93rem] font-semibold leading-relaxed text-midnight/72">{faq.answer}</p>,
}));

const arrivalTips = [
  {
    icon: 'Navigation' as const,
    title: 'Coming by cab or auto',
    text: 'Ask for DR Bendre Layout, Gubbi Cross in Kothanur — just off Hennur–Bagalur Main Road.',
  },
  {
    icon: 'MapPin' as const,
    title: 'On Hennur–Bagalur Road',
    text: 'We are just off Hennur–Bagalur Main Road at Gubbi Cross, on 1st Main Road in DR Bendre Layout.',
  },
  {
    icon: 'Phone' as const,
    title: 'Unsure where to turn?',
    text: 'Call the clinic before you leave and we will help you find the entrance or answer questions about parking.',
  },
];

export function LocationPage() {
  return (
    <>
      <Seo page="location" path="/location/kothanur-bengaluru" />
      <JsonLd
        data={webPageSchema({
          type: 'ContactPage',
          path: '/location/kothanur-bengaluru',
          name: PAGE_META.location.title,
          description: PAGE_META.location.description,
          primaryImage: OG_IMAGE,
        })}
        id="schema-webpage"
      />
      <JsonLd data={faqSchema(locationFaqs)} id="schema-faq" />

      <PageHero
        breadcrumbs={[{ label: 'Location' }]}
        path="/location/kothanur-bengaluru"
        eyebrow="Location & directions"
        title={
          <>
            Find us in Kothanur, <span className="text-dawn-200">near Hennur Road.</span>
          </>
        }
        highlight="Your neighbourhood vet in DR Bendre Layout, Kothanur"
        description="Liya's Animal & Bird Clinic is easy to reach from Hennur, Gubbi Cross, Kalyan Nagar, HBR Layout and across North Bengaluru — located right off Hennur–Bagalur Main Road."
        actions={
          <>
            <ClayButton href={site.maps.directions} variant="dawn" size="lg" icon="Navigation" arrow>
              Get directions
            </ClayButton>
            <ClayButton to="/book-appointment" variant="outline-light" size="lg" icon="CalendarCheck">
              Book an Appointment
            </ClayButton>
          </>
        }
        meta={
          <span className="inline-flex flex-wrap items-center gap-x-2 gap-y-1">
            <Icon name="MapPin" size={14} strokeWidth={2.5} className="text-dawn-200" />
            {site.address.landmark}
          </span>
        }
        visual={
          <div className="relative aspect-[5/4.2] w-full">
            <div className="absolute inset-x-[3%] bottom-[7%] top-[6%] overflow-hidden rounded-[3rem] border border-white/20 bg-gradient-to-br from-dawn-200 via-dawn-100 to-pear shadow-[0_40px_70px_-36px_rgba(0,0,0,0.6)]">
              <div aria-hidden="true" className="absolute inset-0 bg-dot-grid opacity-25" />
              {/* Stylised clay map lines */}
              <svg viewBox="0 0 400 340" aria-hidden="true" className="absolute inset-0 h-full w-full opacity-70">
                <path d="M-20 250 C80 210 140 250 230 190 C300 145 330 90 420 70" fill="none" stroke="#FFFFFF" strokeWidth="26" strokeLinecap="round" opacity="0.75" />
                <path d="M-20 250 C80 210 140 250 230 190 C300 145 330 90 420 70" fill="none" stroke="#081F5C" strokeOpacity="0.14" strokeWidth="3" strokeDasharray="8 10" strokeLinecap="round" />
                <path d="M70 -10 C110 80 190 130 250 360" fill="none" stroke="#FFFFFF" strokeWidth="18" strokeLinecap="round" opacity="0.6" />
                <circle cx="320" cy="240" r="48" fill="#FFFFFF" opacity="0.35" />
                <circle cx="86" cy="96" r="34" fill="#FFFFFF" opacity="0.3" />
              </svg>

              <div className="clay-card-solid absolute left-[6%] top-[10%] z-20 max-w-[62%] rounded-[1.5rem] px-4 py-3">
                <p className="text-[0.62rem] font-extrabold uppercase tracking-[0.15em] text-midnight/45">Clinic address</p>
                <p className="mt-1 font-display text-[0.86rem] font-bold leading-snug text-midnight sm:text-[0.95rem]">
                  #56/47, 1st Main Road, Gubbi Cross, DR Bendre Layout, Kothanur, Bengaluru 560077
                </p>
              </div>

              <div className="absolute inset-x-0 bottom-0 flex h-[78%] items-end justify-center gap-1 px-4">
                <div className="h-[92%] w-auto shrink-0">
                  <PetVisual character="goldenPuppy" decorative />
                </div>
                <div className="h-[80%] w-auto shrink-0">
                  <PetVisual character="cockatiel" decorative />
                </div>
              </div>

              <div className="clay-card-solid absolute bottom-[16%] left-[43%] z-30 flex h-16 w-16 -rotate-6 items-center justify-center rounded-full text-midnight shadow-clay-lg">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-midnight text-pear">
                  <Icon name="MapPin" size={24} strokeWidth={2.4} />
                </span>
              </div>
            </div>

            <FloatDecor type="heart" animation="drift" delay={0.2} className="absolute left-[1%] top-[16%] z-30 w-7 text-[#E08E86]" />
            <FloatDecor type="star" animation="twinkle" delay={0.4} className="absolute right-[2%] top-[2%] z-30 w-6 text-dawn-200" />
          </div>
        }
      />

      {/* Address + map */}
      <section className="section-pad relative overflow-hidden">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-pear via-dawn-50/60 to-pear" />
        <div aria-hidden="true" className="pointer-events-none absolute -right-24 top-24 -z-10 h-80 w-80 rounded-full bg-dawn-200/50 blur-3xl" />

        <div className="container-page">
          <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-8">
            <Reveal y={28}>
              <div className="clay-card-solid flex h-full flex-col rounded-[2.2rem] p-5 sm:p-7">
                <div className="flex items-start gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[1.05rem] bg-midnight text-pear shadow-[0_5px_0_#051540]" aria-hidden="true">
                    <Icon name="MapPin" size={22} strokeWidth={2.4} />
                  </span>
                  <div>
                    <p className="eyebrow mb-1.5 text-midnight/50">Visit the clinic</p>
                    <address className="not-italic font-display text-[1.16rem] font-bold leading-snug text-midnight sm:text-[1.28rem]">
                      {site.address.lines.map((line) => (
                        <span key={line} className="block">{line}</span>
                      ))}
                    </address>
                    <p className="mt-2 text-[0.82rem] font-bold text-logo">{site.address.landmark}</p>
                  </div>
                </div>

                <div className="mt-6 rounded-[1.6rem] border border-midnight/8 bg-dawn-50/80 p-4 sm:p-5">
                  <div className="flex items-center justify-between gap-3">
                    <p className="inline-flex items-center gap-2 font-display text-[1rem] font-bold text-midnight">
                      <Icon name="Clock" size={18} strokeWidth={2.5} className="text-logo" />
                      Opening hours
                    </p>
                    <span className="rounded-full bg-white/80 px-2.5 py-1 text-[0.68rem] font-extrabold uppercase tracking-[0.12em] text-midnight/65">
                      {site.hours.days}
                    </span>
                  </div>
                  <div className="mt-3 grid grid-cols-2 gap-2.5">
                    <div className="rounded-2xl bg-white/70 px-3 py-2.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.9)]">
                      <p className="text-[0.66rem] font-extrabold uppercase tracking-[0.14em] text-midnight/45">Morning</p>
                      <p className="mt-0.5 font-display text-[0.95rem] font-bold leading-tight text-midnight">{site.hours.morning}</p>
                    </div>
                    <div className="rounded-2xl bg-white/70 px-3 py-2.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.9)]">
                      <p className="text-[0.66rem] font-extrabold uppercase tracking-[0.14em] text-midnight/45">Evening</p>
                      <p className="mt-0.5 font-display text-[0.95rem] font-bold leading-tight text-midnight">{site.hours.evening}</p>
                    </div>
                  </div>
                  <p className="mt-3 flex items-start gap-2 text-[0.8rem] font-semibold leading-relaxed text-midnight/60">
                    <Icon name="Info" size={15} strokeWidth={2.4} className="mt-0.5 shrink-0 text-logo" />
                    {site.hours.note} The clinic is not a 24-hour emergency hospital.
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-2.5">
                  <ClayButton href={site.maps.directions} icon="Navigation" arrow>
                    Open directions
                  </ClayButton>
                  <ClayButton href={site.phonePrimaryHref} variant="outline" icon="Phone">
                    Call {site.phonePrimary}
                  </ClayButton>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.1} y={28}>
              <div className="flex h-full flex-col">
                <MapEmbed className="flex-1" heightClassName="h-[340px] sm:h-[420px] lg:h-full lg:min-h-[480px]" />
                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 px-1 text-[0.8rem] font-bold text-midnight/55">
                  <span className="inline-flex items-center gap-1.5">
                    <Icon name="MapPin" size={14} strokeWidth={2.5} className="text-logo" />
                    Map data from the clinic&rsquo;s Google Maps business listing
                  </span>
                  <a href={site.maps.place} target="_blank" rel="noopener noreferrer" className="link-underline font-extrabold text-midnight">
                    View on Google Maps
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Directions */}
      <section id="directions" className="section-pad relative scroll-mt-24 overflow-hidden">
        <div className="container-page">
          <SectionHeading
            align="center"
            eyebrow="Getting here"
            title="How to find the clinic."
            description="Pop open Google Maps for live directions, or use these simple pointers to orient yourself on Hennur Road."
            className="max-w-3xl"
          />

          <div className="mt-10 grid gap-4 md:grid-cols-3 lg:gap-5">
            {arrivalTips.map((tip, index) => (
              <Reveal key={tip.title} delay={index * 0.08} className="h-full">
                <article className="clay-card group flex h-full flex-col rounded-[1.9rem] p-5 sm:p-6">
                  <span className="flex h-11 w-11 items-center justify-center rounded-[1rem] bg-dawn-200 text-midnight shadow-[0_4px_0_#8FB8F2] transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:-rotate-6" aria-hidden="true">
                    <Icon name={tip.icon} size={20} strokeWidth={2.4} />
                  </span>
                  <h3 className="mt-4 font-display text-[1.15rem] font-bold leading-tight text-midnight">{tip.title}</h3>
                  <p className="mt-2 text-[0.9rem] font-semibold leading-relaxed text-midnight/65">{tip.text}</p>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.14} className="mt-8">
            <div className="clay-card flex flex-col items-start gap-4 rounded-[1.9rem] p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
              <div className="flex items-start gap-3.5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[1rem] bg-midnight text-pear shadow-[0_4px_0_#051540]" aria-hidden="true">
                  <Icon name="Navigation" size={20} strokeWidth={2.4} />
                </span>
                <div>
                  <p className="font-display text-[1.08rem] font-bold leading-tight text-midnight">Full address for your maps app</p>
                  <p className="mt-1 max-w-xl text-[0.88rem] font-semibold leading-relaxed text-midnight/62">{fullAddress()}</p>
                </div>
              </div>
              <ClayButton
                href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(fullAddress())}`}
                variant="outline"
                icon="Navigation"
                className="shrink-0"
              >
                Directions
              </ClayButton>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Nearby areas */}
      <section id="nearby-areas" className="section-pad relative scroll-mt-24 overflow-hidden pt-0 sm:pt-0 lg:pt-0">
        <div className="container-page">
          <Reveal y={26}>
            <div className="relative overflow-hidden rounded-[2.3rem] border border-white/12 bg-[radial-gradient(125%_125%_at_12%_0%,#1B4190_0%,#0C2A66_46%,#081F5C_100%)] p-6 text-pear shadow-clay-lg sm:p-9 lg:p-11">
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-dot-grid-light opacity-35" />
              <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-dawn-300/20 blur-3xl" />
              <FloatDecor type="paw" animation="drift" delay={0.4} className="right-[8%] top-8 hidden w-8 rotate-12 text-dawn-200/25 lg:block" />

              <div className="relative grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-center">
                <div>
                  <p className="eyebrow mb-3 text-dawn-200">Nearby areas we welcome</p>
                  <h2 className="heading-lg text-pear">Serving pet families across North Bengaluru.</h2>
                  <p className="body-lg mt-4 max-w-xl text-pear/72">
                    Many of our pet parents travel in from Hennur, Kalyan Nagar, HBR Layout, Horamavu and beyond. If
                    you&rsquo;re not sure whether we can help your companion, just ask before you travel.
                  </p>
                  <div className="mt-6 flex flex-wrap gap-2.5">
                    <ClayButton to="/book-appointment" variant="dawn" icon="CalendarCheck" arrow>
                      Book an Appointment
                    </ClayButton>
                    <ClayButton to="/contact" variant="outline-light" arrow>
                      Contact &amp; hours
                    </ClayButton>
                  </div>
                </div>

                <ul className="flex flex-wrap gap-2.5" role="list">
                  {site.nearbyAreas.map((area, index) => (
                    <li key={area}>
                      <Reveal delay={0.04 + index * 0.03} y={12}>
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-pear/15 bg-white/[0.07] px-3.5 py-2 text-[0.84rem] font-extrabold text-pear/85 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
                          <Icon name="MapPin" size={13} strokeWidth={2.6} className="text-dawn-200" />
                          {area}
                        </span>
                      </Reveal>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Quick location FAQs */}
      <section className="section-pad relative overflow-hidden pt-0 sm:pt-0 lg:pt-0">
        <div className="container-page">
          <div className="mx-auto max-w-3xl">
            <SectionHeading
              align="center"
              eyebrow="Before you travel"
              title="Location questions, answered."
              className="max-w-2xl"
            />
            <Reveal delay={0.1} className="mt-8">
              <Accordion
                items={faqItems}
                defaultOpen={['location-faq-0']}
                ariaLabel="Location and visiting questions"
                itemClassName="!rounded-[1.8rem]"
                panelClassName="sm:!pl-[4.4rem]"
              />
            </Reveal>
          </div>
        </div>
      </section>

      <PageCta
        eyebrow="Plan your visit"
        title={
          <>
            We&rsquo;d love to meet your <span className="text-dawn-200">little companion.</span>
          </>
        }
        text="Message us before you travel so we can confirm availability, especially on Wednesdays, and help you prepare for the visit."
        message="Hello Liya's Animal & Bird Clinic! I'd like to plan a visit. My pet is a ___ (species) and I'd like to come on ___. Could you confirm availability?"
      />
    </>
  );
}
