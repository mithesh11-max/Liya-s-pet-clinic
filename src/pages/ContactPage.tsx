import { Link } from 'react-router-dom';
import { Seo } from '../components/ui/Seo';
import { JsonLd } from '../components/ui/JsonLd';
import { PageHero } from '../components/ui/PageHero';
import { AppointmentBooking } from '../components/booking/AppointmentBooking';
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
import { site, whatsappUrl } from '../data/site';
import { cssVars } from '../lib/utils';

const contactFaqIndexes = [1, 8, 7, 11];
const contactFaqs = contactFaqIndexes.map((index) => homeFaqs[index]).filter(Boolean);

const faqItems = contactFaqs.map((faq, index) => ({
  id: `contact-faq-${index}`,
  number: String(index + 1).padStart(2, '0'),
  title: faq.question,
  content: <p className="text-[0.93rem] font-semibold leading-relaxed text-midnight/72">{faq.answer}</p>,
}));

const channels = [
  {
    icon: 'MessageCircle' as const,
    kicker: 'Fastest for booking',
    title: 'WhatsApp',
    text: 'Send your name, your pet’s species, age and what you’ve noticed. We’ll help you find a suitable slot.',
    action: { label: 'Chat on WhatsApp', href: whatsappUrl(), external: true },
    tone: 'bg-midnight text-pear shadow-clay-lg',
    badge: 'bg-dawn-200 text-midnight shadow-[0_4px_0_#8FB8F2]',
    labelTone: 'text-dawn-200',
    bodyTone: 'text-pear/72',
  },
  {
    icon: 'Phone' as const,
    kicker: 'Speak to the clinic',
    title: 'Call us',
    text: 'Two numbers reach the clinic. If the line is busy, please try the other number or message us on WhatsApp.',
    phones: [
      { label: site.phonePrimary, href: site.phonePrimaryHref },
      { label: site.phoneSecondary, href: site.phoneSecondaryHref },
    ],
    tone: 'clay-card text-midnight',
    badge: 'bg-dawn-100 text-midnight',
    labelTone: 'text-midnight/50',
    bodyTone: 'text-midnight/65',
  },
  {
    icon: 'Mail' as const,
    kicker: 'For longer notes',
    title: 'Email',
    text: 'Share records, vaccination history or a longer description of your pet’s concern. We reply when the clinic is open.',
    action: { label: site.email, href: site.emailHref, external: false },
    tone: 'clay-card text-midnight',
    badge: 'bg-pear-200 text-midnight',
    labelTone: 'text-midnight/50',
    bodyTone: 'text-midnight/65',
  },
];

export function ContactPage() {
  return (
    <>
      <Seo page="contact" path="/contact" />
      <JsonLd
        data={webPageSchema({
          type: 'ContactPage',
          path: '/contact',
          name: PAGE_META.contact.title,
          description: PAGE_META.contact.description,
          primaryImage: OG_IMAGE,
        })}
        id="schema-webpage"
      />
      <JsonLd data={faqSchema(contactFaqs)} id="schema-faq" />

      <PageHero
        breadcrumbs={[{ label: 'Contact' }]}
        path="/contact"
        eyebrow="Contact & hours"
        title={
          <>
            Say hello — we&rsquo;re <span className="text-dawn-200">here to help.</span>
          </>
        }
        highlight="Call, WhatsApp or email Liya's Animal & Bird Clinic"
        description="Questions about a visit, a vaccination due date or whether we can help your bird or exotic pet? Reach the clinic in Kothanur, Bengaluru in whichever way feels easiest."
        actions={
          <>
            <ClayButton to="/book-appointment" variant="dawn" size="lg" icon="CalendarCheck" arrow>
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
          </span>
        }
        visual={
          <div className="relative aspect-[5/4] w-full">
            <div className="absolute inset-x-[3%] bottom-[5%] top-[6%] overflow-hidden rounded-[3rem] border border-white/15 bg-gradient-to-br from-dawn-200 via-dawn-100 to-pear shadow-[inset_0_2px_0_rgba(255,255,255,0.85),0_40px_70px_-36px_rgba(0,0,0,0.6)]">
              <div aria-hidden="true" className="absolute inset-0 bg-dot-grid opacity-25" />
              <span aria-hidden="true" className="absolute left-1/2 top-[44%] h-[62%] w-[68%] -translate-x-1/2 -translate-y-1/2 rounded-[48%_52%_45%_55%/50%_46%_54%_50%] bg-white/45" />

              <div className="absolute inset-x-0 bottom-0 flex h-[86%] items-end justify-center gap-0.5 px-3">
                <div className="h-[84%] w-auto shrink-0">
                  <PetVisual character="cockatiel" decorative />
                </div>
                <div className="h-[96%] w-auto shrink-0">
                  <PetVisual character="goldenPuppy" decorative />
                </div>
                <div className="h-[80%] w-auto shrink-0">
                  <PetVisual character="persianKitten" decorative />
                </div>
              </div>

              <div className="clay-card-solid absolute bottom-3 left-3 z-30 flex items-center gap-1.5 rounded-full px-3 py-1.5 sm:bottom-auto sm:left-[6%] sm:top-[22%] sm:gap-2 sm:px-3.5 sm:py-2">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-midnight text-pear sm:h-7 sm:w-7" aria-hidden="true">
                  <Icon name="MessageCircle" size={12} strokeWidth={2.5} />
                </span>
                <span className="font-display text-[0.72rem] font-bold text-midnight sm:text-[0.78rem]">We reply on WhatsApp</span>
              </div>
              <div className="clay-card-solid absolute right-3 top-3 z-30 flex items-center gap-1.5 rounded-full px-3 py-1.5 sm:right-[6%] sm:top-[12%] sm:gap-2 sm:px-3.5 sm:py-2">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-dawn-200 text-midnight sm:h-7 sm:w-7" aria-hidden="true">
                  <Icon name="Heart" size={12} strokeWidth={2.8} fill="currentColor" />
                </span>
                <span className="font-display text-[0.72rem] font-bold text-midnight sm:text-[0.78rem]">Open all days</span>
              </div>
            </div>

            <FloatDecor type="heart" animation="drift" delay={0.2} className="absolute right-[1%] top-[2%] z-30 w-7 text-[#E08E86]" />
            <FloatDecor type="star" animation="twinkle" delay={0.4} className="absolute left-[0%] top-[28%] z-30 w-6 text-dawn-200" />
          </div>
        }
      />

      {/* Contact channels */}
      <section className="section-pad relative overflow-hidden">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-pear via-dawn-50/60 to-pear" />
        <div aria-hidden="true" className="pointer-events-none absolute -left-24 top-24 -z-10 h-80 w-80 rounded-full bg-dawn-100/80 blur-3xl" />

        <div className="container-page">
          <SectionHeading
            align="center"
            eyebrow="Three easy ways to reach us"
            title="Pick whichever suits you best."
            description="For appointments and quick questions, WhatsApp is usually quickest. For records and detailed notes, email works well."
            className="max-w-3xl"
          />

          <div className="mt-10 grid gap-5 md:grid-cols-3 lg:gap-6">
            {channels.map((channel, index) => (
              <Reveal key={channel.title} delay={index * 0.08} className="h-full">
                <article className={`relative flex h-full flex-col overflow-hidden rounded-[2.1rem] border p-5 sm:p-6 ${channel.tone} ${channel.tone.includes('clay-card') ? '' : 'border-white/12'}`}>
                  {channel.tone.includes('bg-midnight') ? (
                    <>
                      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-dot-grid-light opacity-35" />
                      <div aria-hidden="true" className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-dawn-300/20 blur-2xl" />
                    </>
                  ) : null}

                  <div className="relative flex items-center justify-between gap-3">
                    <span className={`flex h-12 w-12 items-center justify-center rounded-[1.05rem] ${channel.badge}`} aria-hidden="true">
                      <Icon name={channel.icon} size={22} strokeWidth={2.4} />
                    </span>
                    <span className={`text-[0.64rem] font-extrabold uppercase tracking-[0.14em] ${channel.labelTone}`}>{channel.kicker}</span>
                  </div>

                  <h2 className="relative mt-4 font-display text-[1.45rem] font-bold leading-tight">{channel.title}</h2>
                  <p className={`relative mt-2 flex-1 text-[0.9rem] font-semibold leading-relaxed ${channel.bodyTone}`}>{channel.text}</p>

                  <div className="relative mt-5">
                    {channel.phones ? (
                      <div className="flex flex-col gap-2">
                        {channel.phones.map((phone) => (
                          <a
                            key={phone.href}
                            href={phone.href}
                            className="group inline-flex items-center justify-between gap-2 rounded-2xl border border-midnight/10 bg-white/65 px-4 py-2.5 font-display text-[0.98rem] font-bold text-midnight transition-all duration-300 hover:-translate-y-0.5 hover:bg-white"
                          >
                            <span className="inline-flex items-center gap-2">
                              <Icon name="Phone" size={16} strokeWidth={2.4} className="text-logo" />
                              {phone.label}
                            </span>
                            <Icon name="ArrowUpRight" size={15} strokeWidth={2.6} className="text-midnight/40 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                          </a>
                        ))}
                      </div>
                    ) : channel.action ? (
                      <a
                        href={channel.action.href}
                        {...(channel.action.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                        className={`group inline-flex w-full items-center justify-between gap-2 rounded-2xl px-4 py-3 font-display text-[0.95rem] font-bold transition-all duration-300 hover:-translate-y-0.5 ${
                          channel.tone.includes('bg-midnight')
                            ? 'bg-dawn-200 text-midnight shadow-[0_4px_0_#8FB8F2]'
                            : 'bg-midnight text-pear shadow-[0_4px_0_#051540]'
                        }`}
                      >
                        <span className="break-all">{channel.action.label}</span>
                        <Icon name="ArrowUpRight" size={16} strokeWidth={2.6} className="shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </a>
                    ) : null}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Hours + map */}
      <section id="hours" className="section-pad relative scroll-mt-24 overflow-hidden pt-0 sm:pt-0 lg:pt-0">
        <div className="container-page">
          <div className="grid gap-6 lg:grid-cols-[0.92fr_1.08fr] lg:gap-8">
            {/* Hours */}
            <Reveal y={28}>
              <div className="clay-card-solid relative flex h-full flex-col overflow-hidden rounded-[2.2rem] p-5 sm:p-7">
                <span aria-hidden="true" className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-dawn-200/70 blur-2xl" />
                <FloatDecor type="paw" animation="drift" delay={0.3} className="absolute right-7 top-7 z-10 w-7 rotate-12 text-midnight/12" />

                <p className="eyebrow mb-2 text-midnight/50">Opening hours</p>
                <h2 className="heading-md text-midnight">Open all seven days.</h2>
                <p className="mt-2 text-[0.92rem] font-semibold leading-relaxed text-midnight/62">
                  We see patients in morning and evening sessions, so you can choose a time that works around school,
                  work and traffic.
                </p>

                <div className="mt-5 overflow-hidden rounded-[1.5rem] border border-midnight/8 bg-white/60">
                  <div className="flex items-center justify-between gap-3 bg-midnight px-4 py-3 text-pear">
                    <span className="font-display text-[0.95rem] font-bold">Monday – Sunday</span>
                    <span className="rounded-full bg-dawn-200 px-2.5 py-1 text-[0.64rem] font-extrabold uppercase tracking-[0.12em] text-midnight">
                      Both sessions
                    </span>
                  </div>
                  <div className="grid grid-cols-2 divide-x divide-midnight/8">
                    <div className="px-4 py-3.5">
                      <p className="text-[0.66rem] font-extrabold uppercase tracking-[0.14em] text-midnight/45">Morning</p>
                      <p className="mt-1 font-display text-[1.02rem] font-bold leading-tight text-midnight">{site.hours.morning}</p>
                    </div>
                    <div className="px-4 py-3.5">
                      <p className="text-[0.66rem] font-extrabold uppercase tracking-[0.14em] text-midnight/45">Evening</p>
                      <p className="mt-1 font-display text-[1.02rem] font-bold leading-tight text-midnight">{site.hours.evening}</p>
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex items-start gap-3 rounded-[1.4rem] border border-dawn-300/70 bg-dawn-50 p-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-dawn-200 text-midnight" aria-hidden="true">
                    <Icon name="Info" size={16} strokeWidth={2.5} />
                  </span>
                  <div className="text-[0.85rem] font-semibold leading-relaxed text-midnight/70">
                    <p className="font-extrabold text-midnight">Please confirm availability before visiting</p>
                    <p className="mt-1">{site.hours.note}</p>
                    <p className="mt-2 text-midnight/75">
                      Liya&rsquo;s Animal &amp; Bird Clinic is a neighbourhood veterinary clinic, not a 24-hour emergency
                      hospital. If your pet has breathing difficulty, collapse, uncontrolled bleeding or another urgent
                      sign, seek emergency veterinary care immediately.
                    </p>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-2.5">
                  <ClayButton href={whatsappUrl()} icon="MessageCircle" arrow>
                    Check a slot on WhatsApp
                  </ClayButton>
                  <ClayButton href={site.phonePrimaryHref} variant="outline" icon="Phone">
                    Call the clinic
                  </ClayButton>
                </div>
              </div>
            </Reveal>

            {/* Visit + map */}
            <Reveal delay={0.1} y={28}>
              <div className="flex h-full flex-col gap-4">
                <div className="clay-card rounded-[2rem] p-5 sm:p-6">
                  <div className="flex items-start gap-4">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[1.05rem] bg-midnight text-pear shadow-[0_5px_0_#051540]" aria-hidden="true">
                      <Icon name="MapPin" size={22} strokeWidth={2.4} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="eyebrow mb-1.5 text-midnight/50">Visit us</p>
                      <address className="not-italic font-display text-[1.1rem] font-bold leading-snug text-midnight">
                        {site.address.lines.map((line) => (
                          <span key={line} className="block">{line}</span>
                        ))}
                      </address>
                      <p className="mt-2 text-[0.82rem] font-bold text-logo">{site.address.landmark}</p>
                      <div className="mt-4 flex flex-wrap gap-2.5">
                        <ClayButton href={site.maps.directions} size="sm" icon="Navigation">
                          Get directions
                        </ClayButton>
                        <Link
                          to="/location/kothanur-bengaluru"
                          className="group inline-flex items-center gap-1.5 rounded-2xl border-2 border-midnight/15 bg-white/60 px-4 py-2 text-[0.82rem] font-extrabold text-midnight transition-colors hover:border-midnight/35 hover:bg-white/85"
                        >
                          Location guide
                          <Icon name="ArrowUpRight" size={14} strokeWidth={2.6} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>

                <MapEmbed className="flex-1" heightClassName="h-[300px] sm:h-[340px] lg:min-h-[300px]" />
              </div>
            </Reveal>
          </div>

          {/* Socials */}
          <Reveal delay={0.12} className="mt-6">
            <div className="clay-card flex flex-col items-start gap-4 rounded-[1.9rem] p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
              <div className="flex items-start gap-3.5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[1rem] bg-dawn-200 text-midnight shadow-[0_4px_0_#8FB8F2]" aria-hidden="true">
                  <Icon name="Heart" size={20} strokeWidth={2.4} />
                </span>
                <div>
                  <p className="font-display text-[1.08rem] font-bold leading-tight text-midnight">Say hello on social media</p>
                  <p className="mt-1 text-[0.88rem] font-semibold leading-relaxed text-midnight/62">
                    Clinic updates, gentle reminders and the occasional very good clay animal.
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href={site.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 rounded-full bg-midnight px-4 py-2.5 text-[0.84rem] font-extrabold text-pear shadow-[0_4px_0_#051540] transition-transform duration-300 hover:-translate-y-0.5"
                >
                  <Icon name="Instagram" size={16} strokeWidth={2.4} />
                  {site.social.instagramHandle}
                  <Icon name="ArrowUpRight" size={14} strokeWidth={2.6} className="text-dawn-200 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
                <a
                  href={site.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 rounded-full border border-midnight/12 bg-white/70 px-4 py-2.5 text-[0.84rem] font-extrabold text-midnight transition-all duration-300 hover:-translate-y-0.5 hover:bg-white"
                >
                  <Icon name="Facebook" size={16} strokeWidth={2.4} />
                  Facebook
                  <Icon name="ArrowUpRight" size={14} strokeWidth={2.6} className="text-midnight/45 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Contact FAQs */}
      <section className="section-pad relative overflow-hidden pt-0 sm:pt-0 lg:pt-0">
        <div className="container-page">
          <div className="mx-auto max-w-3xl">
            <SectionHeading
              align="center"
              eyebrow="Quick answers"
              title="Before you call or message."
              className="max-w-2xl"
            />
            <Reveal delay={0.1} className="mt-8">
              <Accordion
                items={faqItems}
                defaultOpen={['contact-faq-0']}
                ariaLabel="Contact and appointment questions"
                itemClassName="!rounded-[1.8rem]"
                panelClassName="sm:!pl-[4.4rem]"
              />
            </Reveal>
          </div>
        </div>
      </section>

      <AppointmentBooking id="book-appointment" />
    </>
  );
}
