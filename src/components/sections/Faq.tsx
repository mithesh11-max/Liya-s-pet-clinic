import { Link } from 'react-router-dom';
import { Accordion } from '../ui/Accordion';
import { ClayButton } from '../ui/ClayButton';
import { Icon } from '../ui/Icon';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';
import { homeFaqs } from '../../data/content';
import { site, whatsappUrl } from '../../data/site';

const items = homeFaqs.map((faq, index) => ({
  id: `faq-${index}`,
  number: String(index + 1).padStart(2, '0'),
  title: faq.question,
  content: (
    <div className="text-[0.93rem] font-semibold leading-relaxed text-midnight/72">
      <p>{faq.answer}</p>
      {faq.link ? (
        faq.link.href === 'whatsapp' ? (
          <a
            href={whatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-3 inline-flex items-center gap-1.5 rounded-full bg-midnight px-3.5 py-1.5 font-display text-[0.82rem] font-bold text-pear transition-transform duration-300 hover:-translate-y-0.5"
          >
            {faq.link.label}
            <Icon name="ArrowUpRight" size={14} strokeWidth={2.6} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        ) : (
          <Link
            to={faq.link.href}
            className="group mt-3 inline-flex items-center gap-1.5 rounded-full bg-dawn-100 px-3.5 py-1.5 font-display text-[0.82rem] font-bold text-midnight transition-colors duration-300 hover:bg-dawn-200"
          >
            {faq.link.label}
            <Icon name="ArrowRight" size={14} strokeWidth={2.6} className="transition-transform duration-300 group-hover:translate-x-0.5" />
          </Link>
        )
      ) : null}
    </div>
  ),
}));

export function Faq() {
  return (
    <section id="faq" className="section-pad relative overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-pear via-dawn-50/50 to-pear" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-24 top-24 -z-10 h-80 w-80 rounded-full bg-dawn-200/50 blur-3xl" />

      <div className="container-page">
        <div className="grid gap-10 lg:grid-cols-[0.78fr_1.22fr] lg:gap-12">
          {/* Sticky intro + help card */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              align="left"
              eyebrow="Good to know"
              title={
                <>
                  Questions pet parents ask us most.
                </>
              }
              description="Everything from finding us at Gubbi Cross to booking ahead for a bird checkup — quick, honest answers before you visit."
              titleClassName="!text-[clamp(2rem,4.2vw,3.15rem)]"
            />

            <Reveal delay={0.16} className="mt-8">
              <div className="clay-card-solid relative overflow-hidden rounded-[1.9rem] p-5 sm:p-6">
                <span aria-hidden="true" className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-dawn-200/70 blur-xl" />
                <div className="relative">
                  <span className="flex h-11 w-11 items-center justify-center rounded-[1rem] bg-midnight text-pear shadow-[0_4px_0_#051540]" aria-hidden="true">
                    <Icon name="MessageCircle" size={20} strokeWidth={2.4} />
                  </span>
                  <h3 className="mt-4 font-display text-[1.25rem] font-bold leading-tight text-midnight">
                    Still have a question about your pet?
                  </h3>
                  <p className="mt-2 text-[0.9rem] font-semibold leading-relaxed text-midnight/65">
                    Message the clinic with your pet&rsquo;s species, age and what you&rsquo;ve noticed. We&rsquo;re
                    happy to guide you on the next step.
                  </p>
                  <div className="mt-5 flex flex-col gap-2.5">
                    <ClayButton href={whatsappUrl()} icon="MessageCircle" fullWidth>
                      Ask on WhatsApp
                    </ClayButton>
                    <ClayButton href={site.phonePrimaryHref} variant="outline" icon="Phone" fullWidth>
                      Call {site.phonePrimary}
                    </ClayButton>
                  </div>
                  <p className="mt-4 flex items-start gap-2 text-xs font-semibold leading-relaxed text-midnight/50">
                    <Icon name="Clock" size={14} strokeWidth={2.4} className="mt-0.5 shrink-0" />
                    Open all days: 9:30 AM – 2:00 PM &amp; 4:30 PM – 8:00 PM. Please confirm availability, especially on
                    Wednesdays.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          {/* FAQ accordion */}
          <Reveal delay={0.08}>
            <Accordion
              items={items}
              defaultOpen={['faq-0']}
              ariaLabel="Frequently asked questions about Liya's Animal & Bird Clinic"
              itemClassName="!rounded-[1.8rem]"
              buttonClassName="sm:!px-6 sm:!py-5"
              panelClassName="sm:!pl-[4.4rem]"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
