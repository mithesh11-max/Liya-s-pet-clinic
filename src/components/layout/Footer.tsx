import { Link } from 'react-router-dom';
import { Logo } from '../ui/Logo';
import { Icon } from '../ui/Icon';
import { ClayButton } from '../ui/ClayButton';
import { FloatDecor } from '../ui/Decor';
import { ROUTE_PATHS } from '../../data/routes';
import { site } from '../../data/site';
import { services } from '../../data/services';

const quickLinks = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about-us' },
  { label: 'All Services', to: '/services' },
  { label: 'Location & Directions', to: '/location/kothanur-bengaluru' },
  { label: 'Reviews', to: '/reviews' },
  { label: 'Contact & Hours', to: '/contact' },
];

const footerServices = services.slice(0, 6).map((service) => ({
  label: service.title,
  to: service.href,
}));

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative bg-midnight text-pear">
      {/* Organic wave transition from the page background */}
      <div aria-hidden="true" className="-mt-px text-pear">
        <svg viewBox="0 0 1440 96" preserveAspectRatio="none" className="block h-[52px] w-full sm:h-[76px] lg:h-[92px]">
          <path
            d="M0 38 C190 88 386 12 640 34 C884 55 1092 12 1260 30 C1348 39 1408 48 1440 44 L1440 96 L0 96 Z"
            fill="currentColor"
          />
        </svg>
      </div>

      <div className="relative overflow-hidden">
        {/* ambient clay glows */}
        <span aria-hidden="true" className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-dawn/10 blur-3xl" />
        <span aria-hidden="true" className="pointer-events-none absolute -right-20 bottom-0 h-80 w-80 rounded-full bg-logo/20 blur-3xl" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-dot-grid-light opacity-30" />

        <FloatDecor type="heart" animation="drift" delay={0.4} className="left-[4%] top-16 w-6 text-dawn-200/25 sm:w-8" />
        <FloatDecor type="paw" animation="drift" delay={1.2} className="right-[38%] top-12 hidden w-7 text-pear/15 md:block" />
        <FloatDecor type="star" animation="twinkle" className="left-[48%] top-24 hidden w-5 text-pear/25 lg:block" />

        <div className="container-page relative pb-8 pt-12 sm:pt-16 lg:pt-20">
          <div className="grid gap-10 lg:grid-cols-[1.25fr_0.65fr_1fr_1.15fr] lg:gap-8">
            {/* Brand */}
            <div>
              <Link to="/" className="inline-flex rounded-2xl">
                <Logo light markClassName="h-12 w-12" />
              </Link>
              <p className="mt-5 font-display text-2xl font-bold leading-tight text-pear">
                Every little life matters. <span className="text-dawn-200">♡</span>
              </p>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-pear/70">
                A little clinic with a big heart for dogs, cats, birds, rabbits, tortoises and exotic
                companions in Kothanur, Bengaluru.
              </p>

              <div className="mt-5 flex items-center gap-2.5">
                <a
                  href={site.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Liya's Animal & Bird Clinic on Instagram"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-pear/15 bg-white/[0.06] text-pear transition-all duration-300 hover:-translate-y-0.5 hover:border-dawn-200/50 hover:bg-dawn-200 hover:text-midnight"
                >
                  <Icon name="Instagram" size={18} strokeWidth={2.2} />
                </a>
                <a
                  href={site.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Liya's Animal & Bird Clinic on Facebook"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-pear/15 bg-white/[0.06] text-pear transition-all duration-300 hover:-translate-y-0.5 hover:border-dawn-200/50 hover:bg-dawn-200 hover:text-midnight"
                >
                  <Icon name="Facebook" size={18} strokeWidth={2.2} />
                </a>
                <a
                  href={site.maps.place}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Liya's Animal & Bird Clinic on Google Maps"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-pear/15 bg-white/[0.06] text-pear transition-all duration-300 hover:-translate-y-0.5 hover:border-dawn-200/50 hover:bg-dawn-200 hover:text-midnight"
                >
                  <Icon name="MapPin" size={18} strokeWidth={2.2} />
                </a>
              </div>
            </div>

            {/* Quick links */}
            <nav aria-label="Footer quick links">
              <h2 className="font-display text-base font-bold uppercase tracking-[0.16em] text-dawn-200">Explore</h2>
              <ul className="mt-4 space-y-2.5">
                {quickLinks.map((link) => (
                  <li key={link.to + link.label}>
                    <Link
                      to={link.to}
                      className="group inline-flex items-center gap-1.5 text-sm font-semibold text-pear/75 transition-colors hover:text-pear"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-dawn-200/40 transition-transform duration-300 group-hover:scale-150 group-hover:bg-dawn-200" />
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Services */}
            <nav aria-label="Footer services">
              <h2 className="font-display text-base font-bold uppercase tracking-[0.16em] text-dawn-200">Care &amp; services</h2>
              <ul className="mt-4 space-y-2.5">
                {footerServices.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="group inline-flex items-start gap-1.5 text-sm font-semibold leading-snug text-pear/75 transition-colors hover:text-pear"
                    >
                      <span className="mt-[0.42rem] h-1.5 w-1.5 shrink-0 rounded-full bg-dawn-200/40 transition-transform duration-300 group-hover:scale-150 group-hover:bg-dawn-200" />
                      {link.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    to="/services/pet-grooming"
                    className="group inline-flex items-start gap-1.5 text-sm font-semibold leading-snug text-pear/75 transition-colors hover:text-pear"
                  >
                    <span className="mt-[0.42rem] h-1.5 w-1.5 shrink-0 rounded-full bg-dawn-200/40 transition-transform duration-300 group-hover:scale-150 group-hover:bg-dawn-200" />
                    Boarding
                  </Link>
                </li>
              </ul>
            </nav>

            {/* Contact */}
            <div>
              <h2 className="font-display text-base font-bold uppercase tracking-[0.16em] text-dawn-200">Visit or say hello</h2>
              <ul className="mt-4 space-y-3.5 text-sm">
                <li className="flex gap-2.5">
                  <Icon name="MapPin" size={17} strokeWidth={2.3} className="mt-0.5 shrink-0 text-dawn-200" />
                  <address className="not-italic leading-relaxed text-pear/78">
                    {site.address.lines.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                    <span className="mt-1 block text-pear/55">{site.address.landmark}</span>
                  </address>
                </li>
                <li className="flex gap-2.5">
                  <Icon name="Phone" size={17} strokeWidth={2.3} className="mt-0.5 shrink-0 text-dawn-200" />
                  <span className="flex flex-col gap-1 font-semibold text-pear/85">
                    <a href={site.phonePrimaryHref} className="transition-colors hover:text-dawn-200">
                      {site.phonePrimary}
                    </a>
                    <a href={site.phoneSecondaryHref} className="transition-colors hover:text-dawn-200">
                      {site.phoneSecondary}
                    </a>
                  </span>
                </li>
                <li className="flex gap-2.5">
                  <Icon name="Mail" size={17} strokeWidth={2.3} className="mt-0.5 shrink-0 text-dawn-200" />
                  <a href={site.emailHref} className="break-all font-semibold text-pear/85 transition-colors hover:text-dawn-200">
                    {site.email}
                  </a>
                </li>
                <li className="flex gap-2.5">
                  <Icon name="Clock" size={17} strokeWidth={2.3} className="mt-0.5 shrink-0 text-dawn-200" />
                  <span className="leading-relaxed text-pear/78">
                    <span className="block font-bold text-pear/90">Mon – Sun</span>
                    {site.hours.morning}
                    <br />
                    {site.hours.evening}
                  </span>
                </li>
              </ul>

              <ClayButton
                to="/book-appointment"
                variant="dawn"
                size="sm"
                icon="CalendarCheck"
                className="mt-5"
              >
                Book an Appointment
              </ClayButton>
              <p className="mt-3 text-xs leading-relaxed text-pear/50">
                Please call or WhatsApp to confirm availability, especially on Wednesdays. The clinic is
                not a 24-hour emergency hospital.
              </p>
            </div>
          </div>

          {/* Local areas */}
          <div className="mt-10 flex flex-wrap items-center gap-x-2 gap-y-2 border-t border-pear/10 pt-6 text-xs text-pear/60">
            <span className="mr-1 inline-flex items-center gap-1.5 font-extrabold uppercase tracking-[0.14em] text-dawn-200/85">
              <Icon name="Navigation" size={13} strokeWidth={2.6} />
              Serving
            </span>
            {site.nearbyAreas.map((area) => (
              <span
                key={area}
                className="rounded-full border border-pear/10 bg-white/[0.05] px-2.5 py-1 font-bold text-pear/70"
              >
                {area}
              </span>
            ))}
          </div>

          <div className="mt-7 flex flex-col gap-3 border-t border-pear/10 pt-6 text-xs font-semibold text-pear/55 lg:flex-row lg:items-center lg:justify-between">
            <p>
              © {year} {site.name}. All rights reserved.
            </p>
            <p className="text-pear/65 lg:text-center">
              Want a website like this ?{' '}
              <a
                href="https://bettercallmithesh.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-dawn-200 underline decoration-dawn-200/40 underline-offset-4 transition-colors hover:text-pear hover:decoration-pear"
              >
                Better call Mithesh
              </a>
            </p>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
              <a href="/sitemap.xml" className="transition-colors hover:text-dawn-200">
                Sitemap
              </a>
              <span aria-hidden="true" className="hidden h-1 w-1 rounded-full bg-pear/30 sm:block" />
              <span>
                {ROUTE_PATHS.length} care-filled pages · Kothanur, Bengaluru 560077
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
