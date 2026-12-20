import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Seo } from '../components/ui/Seo';
import { JsonLd } from '../components/ui/JsonLd';
import { PageHero } from '../components/ui/PageHero';
import { PageCta } from '../components/ui/PageCta';
import { ClayButton } from '../components/ui/ClayButton';
import { PetVisual } from '../components/ui/PetPhoto';
import { FloatDecor } from '../components/ui/Decor';
import { Icon } from '../components/ui/Icon';
import { Reveal } from '../components/ui/Reveal';
import { SectionHeading } from '../components/ui/SectionHeading';
import { aboutFeatures, patientCategories } from '../data/content';
import { OG_IMAGE, PAGE_META } from '../data/routes';
import { doctorSchema, webPageSchema } from '../data/schema';
import { site, whatsappUrl } from '../data/site';
import { bouncySpring, softSpring, viewportOnce } from '../lib/motion';
import { cn, cssVars } from '../lib/utils';

const valueTones = [
  'bg-midnight text-pear shadow-[0_5px_0_#051540]',
  'bg-dawn-300 text-midnight shadow-[0_5px_0_#8FB8F2]',
  'bg-pear-300 text-midnight shadow-[0_5px_0_#C9C19A]',
];

const focusAreas = [
  {
    icon: 'Stethoscope' as const,
    title: 'Companion-animal medicine',
    text: 'Everyday consultations, health checkups and gentle care for dogs, puppies, cats and kittens.',
  },
  {
    icon: 'Feather' as const,
    title: 'Avian & exotic focus',
    text: 'Species-aware support for parrots, cockatiels, conures, macaws, rabbits, tortoises and reptiles.',
  },
  {
    icon: 'Syringe' as const,
    title: 'Preventive care',
    text: 'Personalised vaccination schedules, deworming and practical advice to keep pets protected.',
  },
  {
    icon: 'ScanLine' as const,
    title: 'Diagnostics & surgery',
    text: 'X-rays, lab work and surgical care with careful monitoring when a closer look is needed.',
  },
];

const careTeam = [
  { character: 'goldenPuppy' as const, label: 'Waggy puppies' },
  { character: 'persianKitten' as const, label: 'Curious kittens' },
  { character: 'cockatiel' as const, label: 'Chatty cockatiels' },
  { character: 'rabbit' as const, label: 'Hopping rabbits' },
];

export function AboutPage() {
  return (
    <>
      <Seo page="about" path="/about-us" />
      <JsonLd
        data={webPageSchema({
          type: 'AboutPage',
          path: '/about-us',
          name: PAGE_META.about.title,
          description: PAGE_META.about.description,
          primaryImage: OG_IMAGE,
        })}
        id="schema-webpage"
      />
      <JsonLd data={doctorSchema()} id="schema-doctor" />

      <PageHero
        breadcrumbs={[{ label: 'About Us' }]}
        path="/about-us"
        eyebrow="About our clinic"
        title={
          <>
            A little clinic with a <span className="text-dawn-200">very big heart.</span>
          </>
        }
        highlight="Compassionate veterinary care in Kothanur, Bengaluru"
        description="Liya's Animal & Bird Clinic brings gentle, practical care to dogs, cats, birds and exotic companions — led by Dr. Abhishek Gupta, with a soft spot for every little life."
        actions={
          <>
            <ClayButton to="/book-appointment" variant="dawn" size="lg" icon="CalendarCheck" arrow>
              Book an Appointment
            </ClayButton>
            <ClayButton to="/services" variant="outline-light" size="lg" arrow>
              Explore our services
            </ClayButton>
          </>
        }
        meta={
          <span className="inline-flex flex-wrap items-center gap-x-2 gap-y-1">
            <Icon name="MapPin" size={14} strokeWidth={2.5} className="text-dawn-200" />
            Near Decathlon, Hennur Road · Open all days
          </span>
        }
        visual={
          <div className="relative aspect-[5/4.4] w-full">
            <div className="absolute inset-x-[4%] bottom-[4%] top-[6%] overflow-hidden rounded-[3rem] border border-white/15 bg-dawn shadow-[inset_0_2px_0_rgba(255,255,255,0.85),0_40px_70px_-36px_rgba(0,0,0,0.6)]">
              <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-[10%] select-none text-center font-editorial text-[4.5rem] font-bold leading-none tracking-[-0.04em] text-midnight/10">
                clinic.
              </span>
              <div className="absolute inset-x-0 bottom-0 flex h-[86%] items-end justify-center gap-0.5 px-3">
                <div className="h-[80%] w-auto shrink-0">
                  <PetVisual character="persianKitten" decorative />
                </div>
                <div className="h-[96%] w-auto shrink-0">
                  <PetVisual character="goldenPuppy" decorative />
                </div>
                <div className="h-[86%] w-auto shrink-0">
                  <PetVisual character="cockatiel" decorative />
                </div>
              </div>

              <div className="clay-card-solid absolute bottom-[8%] right-[4%] z-30 rounded-[1.3rem] px-3.5 py-2.5">
                <p className="font-display text-[0.9rem] font-extrabold leading-tight text-midnight">Dr. Abhishek Gupta</p>
                <p className="mt-0.5 text-[0.62rem] font-extrabold uppercase tracking-[0.14em] text-midnight/50">Lead Veterinarian</p>
              </div>
            </div>
          </div>
        }
      />

      {/* Mission + values */}
      <section className="section-pad relative overflow-hidden">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-pear via-dawn-50/60 to-pear" />
        <div aria-hidden="true" className="pointer-events-none absolute -left-24 top-20 -z-10 h-80 w-80 rounded-full bg-dawn-100/80 blur-3xl" />

        <div className="container-page">
          <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-14">
            <div>
              <SectionHeading
                align="left"
                eyebrow="Our story"
                title="Built around listening first."
                description="Liya's Animal & Bird Clinic opened its doors in Kothanur with a simple belief: every companion — feathered, furry, hoppy or scaly — deserves careful hands and a calm explanation."
                titleClassName="!text-[clamp(2rem,4.2vw,3.15rem)]"
              />

              <Reveal delay={0.12}>
                <p className="body-lg mt-5 text-pretty text-midnight/70">
                  Many pet parents come to us because their bird, rabbit or tortoise needs someone who understands
                  them. Others simply want a kind, neighbourhood vet for their puppy&rsquo;s first checkup or their
                  cat&rsquo;s annual vaccines. We look after both — under one roof, with the same gentle approach.
                </p>
              </Reveal>

              <Reveal delay={0.18}>
                <figure className="clay-card relative mt-7 rounded-[1.9rem] p-5 sm:p-6">
                  <FloatDecor type="heart" animation="drift" delay={0.3} className="absolute right-5 top-5 w-6 text-[#E08E86]" />
                  <Icon name="Quote" size={28} strokeWidth={0} fill="currentColor" className="text-midnight/15" aria-hidden="true" />
                  <blockquote className="mt-1 font-display text-[1.22rem] font-bold leading-snug text-midnight sm:text-[1.4rem]">
                    &ldquo;{site.mission}&rdquo;
                  </blockquote>
                  <figcaption className="mt-3 text-[0.78rem] font-extrabold uppercase tracking-[0.15em] text-midnight/45">
                    Our mission · Liya&rsquo;s Animal &amp; Bird Clinic
                  </figcaption>
                </figure>
              </Reveal>
            </div>

            <div className="flex flex-col justify-center gap-4">
              {aboutFeatures.map((feature, index) => (
                <Reveal key={feature.title} delay={0.1 + index * 0.09} y={22}>
                  <article className="clay-card group flex items-start gap-4 rounded-[1.85rem] p-5 transition-transform duration-300 hover:-translate-y-1 sm:p-6">
                    <span
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-[1.05rem] transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:-rotate-6 group-hover:scale-105 ${valueTones[index % valueTones.length]}`}
                      aria-hidden="true"
                    >
                      <Icon name={feature.icon} size={22} strokeWidth={2.4} />
                    </span>
                    <div>
                      <h3 className="font-display text-[1.25rem] font-bold leading-tight text-midnight">{feature.title}</h3>
                      <p className="mt-1.5 text-[0.92rem] font-semibold leading-relaxed text-midnight/65">{feature.text}</p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Doctor section */}
      <section id="dr-abhishek-gupta" className="section-pad relative scroll-mt-24 overflow-hidden">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-pear via-dawn-50/70 to-pear" />
        <div aria-hidden="true" className="pointer-events-none absolute -right-24 top-16 -z-10 h-96 w-96 rounded-full bg-dawn-200/50 blur-3xl" />

        <div className="container-page">
          <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
            {/* Portrait */}
            <Reveal y={32} className="order-1">
              <div className="group relative mx-auto w-full max-w-[27rem]">
                <div className="relative aspect-[4/4.5] w-full">
                  <div aria-hidden="true" className="absolute inset-x-[4%] bottom-[2%] top-[2%] rotate-[-3deg] rounded-[3rem] border border-white/70 bg-pear-200/70" />
                  <div className="absolute inset-x-[4%] bottom-[2%] top-[2%] overflow-hidden rounded-[3rem] border border-midnight/8 bg-dawn shadow-clay-lg">
                    <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-[10%] select-none text-center font-editorial text-[4.5rem] font-bold leading-none tracking-[-0.04em] text-midnight/10">
                      trust.
                    </span>
                    <div className="absolute inset-x-0 bottom-0 flex h-[86%] items-end justify-center gap-1 px-4">
                      <div className="h-[94%] w-auto shrink-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]">
                        <PetVisual character="goldenPuppy" decorative />
                      </div>
                      <div className="h-[78%] w-auto shrink-0 -ml-4 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1">
                        <PetVisual character="cockatiel" decorative />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Bio */}
            <div className="order-2">
              <SectionHeading
                align="left"
                eyebrow="Meet your veterinarian"
                title="Dr. Abhishek Gupta"
                description="Lead Veterinarian, Liya's Animal & Bird Clinic"
                titleClassName="!text-[clamp(2.2rem,4.6vw,3.5rem)]"
                descriptionClassName="!mt-2 !text-[1.05rem] !font-bold !text-logo"
              />

              <Reveal delay={0.12}>
                <p className="body-lg mt-5 text-pretty text-midnight/70">{site.doctor.bio}</p>
              </Reveal>
              <Reveal delay={0.18}>
                <p className="body-lg mt-4 text-pretty text-midnight/70">
                  Pet parents often mention his calm, polite manner and clear explanations. Whether it&rsquo;s a
                  parrot who has stopped eating, a tortoise with a cracked shell or a puppy due for vaccines, the
                  approach is the same: examine gently, explain honestly and plan care together.
                </p>
              </Reveal>

              <ul className="mt-7 grid gap-3 sm:grid-cols-2" role="list">
                {focusAreas.map((area, index) => (
                  <Reveal
                    as="li"
                    key={area.title}
                    delay={0.16 + index * 0.07}
                    y={18}
                    className="clay-card h-full rounded-[1.5rem] p-4"
                  >
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-dawn-100 text-midnight" aria-hidden="true">
                      <Icon name={area.icon} size={18} strokeWidth={2.4} />
                    </span>
                    <p className="mt-2.5 font-display text-[1rem] font-bold leading-tight text-midnight">{area.title}</p>
                    <p className="mt-1 text-[0.83rem] font-semibold leading-relaxed text-midnight/62">{area.text}</p>
                  </Reveal>
                ))}
              </ul>

              <Reveal delay={0.28} className="mt-7">
                <div className="flex flex-wrap items-center gap-3">
                  <ClayButton
                    to="/book-appointment?service=general-consultation"
                    icon="CalendarCheck"
                    arrow
                  >
                    Book a consultation
                  </ClayButton>
                  <Link
                    to="/reviews"
                    className="group inline-flex items-center gap-1.5 font-display text-[0.95rem] font-bold text-midnight/75 transition-colors hover:text-midnight"
                  >
                    <span className="link-underline">Read pet parent stories</span>
                    <Icon name="ArrowUpRight" size={16} strokeWidth={2.6} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Who we care for */}
      <section className="section-pad relative overflow-hidden">
        <div className="container-page">
          <SectionHeading
            align="center"
            eyebrow="Who we care for"
            title="Every kind of little companion."
            description="From first-time puppy parents to devoted bird keepers, our doors are open to all sorts of families."
            className="max-w-3xl"
          />

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:mt-12 lg:grid-cols-3">
            {patientCategories.map((category, index) => (
              <Reveal key={category.id} delay={(index % 3) * 0.07} className="h-full">
                <Link
                  to={category.href}
                  className="group clay-card relative flex h-full items-center gap-4 overflow-hidden rounded-[1.85rem] p-4 transition-transform duration-300 hover:-translate-y-1 sm:p-5"
                >
                  <div className="relative flex h-24 w-24 shrink-0 items-end justify-center overflow-hidden rounded-[1.5rem] border border-white/70 bg-gradient-to-br from-dawn-100 to-pear-100">
                    <span aria-hidden="true" className="absolute left-1/2 top-1/2 h-[74%] w-[70%] -translate-x-1/2 -translate-y-1/2 rounded-[48%_52%_45%_55%/50%_46%_54%_50%] bg-white/55" />
                    <div className="relative z-10 flex h-[90%] w-full items-end justify-center px-1.5 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1 group-hover:scale-105">
                      <PetVisual character={category.character} decorative />
                    </div>
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-display text-[1.15rem] font-bold leading-tight text-midnight">{category.title}</h3>
                    <p className="mt-1 line-clamp-2 text-[0.84rem] font-semibold leading-snug text-midnight/60">{category.blurb}</p>
                    <span className="mt-2.5 inline-flex items-center gap-1 font-display text-[0.82rem] font-bold text-logo">
                      {category.cta}
                      <Icon name="ArrowRight" size={14} strokeWidth={2.6} className="transition-transform duration-300 group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.1} className="mt-10">
            <div className="clay-card flex flex-col items-center gap-4 rounded-[2rem] p-6 text-center sm:flex-row sm:justify-between sm:text-left">
              <div className="flex items-center gap-3">
                <div className="hidden -space-x-3 sm:flex" aria-hidden="true">
                  {careTeam.map((member, index) => (
                    <span
                      key={member.character}
                      className="flex h-16 w-16 items-end justify-center overflow-hidden rounded-full border-2 border-white bg-gradient-to-b from-dawn-100 to-dawn-200 shadow-clay-sm"
                      style={{ zIndex: careTeam.length - index }}
                    >
                      <span className="flex h-[90%] w-full items-end justify-center">
                        <PetVisual character={member.character} decorative />
                      </span>
                    </span>
                  ))}
                </div>
                <div>
                  <p className="font-display text-[1.2rem] font-bold leading-tight text-midnight">Not sure if we can help your pet?</p>
                  <p className="mt-1 text-[0.88rem] font-semibold text-midnight/62">Tell us the species and concern — we&rsquo;ll guide you honestly.</p>
                </div>
              </div>
              <ClayButton href={whatsappUrl("Hello Liya's Animal & Bird Clinic! I'd like to ask whether you can help my pet.")} icon="MessageCircle" className="shrink-0">
                Ask the clinic
              </ClayButton>
            </div>
          </Reveal>
        </div>
      </section>

      <PageCta
        eyebrow="Visit the clinic"
        title={
          <>
            Come say hello to your <span className="text-dawn-200">neighbourhood vet.</span>
          </>
        }
        text="We're in DR Bendre Layout, Kothanur — near Decathlon on Hennur Road. Message us on WhatsApp with a few details about your pet and we'll help you plan the visit."
        message="Hello Liya's Animal & Bird Clinic! I'd like to book an appointment. My name is ___, my pet is a ___ (species), age ___. What I've noticed: ___. Preferred day/time: ___."
      />
    </>
  );
}
