import { Link } from 'react-router-dom';
import { Seo } from '../components/ui/Seo';
import { JsonLd } from '../components/ui/JsonLd';
import { PageHero } from '../components/ui/PageHero';
import { PageCta } from '../components/ui/PageCta';
import { ClayButton } from '../components/ui/ClayButton';
import { Accordion } from '../components/ui/Accordion';
import { Reveal } from '../components/ui/Reveal';
import { SectionHeading } from '../components/ui/SectionHeading';
import { FloatDecor } from '../components/ui/Decor';
import { Icon } from '../components/ui/Icon';
import { EditorialServiceStage } from '../components/ui/PetPhoto';
import { servicePages } from '../data/services';
import { OG_IMAGE } from '../data/routes';
import { faqSchema, serviceSchema, webPageSchema } from '../data/schema';
import { site, whatsappUrl } from '../data/site';
import { cssVars } from '../lib/utils';

const highlightTones = [
  'bg-midnight text-pear shadow-[0_5px_0_#051540]',
  'bg-dawn-300 text-midnight shadow-[0_5px_0_#8FB8F2]',
  'bg-pear-300 text-midnight shadow-[0_5px_0_#C9C19A]',
  'bg-logo text-white shadow-[0_5px_0_#075A90]',
];

const relatedHref: Record<string, string> = {
  'avian-exotic-pet-care': '/services/avian-exotic-pet-care',
  'dog-cat-veterinary-care': '/services/dog-cat-veterinary-care',
  'pet-grooming': '/services/pet-grooming',
  'pet-vaccination': '/services/pet-vaccination',
  'pet-diagnostics-surgery': '/services/pet-diagnostics-surgery',
  'pet-pharmacy': '/services/pet-pharmacy',
};

interface ServicePageProps {
  slug: string;
}

/**
 * Reusable template for the six detailed service pages. All copy, sections,
 * process steps, FAQs and related links come from `servicePages[slug]`.
 */
export function ServicePage({ slug }: ServicePageProps) {
  const content = servicePages[slug];
  if (!content) return null;

  const faqItems = content.faqs.map((faq, index) => ({
    id: `service-faq-${index}`,
    number: String(index + 1).padStart(2, '0'),
    title: faq.question,
    content: <p className="text-[0.93rem] font-semibold leading-relaxed text-midnight/72">{faq.answer}</p>,
  }));

  const relatedPages = content.related
    .map((relatedSlug) => servicePages[relatedSlug])
    .filter(Boolean);

  return (
    <>
      <Seo page={content.pageKey} path={content.slug} />
      <JsonLd data={serviceSchema(content)} id="schema-service" />
      <JsonLd
        data={webPageSchema({
          type: 'WebPage',
          path: content.slug,
          name: content.highlight,
          description: content.description,
          primaryImage: OG_IMAGE,
        })}
        id="schema-webpage"
      />
      <JsonLd data={faqSchema(content.faqs)} id="schema-faq" />

      <PageHero
        breadcrumbs={[
          { label: 'Services', to: '/services' },
          { label: content.eyebrow },
        ]}
        path={content.slug}
        eyebrow={content.eyebrow}
        title={content.title}
        highlight={content.highlight}
        description={content.description}
        actions={
          <>
            <ClayButton
              to={
                slug === 'avian-exotic-pet-care'
                  ? '/book-appointment?service=avian-exotic'
                  : slug === 'dog-cat-veterinary-care'
                    ? '/book-appointment?service=general-consultation'
                    : slug === 'pet-grooming'
                      ? '/book-appointment?service=grooming'
                      : slug === 'pet-vaccination'
                        ? '/book-appointment?service=vaccination'
                        : slug === 'pet-diagnostics-surgery'
                          ? '/book-appointment?service=diagnostics'
                          : '/book-appointment'
              }
              variant="dawn"
              size="lg"
              icon="CalendarCheck"
              arrow
            >
              Book an Appointment
            </ClayButton>
            <ClayButton href={site.phonePrimaryHref} variant="outline-light" size="lg" icon="Phone">
              Call {site.phonePrimary}
            </ClayButton>
          </>
        }
        meta={
          <span className="inline-flex flex-wrap items-center gap-x-4 gap-y-1">
            <span className="inline-flex items-center gap-1.5">
              <Icon name="Clock" size={14} strokeWidth={2.5} className="text-dawn-200" />
              {site.hoursSummary}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Icon name="Info" size={14} strokeWidth={2.5} className="text-dawn-200" />
              Appointments recommended · Not a 24-hour emergency hospital
            </span>
          </span>
        }
        visual={
          <div className="relative aspect-[5/4] w-full">
            <div className="absolute inset-x-[2%] bottom-[6%] top-[5%] rotate-[-2deg] rounded-[3rem] border border-white/15 bg-dawn-200/20" />
            <div className="absolute inset-x-[2%] bottom-[6%] top-[5%] overflow-hidden rounded-[3rem] border border-white/20 bg-pear shadow-[0_40px_70px_-36px_rgba(0,0,0,0.65)]">
              <EditorialServiceStage scene={content.scene} fill label={content.highlight} />
            </div>
            <div className="clay-card-solid absolute -bottom-1 left-1/2 z-30 flex -translate-x-1/2 items-center gap-2 rounded-full whitespace-nowrap px-4 py-2 shadow-clay-lg">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-midnight text-pear" aria-hidden="true">
                <Icon name="PawPrint" size={12} strokeWidth={2.6} />
              </span>
              <span className="font-display text-[0.8rem] font-bold text-midnight">Kothanur · Near Decathlon, Hennur Road</span>
            </div>
            <FloatDecor type="heart" animation="drift" delay={0.2} className="absolute right-[1%] top-[2%] z-30 w-7 text-[#E08E86]" />
            <FloatDecor type="star" animation="twinkle" delay={0.4} className="absolute left-[0%] top-[18%] z-30 w-6 text-dawn-200" />
          </div>
        }
      />

      {/* Intro + highlights */}
      <section className="section-pad relative overflow-hidden">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-pear via-dawn-50/60 to-pear" />
        <div aria-hidden="true" className="pointer-events-none absolute -left-24 top-24 -z-10 h-80 w-80 rounded-full bg-dawn-100/80 blur-3xl" />

        <div className="container-page">
          <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
            <div>
              <p className="eyebrow mb-4 text-midnight/55">Overview</p>
              {content.intro.map((paragraph, index) => (
                <Reveal key={index} delay={index * 0.08}>
                  <p className={index === 0 ? 'font-display text-[1.3rem] font-bold leading-snug tracking-[-0.005em] text-midnight sm:text-[1.45rem]' : 'body-lg mt-4 text-pretty text-midnight/70'}>
                    {paragraph}
                  </p>
                </Reveal>
              ))}
            </div>

            <ul className="grid gap-3.5 sm:grid-cols-2" role="list">
              {content.highlights.map((highlight, index) => (
                <li key={highlight.title} className="h-full">
                  <Reveal delay={0.08 + index * 0.07} y={20} className="h-full">
                    <div className="clay-card group flex h-full flex-col rounded-[1.75rem] p-4 sm:p-5">
                      <span
                        className={`flex h-11 w-11 items-center justify-center rounded-[1rem] transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:-rotate-6 group-hover:scale-105 ${highlightTones[index % highlightTones.length]}`}
                        aria-hidden="true"
                      >
                        <Icon name={highlight.icon} size={21} strokeWidth={2.4} />
                      </span>
                      <h2 className="mt-3.5 font-display text-[1.1rem] font-bold leading-tight text-midnight">{highlight.title}</h2>
                      <p className="mt-1.5 text-[0.87rem] font-semibold leading-relaxed text-midnight/62">{highlight.text}</p>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Detail sections + sticky index */}
      <section className="section-pad relative overflow-hidden pt-0 sm:pt-0 lg:pt-0">
        <div className="container-page">
          <div className="grid gap-10 lg:grid-cols-[0.3fr_0.7fr] lg:gap-12">
            {/* Sticky index */}
            <aside className="lg:sticky lg:top-28 lg:self-start">
              <Reveal y={18}>
                <nav aria-label={`On this page: ${content.eyebrow}`} className="clay-card-solid rounded-[1.9rem] p-4 sm:p-5">
                  <p className="eyebrow mb-3 text-midnight/50">On this page</p>
                  <ul className="space-y-1" role="list">
                    {content.sections.map((section, index) => (
                      <li key={section.id}>
                        <a
                          href={`#${section.id}`}
                          className="group flex items-center gap-3 rounded-xl px-2.5 py-2 text-[0.88rem] font-bold leading-snug text-midnight/70 transition-colors hover:bg-dawn-100 hover:text-midnight"
                        >
                          <span className="font-display text-[0.72rem] font-extrabold tabular-nums text-midnight/35">
                            {String(index + 1).padStart(2, '0')}
                          </span>
                          <span className="flex-1">{section.title}</span>
                          <Icon name="ArrowRight" size={14} strokeWidth={2.6} className="shrink-0 text-midnight/25 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:text-midnight" />
                        </a>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-4 rounded-[1.4rem] bg-midnight p-4 text-pear">
                    <p className="font-display text-[1rem] font-bold leading-tight">Have a question about this service?</p>
                    <p className="mt-1.5 text-[0.8rem] font-semibold leading-relaxed text-pear/65">
                      Message the clinic with your pet&rsquo;s species, age and concern.
                    </p>
                    <ClayButton href={whatsappUrl(content.whatsappMessage)} variant="dawn" size="sm" icon="MessageCircle" fullWidth className="mt-3.5">
                      Ask on WhatsApp
                    </ClayButton>
                  </div>
                </nav>
              </Reveal>
            </aside>

            {/* Sections */}
            <div className="space-y-6">
              {content.sections.map((section, index) => (
                <Reveal key={section.id} delay={0.04} y={24}>
                  <section
                    id={section.id}
                    aria-labelledby={`${section.id}-heading`}
                    className="clay-card scroll-mt-28 rounded-[2.1rem] p-5 sm:p-7"
                  >
                    <div className="flex items-start gap-4">
                      <span className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-[1rem] bg-dawn-200 font-display text-[0.92rem] font-extrabold text-midnight shadow-[0_4px_0_#8FB8F2] sm:flex" aria-hidden="true">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <div className="min-w-0 flex-1">
                        <h2 id={`${section.id}-heading`} className="heading-md text-balance text-midnight">
                          {section.title}
                        </h2>

                        {section.paragraphs?.map((paragraph, pIndex) => (
                          <p key={pIndex} className="mt-3.5 text-[0.96rem] font-semibold leading-relaxed text-midnight/70">
                            {paragraph}
                          </p>
                        ))}

                        {section.bullets?.length ? (
                          <ul className="mt-4 grid gap-2.5" role="list">
                            {section.bullets.map((bullet) => (
                              <li key={bullet} className="flex items-start gap-2.5 rounded-2xl border border-white/75 bg-white/55 px-3.5 py-2.5 text-[0.9rem] font-bold leading-snug text-midnight/80">
                                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-midnight text-pear" aria-hidden="true">
                                  <Icon name="Check" size={12} strokeWidth={3.2} />
                                </span>
                                {bullet}
                              </li>
                            ))}
                          </ul>
                        ) : null}

                        {section.note ? (
                          <div className="mt-5 flex items-start gap-3 rounded-[1.4rem] border border-dawn-300/70 bg-dawn-50 p-4">
                            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-dawn-200 text-midnight" aria-hidden="true">
                              <Icon name="Info" size={16} strokeWidth={2.5} />
                            </span>
                            <p className="text-[0.88rem] font-bold leading-relaxed text-midnight/75">{section.note}</p>
                          </div>
                        ) : null}
                      </div>
                    </div>
                  </section>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="section-pad relative overflow-hidden">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-pear via-dawn-50/70 to-pear" />
        <div className="container-page">
          <SectionHeading
            align="center"
            eyebrow="What to expect"
            title="How this care usually flows."
            description="Every pet is different, but knowing the general steps helps visits feel calmer for both of you."
            className="max-w-3xl"
          />

          <ol className={`mt-10 grid gap-4 sm:grid-cols-2 ${content.process.length >= 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'} lg:gap-5`} role="list">
            {content.process.map((step, index) => (
              <li key={step.title} className="h-full">
                <Reveal delay={index * 0.08} className="h-full">
                  <div className="clay-card relative flex h-full flex-col rounded-[1.9rem] p-5">
                    <span className="font-display text-[1.7rem] font-extrabold leading-none text-midnight/15">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <h3 className="mt-2 font-display text-[1.12rem] font-bold leading-tight text-midnight">{step.title}</h3>
                    <p className="mt-1.5 text-[0.88rem] font-semibold leading-relaxed text-midnight/62">{step.text}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* FAQ + related */}
      <section className="section-pad relative overflow-hidden">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-pear via-dawn-50/60 to-pear" />
        <div aria-hidden="true" className="pointer-events-none absolute -right-24 top-24 -z-10 h-80 w-80 rounded-full bg-dawn-200/50 blur-3xl" />

        <div className="container-page">
          <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
            <div>
              <SectionHeading
                align="left"
                eyebrow="Questions pet parents ask"
                title="Good to know before you visit."
                titleClassName="!text-[clamp(1.9rem,3.8vw,2.8rem)]"
              />
              <Reveal delay={0.08} className="mt-7">
                <Accordion
                  items={faqItems}
                  defaultOpen={['service-faq-0']}
                  ariaLabel={`${content.eyebrow} frequently asked questions`}
                  itemClassName="!rounded-[1.7rem]"
                  panelClassName="sm:!pl-[4.2rem]"
                />
              </Reveal>
            </div>

            <div>
              <SectionHeading
                align="left"
                eyebrow="Related care"
                title="You might also need."
                titleClassName="!text-[clamp(1.9rem,3.8vw,2.8rem)]"
              />
              <ul className="mt-7 space-y-3.5" role="list">
                {relatedPages.map((page, index) => (
                  <li key={page.slug}>
                    <Reveal delay={0.08 + index * 0.07} y={18}>
                      <Link
                        to={relatedHref[page.slug] ?? page.slug}
                        className="clay-card group flex items-center gap-4 rounded-[1.8rem] p-3.5 pr-4 transition-transform duration-300 hover:-translate-y-1 sm:p-4"
                      >
                        <div className="relative h-24 w-28 shrink-0 overflow-hidden rounded-[1.3rem] border border-white/75 bg-dawn-100 shadow-clay-sm">
                          <div className="absolute inset-0 transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:scale-105">
                            <EditorialServiceStage scene={page.scene} fill />
                          </div>
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-[0.64rem] font-extrabold uppercase tracking-[0.13em] text-midnight/45">{page.eyebrow}</p>
                          <p className="mt-1 font-display text-[1.05rem] font-bold leading-tight text-midnight">{page.highlight}</p>
                          <span className="mt-2 inline-flex items-center gap-1.5 text-[0.8rem] font-extrabold text-logo">
                            Explore care
                            <Icon name="ArrowRight" size={14} strokeWidth={2.6} className="transition-transform duration-300 group-hover:translate-x-1" />
                          </span>
                        </div>
                      </Link>
                    </Reveal>
                  </li>
                ))}
              </ul>

              <Reveal delay={0.2} className="mt-5">
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 rounded-[1.6rem] border border-midnight/8 bg-white/55 px-4 py-3.5 text-[0.83rem] font-bold text-midnight/65">
                  <Link to="/services" className="group inline-flex items-center gap-1.5 transition-colors hover:text-midnight">
                    <Icon name="ArrowUpRight" size={15} strokeWidth={2.6} className="rotate-[-135deg]" />
                    <span className="link-underline">All services</span>
                  </Link>
                  <Link to="/reviews" className="group inline-flex items-center gap-1.5 transition-colors hover:text-midnight">
                    <Icon name="Star" size={15} strokeWidth={2.4} />
                    <span className="link-underline">Pet parent reviews</span>
                  </Link>
                  <Link to="/location/kothanur-bengaluru" className="group inline-flex items-center gap-1.5 transition-colors hover:text-midnight">
                    <Icon name="MapPin" size={15} strokeWidth={2.4} />
                    <span className="link-underline">Clinic location</span>
                  </Link>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <PageCta
        eyebrow="Book an appointment"
        title={content.ctaTitle}
        text={content.ctaText}
        bookingService={
          slug === 'avian-exotic-pet-care'
            ? 'avian-exotic'
            : slug === 'dog-cat-veterinary-care'
              ? 'general-consultation'
              : slug === 'pet-grooming'
                ? 'grooming'
                : slug === 'pet-vaccination'
                  ? 'vaccination'
                  : slug === 'pet-diagnostics-surgery'
                    ? 'diagnostics'
                    : undefined
        }
      />
    </>
  );
}
