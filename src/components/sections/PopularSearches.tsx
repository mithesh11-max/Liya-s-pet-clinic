import { Link } from 'react-router-dom';
import { Accordion } from '../ui/Accordion';
import { FloatDecor } from '../ui/Decor';
import { Icon } from '../ui/Icon';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';
import { popularSearchGroups } from '../../data/content';

const items = popularSearchGroups.map((group) => ({
  id: group.id,
  number: group.number,
  title: group.title,
  meta: `${group.links.length} links`,
  content: (
    <ul className="flex flex-wrap gap-2" role="list">
      {group.links.map((link) => (
        <li key={link.label}>
          <Link
            to={link.href}
            className="group inline-flex items-center gap-1.5 rounded-full border border-white/70 bg-white/65 px-3.5 py-2 text-[0.82rem] font-bold text-midnight/78 shadow-[inset_0_1px_0_rgba(255,255,255,0.85)] backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-dawn-300 hover:bg-white hover:text-midnight hover:shadow-clay-sm"
          >
            {link.label}
            <Icon
              name="ArrowUpRight"
              size={14}
              strokeWidth={2.6}
              className="text-midnight/35 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-logo"
            />
          </Link>
        </li>
      ))}
    </ul>
  ),
}));

export function PopularSearches() {
  return (
    <section id="popular-searches" className="section-pad relative overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-pear via-dawn-50/70 to-pear" />
      <div aria-hidden="true" className="pointer-events-none absolute -left-24 top-1/4 -z-10 h-96 w-96 rounded-full bg-pear-200/70 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-24 bottom-10 -z-10 h-96 w-96 rounded-full bg-dawn-200/60 blur-3xl" />

      <FloatDecor type="flower" animation="spin" duration={34} className="left-[5%] top-[12%] hidden w-8 text-logo/40 lg:block" />
      <FloatDecor type="feather" animation="drift" delay={0.5} className="right-[6%] top-[16%] hidden w-8 rotate-12 text-midnight/20 lg:block" />

      <div className="container-page">
        <SectionHeading
          align="center"
          eyebrow="Popular searches"
          title="Looking for something specific?"
          description="Helpful shortcuts pet parents around Kothanur often ask us about — from a bird vet near Hennur Road to dog vaccination or an in-house pharmacy."
          className="max-w-3xl"
        />

        <Reveal delay={0.1} className="mt-10 lg:mt-12">
          <Accordion
            items={items}
            allowMultiple
            defaultOpen={['veterinary-services', 'bird-exotic']}
            ariaLabel="Popular searches at Liya's Animal & Bird Clinic"
            itemClassName="!rounded-[1.85rem]"
            panelClassName="pt-1"
          />
        </Reveal>

        <Reveal delay={0.14} className="mt-6">
          <p className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-center text-xs font-bold text-midnight/50">
            <Icon name="MapPin" size={14} strokeWidth={2.5} className="text-logo" />
            Serving Kothanur, Hennur, Kalyan Nagar, HBR Layout, Horamavu, Thanisandra &amp; nearby North Bengaluru.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
