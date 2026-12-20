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
            <p className="flex flex-wrap items-center gap-x-3.5 gap-y-2.5 py-1 text-pear/70 lg:justify-center">
              <span>Want a website like this ?</span>
              <span className="mithesh-lightning-frame shrink-0">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 240 64"
                  preserveAspectRatio="none"
                  className="mithesh-lightning-svg z-20"
                >
                  <path
                    pathLength={100}
                    d="M 14,32 L 7,23 L 16,15 L 11,8 L 28,12 L 42,3 L 58,13 L 76,5 L 92,13 L 112,4 L 128,12 L 148,5 L 164,13 L 184,4 L 202,12 L 222,7 L 233,15 L 225,26 L 234,36 L 224,47 L 230,55 L 210,51 L 192,59 L 174,51 L 154,59 L 136,51 L 116,59 L 98,51 L 78,59 L 60,51 L 40,59 L 22,51 L 9,53 L 15,41 Z"
                    fill="none"
                    stroke="#FF0000"
                    strokeWidth={3.2}
                    strokeLinecap="round"
                    strokeLinejoin="miter"
                    strokeDasharray="24 14 14 48"
                    vectorEffect="non-scaling-stroke"
                    className="mithesh-arc-a"
                  />
                  <path
                    pathLength={100}
                    d="M 12,26 L 19,17 L 10,10 L 30,9 L 48,14 L 66,4 L 84,13 L 102,5 L 120,13 L 138,4 L 156,12 L 174,5 L 194,13 L 212,6 L 228,13 L 231,24 L 224,35 L 233,44 L 221,54 L 200,51 L 182,59 L 162,51 L 144,58 L 124,51 L 104,59 L 86,51 L 66,58 L 48,50 L 30,58 L 16,51 L 8,42 Z"
                    fill="none"
                    stroke="#FF0000"
                    strokeWidth={2.8}
                    strokeLinecap="round"
                    strokeLinejoin="miter"
                    strokeDasharray="18 20 16 46"
                    vectorEffect="non-scaling-stroke"
                    className="mithesh-arc-b"
                  />
                </svg>
                <span className="mithesh-lightning-track">
                  <span aria-hidden="true" className="mithesh-lightning-spinner" />
                  <a
                    href="https://bettercallmithesh.vercel.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="relative z-10 inline-flex items-center justify-center rounded-[0.45rem] bg-[#DFFF00] px-3.5 py-1.5 text-[0.76rem] font-extrabold leading-none tracking-[0.01em] text-[#000000] transition-transform duration-200 hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF0000] focus-visible:ring-offset-2 focus-visible:ring-offset-[#000000]"
                  >
                    Better call Mithesh
                  </a>
                </span>
              </span>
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
