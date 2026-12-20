import { Link } from 'react-router-dom';
import { Seo } from '../components/ui/Seo';
import { JsonLd } from '../components/ui/JsonLd';
import { PageHero } from '../components/ui/PageHero';
import { PageCta } from '../components/ui/PageCta';
import { ClayButton } from '../components/ui/ClayButton';
import { Accordion } from '../components/ui/Accordion';
import { TiltCard } from '../components/ui/TiltCard';
import { Reveal } from '../components/ui/Reveal';
import { SectionHeading } from '../components/ui/SectionHeading';
import { FloatDecor } from '../components/ui/Decor';
import { Icon } from '../components/ui/Icon';
import { EditorialServiceStage, PetVisual } from '../components/ui/PetPhoto';
import { services, servicePageList, allServiceFaqs } from '../data/services';
import { OG_IMAGE, PAGE_META } from '../data/routes';
import { faqSchema, serviceItemListSchema, webPageSchema } from '../data/schema';
import { whatsappUrl } from '../data/site';
import { bouncySpring, softSpring } from '../lib/motion';
import { cssVars } from '../lib/utils';

const careSteps = [
  {
    number: '01',
    icon: 'MessageCircle' as const,
    title: 'Tell us what you notice',
    text: 'Message us on WhatsApp or call with your pet’s species, age and the concern. We’ll suggest the right service and a suitable time.',
  },
  {
    number: '02',
    icon: 'Stethoscope' as const,
    title: 'Gentle examination',
    text: 'The vet examines your pet calmly, listens to your observations at home and checks what can be checked safely in the clinic.',
  },
  {
    number: '03',
    icon: 'ClipboardCheck' as const,
    title: 'A clear plan & estimate',
    text: 'If tests, treatment or surgery are needed, we explain why, what it involves and the expected cost before you decide.',
  },
  {
    number: '04',
    icon: 'HeartHandshake' as const,
    title: 'Home care & follow-up',
    text: 'You leave knowing how to give medicines, what to watch for and when to check back in.',
  },
];

const faqItems = allServiceFaqs.map((faq, index) => ({
  id: `services-faq-${index}`,
  number: String(index + 1).padStart(2, '0'),
  title: faq.question,
  content: <p className="text-[0.93rem] font-semibold leading-relaxed text-midnight/72">{faq.answer}</p>,
}));

const guideScene = {
  'avian-exotic-pet-care': 'avian',
  'dog-cat-veterinary-care': 'consultation',
  'pet-grooming': 'grooming',
  'pet-vaccination': 'vaccination',
  'pet-diagnostics-surgery': 'diagnostics',
  'pet-pharmacy': 'pharmacy',
} as const;

const guideTones = [
  'from-dawn-100 to-dawn-200/80',
  'from-pear-100 to-dawn-100',
  'from-dawn-50 to-pear-100',
  'from-pear-50 to-pear-200/80',
  'from-dawn-100 to-pear-100',
  'from-white to-dawn-100',
];

export function ServicesPage() {
  return (
    <>
      <Seo page="services" path="/services" />
      <JsonLd
        data={webPageSchema({
          type: 'CollectionPage',
          path: '/services',
          name: PAGE_META.services.title,
          description: PAGE_META.services.description,
          primaryImage: OG_IMAGE,
        })}
        id="schema-webpage"
      />
      <JsonLd data={serviceItemListSchema()} id="schema-service-list" />
      <JsonLd data={faqSchema(allServiceFaqs)} id="schema-faq" />

      <PageHero
        breadcrumbs={[{ label: 'Services' }]}
        path="/services"
        eyebrow="Care & services"
        title={
          <>
            Care for every <span className="text-dawn-200">feather, fur &amp; friend.</span>
          </>
        }
        highlight="Veterinary services in Kothanur, Bengaluru"
        description="From wellness checkups and vaccinations to avian medicine, grooming, diagnostics, surgery and an in-house pharmacy — thoughtful care stays connected under one roof."
        actions={
          <>
            <ClayButton to="/book-appointment" variant="dawn" size="lg" icon="CalendarCheck" arrow>
              Book an Appointment
            </ClayButton>
            <ClayButton to="/services#service-directory" variant="outline-light" size="lg" arrow>
              Explore care guides
            </ClayButton>
          </>
        }
        meta={
          <span className="inline-flex flex-wrap items-center gap-x-2 gap-y-1">
            <Icon name="Check" size={14} strokeWidth={3} className="text-dawn-200" />
            Dogs · Cats · Birds · Rabbits · Tortoises · Reptiles
          </span>
        }
        visual={
          <div className="relative aspect-[5/4] w-full">
            <div className="absolute inset-x-[3%] bottom-[5%] top-[6%] overflow-hidden rounded-[3rem] border border-white/15 bg-dawn shadow-[inset_0_2px_0_rgba(255,255,255,0.85),0_40px_70px_-36px_rgba(0,0,0,0.6)]">
              <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-[9%] select-none text-center font-editorial text-[4.5rem] font-bold leading-none tracking-[-0.04em] text-midnight/10">
                services.
              </span>
              <div className="absolute inset-x-0 bottom-0 flex h-[86%] items-end justify-center gap-0.5 px-3">
                <div className="h-[78%] w-auto shrink-0">
                  <PetVisual character="rabbit" decorative />
                </div>
                <div className="h-[96%] w-auto shrink-0">
                  <PetVisual character="goldenPuppy" decorative />
                </div>
                <div className="h-[88%] w-auto shrink-0">
                  <PetVisual character="cockatiel" decorative />
                </div>
              </div>

              <div className="clay-card-solid absolute bottom-[8%] left-1/2 z-30 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full px-3.5 py-1.5">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-midnight text-pear" aria-hidden="true">
                  <Icon name="Feather" size={12} strokeWidth={2.6} />
                </span>
                <span className="font-display text-[0.76rem] font-bold text-midnight">7 services, one clinic</span>
              </div>
            </div>
          </div>
        }
      />

      {/* 7 service cards */}
      <section className="section-pad relative overflow-hidden">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-pear via-dawn-50/60 to-pear" />
        <div aria-hidden="true" className="pointer-events-none absolute -right-24 top-20 -z-10 h-80 w-80 rounded-full bg-dawn-200/50 blur-3xl" />

        <div className="container-page">
          <SectionHeading
            align="center"
            eyebrow="What we do"
            title="From tail wags to wing flaps."
            description="Seven connected services for the everyday checkup, the preventive plan and the unusual little patient."
            className="max-w-3xl"
          />

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3">
            {services.map((service, index) => (
              <Reveal key={service.id} delay={(index % 3) * 0.07} className="h-full">
                <TiltCard as="article" className="h-full rounded-[2rem]" innerClassName="h-full" maxTilt={5}>
                  <div className="clay-card flex h-full flex-col rounded-[2rem] p-3.5">
                    <Link
                      to={service.href}
                      className="group flex h-full flex-col rounded-[1.7rem] outline-none focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-4 focus-visible:outline-logo"
                    >
                      <div className="relative shrink-0">
                        <EditorialServiceStage
                          scene={service.scene}
                          aspectClass="aspect-[16/9.4]"
                          className="rounded-[1.6rem]"
                        />
                        <span className="absolute left-3 top-3 z-30 flex h-10 w-10 items-center justify-center rounded-[0.95rem] border border-white/60 bg-white/90 text-midnight shadow-clay-sm backdrop-blur-sm transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:-rotate-6 group-hover:scale-110" aria-hidden="true">
                          <Icon name={service.icon} size={19} strokeWidth={2.4} />
                        </span>
                        <span className="absolute right-3 top-3 z-30 rounded-full border border-white/60 bg-white/80 px-2.5 py-1 text-[0.64rem] font-extrabold uppercase tracking-[0.12em] text-midnight/70 backdrop-blur">
                          {service.tag}
                        </span>
                      </div>

                      <div className="flex flex-1 flex-col px-1.5 pb-2 pt-4">
                        <span className="font-display text-[0.76rem] font-extrabold tracking-[0.18em] text-midnight/40">{service.number}</span>
                        <h3 className="mt-1 font-display text-[1.32rem] font-bold leading-tight tracking-[-0.01em] text-midnight">{service.title}</h3>
                        <p className="mt-2 text-[0.9rem] font-bold leading-snug text-midnight/82">{service.summary}</p>
                        <p className="mt-1.5 text-[0.85rem] font-semibold leading-relaxed text-midnight/60">{service.description}</p>
                        <div className="mt-auto flex items-center justify-between gap-3 border-t border-midnight/10 pt-4">
                          <span className="font-display text-[0.9rem] font-bold text-midnight">{service.cta}</span>
                          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-midnight text-pear shadow-[0_4px_0_#051540] transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:translate-x-1 group-hover:scale-105" aria-hidden="true">
                            <Icon name="ArrowRight" size={16} strokeWidth={2.6} />
                          </span>
                        </div>
                      </div>
                    </Link>
                  </div>
                </TiltCard>
              </Reveal>
            ))}

            {/* Help card fills the 9th cell */}
            <Reveal delay={0.1} className="h-full">
              <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-[2rem] border border-white/12 bg-[radial-gradient(125%_125%_at_15%_0%,#1B4190_0%,#0C2A66_46%,#081F5C_100%)] p-6 text-pear shadow-clay-lg">
                <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-dot-grid-light opacity-35" />
                <FloatDecor type="heart" animation="drift" delay={0.3} className="absolute right-5 top-5 w-7 text-dawn-200/40" />
                <div className="relative">
                  <span className="flex h-11 w-11 items-center justify-center rounded-[1rem] bg-dawn-200 text-midnight shadow-[0_4px_0_#8FB8F2]" aria-hidden="true">
                    <Icon name="MessageCircle" size={20} strokeWidth={2.4} />
                  </span>
                  <h3 className="mt-4 font-display text-[1.55rem] font-bold leading-tight text-pear">
                    Not sure which service your pet needs?
                  </h3>
                  <p className="mt-2 text-[0.9rem] font-semibold leading-relaxed text-pear/70">
                    Tell us what you&rsquo;ve noticed. We&rsquo;ll point you in the right direction — even if that means
                    saying &ldquo;watch and wait&rdquo; for now.
                  </p>
                </div>
                <div className="relative mt-6">
                  <ClayButton href={whatsappUrl("Hello Liya's Animal & Bird Clinic! I'm not sure which service my pet needs. Could you guide me?")} variant="dawn" icon="MessageCircle" fullWidth>
                    Ask the clinic
                  </ClayButton>
                  <p className="mt-3 text-center text-[0.74rem] font-semibold text-pear/55">
                    Open all days · 9:30 AM – 2:00 PM &amp; 4:30 PM – 8:00 PM
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Service care guides */}
      <section id="service-directory" className="section-pad relative scroll-mt-24 overflow-hidden">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-pear via-dawn-50/70 to-pear" />
        <div aria-hidden="true" className="pointer-events-none absolute -left-24 top-1/3 -z-10 h-96 w-96 rounded-full bg-pear-200/70 blur-3xl" />

        <div className="container-page">
          <SectionHeading
            align="center"
            eyebrow="In-depth care guides"
            title="Explore each service in detail."
            description="What to expect, how we approach each concern and the questions pet parents ask most — written to help you feel prepared."
            className="max-w-3xl"
          />

          <div className="mt-10 grid gap-5 lg:mt-14 lg:grid-cols-2">
            {servicePageList.map((page, index) => (
              <Reveal key={page.slug} delay={(index % 2) * 0.08} className="h-full">
                <article className="clay-card group flex h-full flex-col rounded-[2.1rem] p-4 sm:p-5">
                  <div className="flex items-start gap-4">
                    <div className={`relative h-28 w-32 shrink-0 overflow-hidden rounded-[1.5rem] border border-white/75 bg-gradient-to-br shadow-clay-sm sm:h-32 sm:w-40 ${guideTones[index % guideTones.length]}`}>
                      <div className="absolute inset-0 transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:scale-105">
                        <EditorialServiceStage
                          scene={
                            guideScene[
                              page.slug.replace('/services/', '') as keyof typeof guideScene
                            ]
                          }
                          fill
                        />
                      </div>
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="eyebrow mb-2 text-[0.63rem] text-midnight/45">{page.eyebrow}</p>
                      <h3 className="font-display text-[1.2rem] font-bold leading-[1.14] text-midnight sm:text-[1.32rem]">
                        {page.highlight}
                      </h3>
                    </div>
                  </div>

                  <p className="mt-4 text-[0.9rem] font-semibold leading-relaxed text-midnight/65">{page.description}</p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {page.highlights.slice(0, 3).map((highlight) => (
                      <span
                        key={highlight.title}
                        className="inline-flex items-center gap-1.5 rounded-full border border-midnight/8 bg-white/70 px-2.5 py-1 text-[0.7rem] font-extrabold text-midnight/70"
                      >
                        <Icon name={highlight.icon} size={12} strokeWidth={2.6} className="text-logo" />
                        {highlight.title}
                      </span>
                    ))}
                  </div>

                  <div className="mt-auto flex items-center justify-between gap-3 border-t border-midnight/10 pt-4">
                    <Link
                      to={page.slug}
                      className="group/link inline-flex items-center gap-2 font-display text-[0.96rem] font-bold text-midnight"
                    >
                      <span className="link-underline">Read the {page.eyebrow.split(' ')[0].toLowerCase()} guide</span>
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-midnight text-pear shadow-[0_4px_0_#051540] transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover/link:translate-x-1">
                        <Icon name="ArrowRight" size={15} strokeWidth={2.6} />
                      </span>
                    </Link>
                    <span className="text-[0.72rem] font-extrabold uppercase tracking-[0.12em] text-midnight/35">
                      {page.sections.length} sections
                    </span>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* How a visit works */}
      <section className="section-pad relative overflow-hidden">
        <div className="container-page">
          <SectionHeading
            align="center"
            eyebrow="How a visit works"
            title="Calm, clear and never rushed."
            description="A simple rhythm for every appointment — whether it's a first puppy check or a delicate bird consultation."
            className="max-w-3xl"
          />

          <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4 lg:gap-5" role="list">
            {careSteps.map((step, index) => (
              <li key={step.number} className="h-full">
                <Reveal delay={index * 0.08} className="h-full">
                  <div className="clay-card group relative flex h-full flex-col rounded-[1.9rem] p-5">
                    <div className="flex items-center justify-between">
                      <span className="flex h-11 w-11 items-center justify-center rounded-[1rem] bg-midnight text-pear shadow-[0_4px_0_#051540] transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:-rotate-6" aria-hidden="true">
                        <Icon name={step.icon} size={20} strokeWidth={2.4} />
                      </span>
                      <span className="font-display text-[1.5rem] font-extrabold leading-none text-midnight/12">{step.number}</span>
                    </div>
                    <h3 className="mt-4 font-display text-[1.12rem] font-bold leading-tight text-midnight">{step.title}</h3>
                    <p className="mt-1.5 text-[0.88rem] font-semibold leading-relaxed text-midnight/62">{step.text}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Services FAQ */}
      <section className="section-pad relative overflow-hidden">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-pear via-dawn-50/60 to-pear" />
        <div className="container-page">
          <div className="mx-auto max-w-3xl">
            <SectionHeading
              align="center"
              eyebrow="Service questions"
              title="Quick answers before you book."
              className="max-w-2xl"
            />
            <Reveal delay={0.1} className="mt-8">
              <Accordion
                items={faqItems}
                defaultOpen={['services-faq-0']}
                ariaLabel="Questions about veterinary services"
                itemClassName="!rounded-[1.8rem]"
                panelClassName="sm:!pl-[4.4rem]"
              />
            </Reveal>
          </div>
        </div>
      </section>

      <PageCta
        eyebrow="Book an appointment"
        title={
          <>
            Let&rsquo;s find the right kind of care <span className="text-dawn-200">for your companion.</span>
          </>
        }
        text="Send us your pet's species, age and what you've noticed. We'll help you choose the right service and find a convenient slot."
        message="Hello Liya's Animal & Bird Clinic! I'd like help choosing the right service for my pet. Species: ___, age: ___, what I've noticed: ___."
      />
    </>
  );
}
