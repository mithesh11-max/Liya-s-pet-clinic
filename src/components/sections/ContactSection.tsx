import { Link } from 'react-router-dom';
import { ClayButton } from '../ui/ClayButton';
import { FloatDecor } from '../ui/Decor';
import { Icon } from '../ui/Icon';
import { MapEmbed } from '../ui/MapEmbed';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';
import { site, whatsappUrl } from '../../data/site';

const contactChannels = [
  {
    icon: 'Phone' as const,
    label: 'Call the clinic',
    lines: [
      { text: site.phonePrimary, href: site.phonePrimaryHref },
      { text: site.phoneSecondary, href: site.phoneSecondaryHref },
    ],
    note: 'Appointments recommended',
  },
  {
    icon: 'MessageCircle' as const,
    label: 'WhatsApp',
    lines: [{ text: site.phonePrimary, href: whatsappUrl() }],
    note: 'Easiest for appointment requests',
    external: true,
  },
  {
    icon: 'Mail' as const,
    label: 'Email',
    lines: [{ text: site.email, href: site.emailHref }],
    note: 'We reply when the clinic is open',
  },
];

export function ContactSection() {
  return (
    <section id="contact" className="section-pad relative overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-pear via-dawn-50/60 to-pear" />
      <div aria-hidden="true" className="pointer-events-none absolute -left-24 bottom-20 -z-10 h-80 w-80 rounded-full bg-dawn-100/80 blur-3xl" />

      <div className="container-page">
        <SectionHeading
          align="center"
          eyebrow="Visit or say hello"
          title="Find us near Decathlon, Hennur Road."
          description="Liya's Animal & Bird Clinic is tucked into DR Bendre Layout, Kothanur — an easy stop for pet parents across Hennur, Gubbi Cross and North Bengaluru."
          className="max-w-3xl"
        />

        <div className="mt-10 grid gap-6 lg:mt-14 lg:grid-cols-[0.92fr_1.08fr] lg:gap-8">
          {/* Details */}
          <Reveal y={28}>
            <div className="clay-card-solid relative flex h-full flex-col overflow-hidden rounded-[2.2rem] p-5 sm:p-7">
              <span aria-hidden="true" className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-dawn-200/70 blur-2xl" />
              <FloatDecor type="heart" animation="drift" delay={0.3} className="absolute right-7 top-7 z-10 w-6 text-[#E08E86]" />

              {/* Address */}
              <div className="relative">
                <div className="flex items-start gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[1.05rem] bg-midnight text-pear shadow-[0_5px_0_#051540]" aria-hidden="true">
                    <Icon name="MapPin" size={22} strokeWidth={2.4} />
                  </span>
                  <div>
                    <p className="eyebrow mb-1.5 text-midnight/50">Clinic address</p>
                    <address className="not-italic font-display text-[1.12rem] font-bold leading-snug text-midnight sm:text-[1.22rem]">
                      {site.address.lines.map((line) => (
                        <span key={line} className="block">
                          {line}
                        </span>
                      ))}
                    </address>
                    <p className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-dawn-100 px-3 py-1 text-[0.76rem] font-extrabold text-midnight/75">
                      <Icon name="Navigation" size={13} strokeWidth={2.6} />
                      {site.address.landmark}
                    </p>
                  </div>
                </div>
              </div>

              {/* Hours */}
              <div id="contact-hours" className="relative mt-6 scroll-mt-28 rounded-[1.6rem] border border-midnight/8 bg-dawn-50/80 p-4 sm:p-5">
                <div className="flex items-center justify-between gap-3">
                  <p className="inline-flex items-center gap-2 font-display text-[1rem] font-bold text-midnight">
                    <Icon name="Clock" size={18} strokeWidth={2.5} className="text-logo" />
                    Clinic hours
                  </p>
                  <span className="rounded-full bg-white/80 px-2.5 py-1 text-[0.68rem] font-extrabold uppercase tracking-[0.12em] text-midnight/65">
                    Mon – Sun
                  </span>
                </div>
                <div className="mt-3 grid grid-cols-2 gap-2.5">
                  <div className="rounded-2xl bg-white/70 px-3 py-2.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.9)]">
                    <p className="text-[0.66rem] font-extrabold uppercase tracking-[0.14em] text-midnight/45">Morning</p>
                    <p className="mt-0.5 font-display text-[0.92rem] font-bold leading-tight text-midnight">{site.hours.morning}</p>
                  </div>
                  <div className="rounded-2xl bg-white/70 px-3 py-2.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.9)]">
                    <p className="text-[0.66rem] font-extrabold uppercase tracking-[0.14em] text-midnight/45">Evening</p>
                    <p className="mt-0.5 font-display text-[0.92rem] font-bold leading-tight text-midnight">{site.hours.evening}</p>
                  </div>
                </div>
                <p className="mt-3 flex items-start gap-2 text-[0.8rem] font-semibold leading-relaxed text-midnight/60">
                  <Icon name="Info" size={15} strokeWidth={2.4} className="mt-0.5 shrink-0 text-logo" />
                  {site.hours.note} The clinic is not a 24-hour emergency hospital.
                </p>
              </div>

              {/* Channels */}
              <div className="relative mt-6 grid gap-2.5 sm:grid-cols-3">
                {contactChannels.map((channel) => (
                  <div key={channel.label} className="rounded-[1.4rem] border border-white/75 bg-white/55 p-3.5">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-dawn-100 text-midnight" aria-hidden="true">
                      <Icon name={channel.icon} size={17} strokeWidth={2.4} />
                    </span>
                    <p className="mt-2.5 text-[0.68rem] font-extrabold uppercase tracking-[0.13em] text-midnight/45">
                      {channel.label}
                    </p>
                    <div className="mt-1 flex flex-col gap-1">
                      {channel.lines.map((line) => (
                        <a
                          key={line.text}
                          href={line.href}
                          {...('external' in channel && channel.external
                            ? { target: '_blank', rel: 'noopener noreferrer' }
                            : {})}
                          className="flex min-h-[28px] max-w-full items-center break-words py-0.5 text-[0.82rem] font-extrabold leading-snug text-midnight transition-colors hover:text-logo"
                        >
                          {line.text}
                        </a>
                      ))}
                    </div>
                    <p className="mt-1 text-[0.7rem] font-semibold leading-snug text-midnight/50">{channel.note}</p>
                  </div>
                ))}
              </div>

              {/* CTAs */}
              <div className="relative mt-6 flex flex-wrap items-center gap-2.5">
                <ClayButton to="/book-appointment" icon="CalendarCheck" arrow>
                  Book an Appointment
                </ClayButton>
                <ClayButton href={site.maps.directions} variant="outline" icon="Navigation">
                  Get directions
                </ClayButton>
              </div>

              <div className="relative mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-midnight/8 pt-4">
                <p className="text-[0.8rem] font-bold text-midnight/55">Follow the clinic</p>
                <div className="flex items-center gap-2">
                  <a
                    href={site.social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-midnight/10 bg-white/70 px-3 py-1.5 text-[0.78rem] font-extrabold text-midnight transition-all duration-300 hover:-translate-y-0.5 hover:bg-dawn-100"
                  >
                    <Icon name="Instagram" size={15} strokeWidth={2.4} />
                    {site.social.instagramHandle}
                  </a>
                  <a
                    href={site.social.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-midnight/10 bg-white/70 px-3 py-1.5 text-[0.78rem] font-extrabold text-midnight transition-all duration-300 hover:-translate-y-0.5 hover:bg-dawn-100"
                  >
                    <Icon name="Facebook" size={15} strokeWidth={2.4} />
                    Facebook
                  </a>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Map + quick links */}
          <Reveal delay={0.12} y={28}>
            <div className="flex h-full flex-col gap-4">
              <MapEmbed className="flex-1" heightClassName="h-[320px] sm:h-[400px] lg:h-[460px]" />

              <div className="grid gap-3 sm:grid-cols-2">
                <Link
                  to="/location/kothanur-bengaluru"
                  className="group clay-card flex items-center gap-3.5 rounded-[1.6rem] p-4 transition-transform duration-300 hover:-translate-y-0.5"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[1rem] bg-dawn-200 text-midnight shadow-[0_4px_0_#8FB8F2] transition-transform duration-300 group-hover:-rotate-6" aria-hidden="true">
                    <Icon name="Map" size={20} strokeWidth={2.4} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-display text-[1rem] font-bold leading-tight text-midnight">Location &amp; directions</span>
                    <span className="mt-0.5 block text-[0.8rem] font-semibold text-midnight/58">Landmarks, nearby areas &amp; parking help</span>
                  </span>
                  <Icon name="ArrowUpRight" size={17} strokeWidth={2.6} className="shrink-0 text-midnight/40 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-midnight" />
                </Link>

                <Link
                  to="/reviews"
                  className="group clay-card flex items-center gap-3.5 rounded-[1.6rem] p-4 transition-transform duration-300 hover:-translate-y-0.5"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[1rem] bg-pear-200 text-midnight shadow-[0_4px_0_#C9C19A] transition-transform duration-300 group-hover:-rotate-6" aria-hidden="true">
                    <Icon name="Star" size={20} strokeWidth={2.4} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-display text-[1rem] font-bold leading-tight text-midnight">Reviews from pet parents</span>
                    <span className="mt-0.5 block text-[0.8rem] font-semibold text-midnight/58">{site.rating.value} stars · {site.rating.count} reviews</span>
                  </span>
                  <Icon name="ArrowUpRight" size={17} strokeWidth={2.6} className="shrink-0 text-midnight/40 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-midnight" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
