import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { LogoMark } from '../ui/Logo';
import { Icon } from '../ui/Icon';
import { ClayButton } from '../ui/ClayButton';
import { useIntro } from '../../context/IntroContext';
import { site } from '../../data/site';
import { services } from '../../data/services';
import { cn } from '../../lib/utils';
import { easeSoft, softSpring } from '../../lib/motion';

interface NavLinkItem {
  label: string;
  to: string;
  match?: string;
  children?: { label: string; to: string; icon: (typeof services)[number]['icon']; tag: string }[];
}

const serviceMenu = services.slice(0, 6).map((service) => ({
  label: service.title,
  to: service.href,
  icon: service.icon,
  tag: service.tag,
}));

const navLinks: NavLinkItem[] = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about-us' },
  { label: 'Services', to: '/services', match: '/services', children: serviceMenu },
  { label: 'Our Patients', to: '/#patients' },
  { label: 'Reviews', to: '/reviews' },
  { label: 'Contact', to: '/contact' },
];

export function Navbar() {
  const location = useLocation();
  const { introDone, navBrandReady, revealSiteContent } = useIntro();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const closeTimer = useRef<number | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const toggleRef = useRef<HTMLButtonElement | null>(null);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 28, restDelta: 0.001 });

  const { pathname } = location;
  const isHome = pathname === '/';
  const lightTop = !isHome && !scrolled;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close menus whenever the route or query changes.
  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
  }, [pathname, location.hash, location.search]);

  // Body scroll lock while the mobile menu is open.
  useEffect(() => {
    if (!mobileOpen) return undefined;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const focusTimer = window.setTimeout(() => closeButtonRef.current?.focus(), 120);
    return () => {
      document.body.style.overflow = previous;
      window.clearTimeout(focusTimer);
    };
  }, [mobileOpen]);

  // Escape closes whichever layer is open and returns focus.
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      if (mobileOpen) {
        setMobileOpen(false);
        toggleRef.current?.focus();
      }
      setServicesOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  useEffect(
    () => () => {
      if (closeTimer.current) window.clearTimeout(closeTimer.current);
    },
    [],
  );

  const openServices = useCallback(() => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    setServicesOpen(true);
  }, []);

  const scheduleCloseServices = useCallback(() => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setServicesOpen(false), 140);
  }, []);

  const isActive = (item: NavLinkItem) => {
    if (item.to === '/') return pathname === '/';
    if (item.to.startsWith('/#')) return false;
    const base = item.match ?? item.to;
    return pathname === base || pathname.startsWith(`${base}/`);
  };

  return (
    <>
      <motion.div
        aria-hidden="true"
        className="fixed inset-x-0 top-0 z-[70] h-[2px] origin-left bg-midnight/70"
        style={{ scaleX: progress }}
      />

      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-2 pt-3 min-[375px]:px-3 sm:px-7 sm:pt-4">
        <a
          href="#main-content"
          className="pointer-events-auto sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[80] focus:rounded-full focus:bg-midnight focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-pear"
        >
          Skip to content
        </a>

        <motion.nav
          aria-label="Primary"
          initial={false}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.45, ease: easeSoft }}
          className={cn(
            'pointer-events-auto relative mx-auto flex w-full max-w-7xl items-center justify-between gap-1.5 rounded-full px-2 py-1.5 transition-[max-width,background-color,border-color,box-shadow,padding] duration-500 ease-soft min-[360px]:gap-2 min-[360px]:px-2.5 min-[360px]:py-2 sm:gap-3 sm:px-5',
            scrolled
              ? 'max-w-6xl border border-midnight/10 bg-pear/92 shadow-[0_12px_36px_-18px_rgba(8,31,92,0.22)] backdrop-blur-md'
              : 'border border-transparent bg-transparent',
          )}
        >
          {/* Discreet brand wordmark — sits invisible until intro logo lands pixel-exact, snaps on without opacity transition, zero blink */}
          <Link
            to="/"
            data-nav-brand
            className={cn(
              'group flex min-w-0 shrink-0 items-center gap-1.5 rounded-full py-0.5 min-[360px]:gap-2 sm:gap-2.5 sm:pr-1',
              lightTop ? 'text-pear' : 'text-midnight',
              introDone
                ? 'transition-opacity duration-300 hover:opacity-80'
                : navBrandReady
                  ? 'opacity-100 transition-none'
                  : 'pointer-events-none opacity-0 transition-none',
            )}
          >
            <span data-nav-logo className="block h-7 w-7 shrink-0 sm:h-8 sm:w-8">
              <LogoMark
                decorative
                className="h-full w-full rounded-[0.42rem] transition-transform duration-300 group-hover:scale-105 sm:rounded-[0.45rem]"
              />
            </span>
            <span
              data-nav-wordmark
              className="flex flex-col items-start font-editorial text-[0.9rem] font-semibold leading-[1.05] tracking-[-0.01em] sm:flex-row sm:items-baseline sm:gap-[0.23em] sm:whitespace-nowrap sm:text-[1.02rem] sm:leading-[1.2]"
            >
              <span data-nav-primary className="block whitespace-nowrap leading-[1.05] sm:leading-[1.2]">
                Liya&rsquo;s
              </span>{' '}
              <span
                data-nav-subtitle
                className="mt-[2px] block whitespace-nowrap font-body text-[0.58rem] font-bold leading-[1.15] tracking-[0.01em] opacity-80 sm:mt-0 sm:text-[0.76rem] sm:leading-[1.2] sm:tracking-[0.02em] sm:opacity-75 xl:text-[0.8rem]"
              >
                Animal &amp; Bird Clinic
              </span>
            </span>
          </Link>

          {/* Desktop links */}
          <ul
            className={cn(
              'hidden items-center gap-0.5 transition-opacity duration-700 lg:flex xl:gap-1',
              revealSiteContent ? 'opacity-100' : 'pointer-events-none opacity-0',
            )}
            role="list"
          >
            {navLinks.map((item) => {
              const active = isActive(item);
              if (item.children) {
                return (
                  <li
                    key={item.label}
                    className="relative"
                    onMouseEnter={openServices}
                    onMouseLeave={scheduleCloseServices}
                    onBlur={(event) => {
                      if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
                        setServicesOpen(false);
                      }
                    }}
                  >
                    <button
                      type="button"
                      aria-expanded={servicesOpen}
                      aria-haspopup="true"
                      aria-controls="services-menu"
                      onClick={() => setServicesOpen((open) => !open)}
                      onFocus={openServices}
                      className={cn(
                        'link-underline inline-flex items-center gap-1 whitespace-nowrap rounded-full px-2 py-1.5 text-[0.76rem] font-bold tracking-[0.01em] transition-colors xl:px-3 xl:text-[0.82rem]',
                        lightTop
                          ? 'text-pear/80 hover:text-pear'
                          : 'text-midnight/75 hover:text-midnight',
                        (active || servicesOpen) && (lightTop ? 'text-pear' : 'text-midnight'),
                      )}
                      data-active={active ? 'true' : undefined}
                    >
                      {item.label}
                      <motion.span
                        animate={{ rotate: servicesOpen ? 180 : 0 }}
                        transition={{ type: 'spring', stiffness: 380, damping: 22 }}
                        className="inline-flex"
                        aria-hidden="true"
                      >
                        <Icon name="ChevronDown" size={13} strokeWidth={2.5} />
                      </motion.span>
                    </button>

                    <AnimatePresence>
                      {servicesOpen ? (
                        <motion.div
                          id="services-menu"
                          initial={{ opacity: 0, y: 10, scale: 0.96 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 6, scale: 0.97 }}
                          transition={{ ...softSpring, stiffness: 260, damping: 22 }}
                          className="absolute left-1/2 top-full z-50 w-[22rem] -translate-x-1/2 pt-3"
                        >
                          <div className="clay-card-solid overflow-hidden rounded-[1.75rem] p-2.5 text-midnight">
                            <ul className="grid gap-0.5" role="list">
                              {item.children.map((child, index) => (
                                <motion.li
                                  key={child.label}
                                  initial={{ opacity: 0, x: -8 }}
                                  animate={{ opacity: 1, x: 0 }}
                                  transition={{ delay: 0.03 + index * 0.035, ...softSpring }}
                                >
                                  <Link
                                    to={child.to}
                                    onClick={() => setServicesOpen(false)}
                                    className="group/item flex items-center gap-3 rounded-2xl px-2.5 py-2 transition-colors duration-200 hover:bg-dawn-100 focus-visible:bg-dawn-100"
                                  >
                                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-midnight text-pear transition-transform duration-300 group-hover/item:-rotate-6 group-hover/item:scale-105">
                                      <Icon name={child.icon} size={17} strokeWidth={2.3} />
                                    </span>
                                    <span className="min-w-0 flex-1">
                                      <span className="block font-display text-[0.93rem] font-bold leading-tight text-midnight">
                                        {child.label}
                                      </span>
                                      <span className="mt-0.5 block text-[0.68rem] font-extrabold uppercase tracking-[0.14em] text-midnight/45">
                                        {child.tag}
                                      </span>
                                    </span>
                                    <Icon
                                      name="ArrowUpRight"
                                      size={15}
                                      strokeWidth={2.5}
                                      className="shrink-0 text-midnight/35 transition-transform duration-300 group-hover/item:-translate-y-0.5 group-hover/item:translate-x-0.5 group-hover/item:text-midnight"
                                    />
                                  </Link>
                                </motion.li>
                              ))}
                            </ul>
                            <Link
                              to="/services"
                              onClick={() => setServicesOpen(false)}
                              className="mt-1.5 flex items-center justify-between gap-2 rounded-2xl bg-midnight px-4 py-2.5 text-[0.82rem] font-extrabold text-pear transition-colors hover:bg-midnight-600"
                            >
                              View all services &amp; care
                              <Icon name="ArrowRight" size={15} strokeWidth={2.5} />
                            </Link>
                          </div>
                        </motion.div>
                      ) : null}
                    </AnimatePresence>
                  </li>
                );
              }
              return (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    aria-current={pathname === item.to ? 'page' : undefined}
                    className={cn(
                      'link-underline inline-flex items-center whitespace-nowrap rounded-full px-2 py-1.5 text-[0.76rem] font-bold tracking-[0.01em] transition-colors xl:px-3 xl:text-[0.82rem]',
                      lightTop
                        ? 'text-pear/80 hover:text-pear'
                        : 'text-midnight/75 hover:text-midnight',
                      active && (lightTop ? 'text-pear' : 'text-midnight'),
                    )}
                    data-active={active ? 'true' : undefined}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div
            className={cn(
              'flex shrink-0 items-center gap-1 transition-opacity duration-700 min-[360px]:gap-1.5 sm:gap-2',
              revealSiteContent ? 'opacity-100' : 'pointer-events-none opacity-0',
            )}
          >
            <Link
              to="/book-appointment?service=emergency"
              aria-label="Emergency Care"
              className={cn(
                'inline-flex items-center gap-1 whitespace-nowrap rounded-full px-2 py-1.5 text-[0.63rem] font-extrabold tracking-[0.01em] transition-all duration-300 min-[360px]:gap-1.5 min-[360px]:px-2.5 min-[360px]:text-[0.68rem] min-[390px]:text-[0.72rem] sm:px-3.5 sm:py-2 xl:px-4 xl:text-[0.78rem]',
                lightTop
                  ? 'bg-dawn-200 text-midnight shadow-[0_3px_0_#8FB8F2] hover:bg-pear'
                  : 'border border-midnight/20 bg-dawn-200 text-midnight shadow-[0_3px_0_#8FB8F2] hover:border-midnight hover:bg-midnight hover:text-pear',
              )}
            >
              <Icon name="AlertTriangle" size={12} strokeWidth={2.6} className="shrink-0 sm:h-[13px] sm:w-[13px]" />
              <span>Emergency Care</span>
            </Link>

            <Link
              to="/book-appointment"
              className={cn(
                'hidden items-center gap-2 whitespace-nowrap rounded-full px-3 py-2 text-[0.75rem] font-extrabold tracking-[0.01em] transition-all duration-300 md:inline-flex xl:px-4 xl:text-[0.78rem]',
                lightTop
                  ? 'border border-pear/30 bg-pear/10 text-pear hover:bg-pear hover:text-midnight'
                  : scrolled
                    ? 'bg-midnight text-pear hover:bg-midnight-600'
                    : 'border border-midnight/20 bg-transparent text-midnight hover:border-midnight hover:bg-midnight hover:text-pear',
              )}
            >
              Book an Appointment
            </Link>

            <button
              ref={toggleRef}
              type="button"
              aria-label="Open menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              onClick={() => setMobileOpen(true)}
              className={cn(
                'inline-flex h-8 w-8 items-center justify-center rounded-full transition-colors duration-200 min-[360px]:h-9 min-[360px]:w-9 sm:h-10 sm:w-10 lg:hidden',
                lightTop
                  ? 'border border-pear/25 bg-pear/10 text-pear'
                  : 'border border-midnight/15 bg-pear/70 text-midnight backdrop-blur-sm',
              )}
            >
              <Icon name="Menu" size={18} strokeWidth={2.4} className="sm:h-[19px] sm:w-[19px]" />
            </button>
          </div>
        </motion.nav>
      </header>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            className="fixed inset-0 z-[60] lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: easeSoft }}
          >
            <button
              type="button"
              aria-label="Close menu"
              tabIndex={-1}
              onClick={() => {
                setMobileOpen(false);
                toggleRef.current?.focus();
              }}
              className="absolute inset-0 h-full w-full cursor-default bg-midnight/45 backdrop-blur-sm"
            />
            <motion.div
              id="mobile-menu"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation"
              initial={{ y: -26, opacity: 0, scale: 0.97 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: -18, opacity: 0, scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 280, damping: 26, mass: 0.8 }}
              className="clay-card-solid absolute inset-x-3 top-3 max-h-[calc(100dvh-1.5rem)] overflow-y-auto overscroll-contain rounded-[2rem] p-5 sm:inset-x-5 sm:p-6"
            >
              <div className="flex items-center justify-between gap-3">
                <Link to="/" onClick={() => setMobileOpen(false)} className="flex items-center gap-2.5 text-midnight">
                  <LogoMark decorative className="h-9 w-9 rounded-xl" />
                  <span className="flex flex-col items-start font-editorial text-[1.08rem] font-semibold leading-[1.05] tracking-[-0.01em]">
                    <span>Liya&rsquo;s</span>{' '}
                    <span className="mt-[2px] whitespace-nowrap font-body text-[0.68rem] font-bold leading-[1.15] tracking-[0.01em] opacity-80">
                      Animal &amp; Bird Clinic
                    </span>
                  </span>
                </Link>
                <button
                  ref={closeButtonRef}
                  type="button"
                  aria-label="Close menu"
                  onClick={() => {
                    setMobileOpen(false);
                    toggleRef.current?.focus();
                  }}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-midnight text-pear"
                >
                  <Icon name="X" size={20} strokeWidth={2.6} />
                </button>
              </div>

              <ul className="mt-5 grid gap-1.5" role="list">
                {navLinks.map((item, index) => {
                  const active = isActive(item);
                  return (
                    <motion.li
                      key={item.label}
                      initial={{ opacity: 0, x: -18 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.06 + index * 0.045, ...softSpring }}
                    >
                      <Link
                        to={item.to}
                        onClick={() => setMobileOpen(false)}
                        aria-current={pathname === item.to ? 'page' : undefined}
                        className={cn(
                          'flex items-center justify-between rounded-2xl px-4 py-3 font-display text-xl font-bold text-midnight transition-colors',
                          active ? 'bg-midnight text-pear' : 'bg-white/50 hover:bg-dawn-100',
                        )}
                      >
                        {item.label}
                        <Icon
                          name="ArrowUpRight"
                          size={18}
                          strokeWidth={2.5}
                          className={active ? 'text-dawn-200' : 'text-midnight/40'}
                        />
                      </Link>
                    </motion.li>
                  );
                })}
              </ul>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.28, ...softSpring }}
                className="mt-5 rounded-[1.6rem] border border-midnight/10 bg-dawn-100/70 p-4"
              >
                <p className="eyebrow mb-3 text-midnight/65">Clinic services</p>
                <div className="grid grid-cols-1 gap-2 min-[360px]:grid-cols-2">
                  {serviceMenu.map((child) => (
                    <Link
                      key={child.label}
                      to={child.to}
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center gap-2 rounded-2xl bg-white/75 px-3 py-2.5 text-[0.78rem] font-extrabold leading-tight text-midnight shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] transition-colors active:bg-white"
                    >
                      <Icon name={child.icon} size={15} strokeWidth={2.4} className="shrink-0 text-logo" />
                      {child.label.replace('Vaccination & Preventive Care', 'Vaccination').replace('Diagnostics & Surgery', 'Diagnostics')}
                    </Link>
                  ))}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.34, ...softSpring }}
                className="mt-4 grid gap-2.5"
              >
                <ClayButton to="/book-appointment?service=emergency" onClick={() => setMobileOpen(false)} variant="dawn" icon="AlertTriangle" fullWidth>
                  Emergency Care
                </ClayButton>
                <ClayButton to="/book-appointment" onClick={() => setMobileOpen(false)} icon="CalendarCheck" fullWidth>
                  Book an Appointment
                </ClayButton>
                <ClayButton href={site.phonePrimaryHref} variant="outline" icon="Phone" fullWidth>
                  Call {site.phonePrimary}
                </ClayButton>
              </motion.div>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="mt-4 flex items-start gap-2 px-1 text-xs font-semibold leading-relaxed text-midnight/60"
              >
                <Icon name="MapPin" size={15} strokeWidth={2.4} className="mt-0.5 shrink-0" />
                {site.address.line1}, {site.address.line2}, {site.address.locality}, Bengaluru {site.address.postalCode}
              </motion.p>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
