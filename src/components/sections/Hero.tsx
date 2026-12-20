import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react';
import { Link } from 'react-router-dom';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { site } from '../../data/site';
import { useIntro } from '../global/IntroContext';
import { cn, prefersReducedMotion } from '../../lib/utils';

const EASE_EDITORIAL: [number, number, number, number] = [0.22, 1, 0.36, 1];
const EASE_ENTRANCE: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface CampaignChapter {
  id: string;
  indexLabel: string;
  species: string;
  headlineLines: string[];
  supporting: string;
  image: string;
  imageWidth: number;
  imageHeight: number;
  alt: string;
  bgHex: string;
  fallbackBgClass: string;
  textClass: string;
    mutedClass: string;
    shadowClass: string;
    chipClass: string;
    mobileScrimClass: string;
    linkTo: string;
    linkLabel: string;
    animalHeightClass: string;
}

const ALL_CHAPTERS_META = [
  { id: 'intro-dogs', label: '01', species: 'Dogs', dark: false },
  { id: 'intro-cats', label: '02', species: 'Cats', dark: false },
  { id: 'intro-birds', label: '03', species: 'Birds', dark: true },
  { id: 'intro-exotics', label: '04', species: 'Exotics', dark: false },
];

const campaignChapters: CampaignChapter[] = [
  {
    id: 'intro-cats',
    indexLabel: '02',
    species: 'Cats',
    headlineLines: ['endless', 'purrs.'],
    supporting: 'Endless affection.',
    image: '/images/intro/cat.webp',
    imageWidth: 634,
    imageHeight: 825,
    alt: 'Studio portrait of a golden-shaded Persian cat sitting gracefully',
    bgHex: '#D0E3FF',
    fallbackBgClass: 'bg-dawn',
    textClass: 'text-midnight',
    mutedClass: 'text-midnight/75',
    shadowClass: 'bg-midnight/16',
    chipClass: 'border-midnight/18 text-midnight/85 hover:border-midnight hover:bg-midnight hover:text-pear',
    mobileScrimClass: 'bg-gradient-to-t from-dawn via-dawn/85 to-transparent',
    linkTo: '/services/dog-cat-veterinary-care',
    linkLabel: 'Feline care →',
    animalHeightClass: 'h-[56svh] sm:h-[62svh] lg:h-[65svh]',
  },
  {
    id: 'intro-birds',
    indexLabel: '03',
    species: 'Birds',
    headlineLines: ['beautiful', 'wings.'],
    supporting: 'Specialized care for every feather.',
    image: '/images/intro/bird.webp',
    imageWidth: 547,
    imageHeight: 1017,
    alt: 'Studio portrait of a Lutino pearl cockatiel in a poised upright stance',
    bgHex: '#081F5C',
    fallbackBgClass: 'bg-midnight',
    textClass: 'text-pear',
    mutedClass: 'text-pear/80',
    shadowClass: 'bg-black/35',
    chipClass: 'border-pear/30 text-pear/90 hover:border-pear hover:bg-pear hover:text-midnight',
    mobileScrimClass: 'bg-gradient-to-t from-midnight via-midnight/85 to-transparent',
    linkTo: '/services/avian-exotic-pet-care',
    linkLabel: 'Avian medicine →',
    animalHeightClass: 'h-[58svh] sm:h-[64svh] lg:h-[68svh]',
  },
  {
    id: 'intro-exotics',
    indexLabel: '04',
    species: 'Exotic Pets',
    headlineLines: ['every life', 'matters.'],
    supporting: 'Even the tiniest and most unusual companions.',
    image: '/images/intro/rabbit.webp',
    imageWidth: 521,
    imageHeight: 841,
    alt: 'Studio portrait of a warm fawn domestic rabbit sitting upright',
    bgHex: '#F2F0DE',
    fallbackBgClass: 'bg-pear',
    textClass: 'text-midnight',
    mutedClass: 'text-midnight/75',
    shadowClass: 'bg-midnight/16',
    chipClass: 'border-midnight/18 text-midnight/85 hover:border-midnight hover:bg-midnight hover:text-pear',
    mobileScrimClass: 'bg-gradient-to-t from-pear via-pear/85 to-transparent',
    linkTo: '/services/avian-exotic-pet-care',
    linkLabel: 'Exotic pet care →',
    animalHeightClass: 'h-[56svh] sm:h-[62svh] lg:h-[65svh]',
  },
];

/** Masked per-letter editorial reveal for Screen 1 hero lines. */
function MaskedHeadlineLine({
  text,
  delayStart,
  canAnimate,
  className,
}: {
  text: string;
  delayStart: number;
  canAnimate: boolean;
  className?: string;
}) {
  const chars = Array.from(text);
  return (
    <span className={cn('block overflow-hidden py-[0.06em]', className)} aria-label={text}>
      <span className="inline-flex flex-wrap justify-center" aria-hidden="true">
        {chars.map((char, idx) => (
          <motion.span
            key={`${text}-${idx}`}
            className="inline-block will-change-transform"
            initial={{ y: '115%', opacity: 0, rotate: idx % 2 === 0 ? 3 : -2 }}
            animate={
              canAnimate
                ? { y: '0%', opacity: 1, rotate: 0 }
                : { y: '115%', opacity: 0, rotate: idx % 2 === 0 ? 3 : -2 }
            }
            transition={{
              duration: 0.78,
              ease: EASE_ENTRANCE,
              delay: canAnimate ? delayStart + idx * 0.032 : 0,
            }}
          >
            {char === ' ' ? '\u00A0' : char}
          </motion.span>
        ))}
      </span>
    </span>
  );
}

export function Hero() {
  const { heroCanAnimate } = useIntro();
  const campaignRef = useRef<HTMLDivElement | null>(null);
  const [scrubBgActive, setScrubBgActive] = useState(false);
  const [activeChapter, setActiveChapter] = useState(0);
  const [showRail, setShowRail] = useState(true);

  // Subtle multi-layer pointer parallax + responsive tilt on Screen 1
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 55, damping: 18, mass: 0.7 });
  const sy = useSpring(my, { stiffness: 55, damping: 18, mass: 0.7 });

  const typeX = useTransform(sx, [-0.5, 0.5], [16, -16]);
  const typeY = useTransform(sy, [-0.5, 0.5], [9, -9]);
  const dogX = useTransform(sx, [-0.5, 0.5], [-20, 20]);
  const dogY = useTransform(sy, [-0.5, 0.5], [-10, 10]);
  const dogRotate = useTransform(sx, [-0.5, 0.5], [-2.2, 2.2]);
  const shadowX = useTransform(sx, [-0.5, 0.5], [-12, 12]);
  const shadowScale = useTransform(sy, [-0.5, 0.5], [0.96, 1.05]);

  const handlePointerMove = (event: ReactPointerEvent<HTMLElement>) => {
    if (event.pointerType !== 'mouse' || prefersReducedMotion()) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    mx.set(Math.max(-0.5, Math.min(0.5, px)));
    my.set(Math.max(-0.5, Math.min(0.5, py)));
  };

  const handlePointerLeave = () => {
    mx.set(0);
    my.set(0);
  };

  const jumpToChapter = (id: string) => {
    const target = document.getElementById(id);
    if (!target) return;
    target.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
  };

  // Phase 4: Single deterministic GSAP + ScrollTrigger master timeline
  useEffect(() => {
    if (prefersReducedMotion()) return undefined;
    let cancelled = false;
    let cleanup: (() => void) | undefined;

    (async () => {
      try {
        const [gsapModule, stModule] = await Promise.all([import('gsap'), import('gsap/ScrollTrigger')]);
        if (cancelled || !campaignRef.current) return;
        const gsap = gsapModule.gsap ?? gsapModule.default;
        const ScrollTrigger = stModule.ScrollTrigger ?? stModule.default;
        gsap.registerPlugin(ScrollTrigger);

        const mm = gsap.matchMedia();

        mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
          const scope = campaignRef.current;
          if (!scope) return undefined;
          setScrubBgActive(true);

          // Single master background color timeline across all 4 chapters (zero competing tweens!)
          gsap.set(scope, { backgroundColor: '#F2F0DE' });
          const bgTimeline = gsap.timeline({
            scrollTrigger: {
              trigger: scope,
              start: 'top top',
              end: 'bottom bottom',
              scrub: 0.45,
            },
          });

          bgTimeline
            .to(scope, { backgroundColor: '#F2F0DE', duration: 0.14, ease: 'none' })
            .to(scope, { backgroundColor: '#D0E3FF', duration: 0.16, ease: 'sine.inOut' })
            .to(scope, { backgroundColor: '#D0E3FF', duration: 0.16, ease: 'none' })
            .to(scope, { backgroundColor: '#081F5C', duration: 0.16, ease: 'sine.inOut' })
            .to(scope, { backgroundColor: '#081F5C', duration: 0.16, ease: 'none' })
            .to(scope, { backgroundColor: '#F2F0DE', duration: 0.16, ease: 'sine.inOut' })
            .to(scope, { backgroundColor: '#F2F0DE', duration: 0.06, ease: 'none' });

          // Track visibility of the campaign rail
          ScrollTrigger.create({
            trigger: scope,
            start: 'top top',
            end: 'bottom 40%',
            onEnter: () => setShowRail(true),
            onEnterBack: () => setShowRail(true),
            onLeave: () => setShowRail(false),
          });

          // Screen 1 scroll-out depth choreography
          const heroEl = scope.querySelector<HTMLElement>('[data-hero-stage]');
          const heroType = scope.querySelector<HTMLElement>('[data-hero-type]');
          const heroAnimal = scope.querySelector<HTMLElement>('[data-hero-animal]');
          const heroShadow = scope.querySelector<HTMLElement>('[data-hero-shadow]');
          const heroMeta = scope.querySelector<HTMLElement>('[data-hero-meta]');

          if (heroEl) {
            ScrollTrigger.create({
              trigger: heroEl,
              start: 'top center',
              end: 'bottom center',
              onEnter: () => setActiveChapter(0),
              onEnterBack: () => setActiveChapter(0),
            });
          }

          if (heroEl && heroType) {
            gsap.to(heroType, {
              yPercent: -22,
              scale: 0.94,
              opacity: 0.25,
              ease: 'none',
              scrollTrigger: {
                trigger: heroEl,
                start: 'top top',
                end: 'bottom top',
                scrub: 0.7,
              },
            });
          }

          if (heroEl && heroAnimal) {
            gsap.to(heroAnimal, {
              yPercent: 14,
              scale: 0.9,
              ease: 'none',
              scrollTrigger: {
                trigger: heroEl,
                start: 'top top',
                end: 'bottom top',
                scrub: 0.7,
              },
            });
          }

          if (heroEl && heroShadow) {
            gsap.to(heroShadow, {
              opacity: 0,
              scaleX: 0.7,
              ease: 'none',
              scrollTrigger: {
                trigger: heroEl,
                start: 'top top',
                end: 'bottom 35%',
                scrub: 0.7,
              },
            });
          }

          if (heroEl && heroMeta) {
            gsap.to(heroMeta, {
              y: -24,
              opacity: 0,
              ease: 'none',
              scrollTrigger: {
                trigger: heroEl,
                start: 'top top',
                end: 'bottom 55%',
                scrub: 0.6,
              },
            });
          }

          // Screens 2–4: crisp entrance (hits full opacity: 1 in center!) + subtle exit drift
          const chapters = Array.from(scope.querySelectorAll<HTMLElement>('[data-campaign-chapter]'));
          chapters.forEach((chapter, idx) => {
            ScrollTrigger.create({
              trigger: chapter,
              start: 'top center',
              end: 'bottom center',
              onEnter: () => setActiveChapter(idx + 1),
              onEnterBack: () => setActiveChapter(idx + 1),
            });

            const headline = chapter.querySelector<HTMLElement>('[data-chapter-headline]');
            const animal = chapter.querySelector<HTMLElement>('[data-chapter-animal]');
            const shadow = chapter.querySelector<HTMLElement>('[data-chapter-shadow]');

            if (headline) {
              const tl = gsap.timeline({
                scrollTrigger: {
                  trigger: chapter,
                  start: 'top 92%',
                  end: 'bottom top',
                  scrub: 0.7,
                },
              });
              tl.fromTo(headline, { y: 72, opacity: 0, scale: 0.94 }, { y: 0, opacity: 1, scale: 1, duration: 0.36, ease: 'power2.out' })
                .to(headline, { y: -6, opacity: 1, scale: 1, duration: 0.28, ease: 'none' })
                .to(headline, { y: -68, opacity: 0.35, scale: 0.96, duration: 0.36, ease: 'power2.in' });
            }

            if (animal) {
              const tl = gsap.timeline({
                scrollTrigger: {
                  trigger: chapter,
                  start: 'top 90%',
                  end: 'bottom top',
                  scrub: 0.8,
                },
              });
              tl.fromTo(
                animal,
                { y: 120, scale: 0.86, rotate: idx % 2 === 0 ? -2.2 : 2.2, opacity: 0.15 },
                { y: 0, scale: 1, rotate: 0, opacity: 1, duration: 0.38, ease: 'power3.out' },
              )
                .to(animal, { y: -4, scale: 1.02, rotate: 0, duration: 0.26, ease: 'none' })
                .to(animal, { y: 55, scale: 0.94, opacity: 0.55, duration: 0.36, ease: 'power2.in' });
            }

            if (shadow) {
              gsap.fromTo(
                shadow,
                { scaleX: 0.5, opacity: 0 },
                {
                  scaleX: 1,
                  opacity: 1,
                  ease: 'none',
                  scrollTrigger: {
                    trigger: chapter,
                    start: 'top 72%',
                    end: 'top 25%',
                    scrub: 0.6,
                  },
                },
              );
            }
          });

          // Refresh after fonts settle so trigger offsets are pixel-exact
          if (document.fonts?.ready) {
            document.fonts.ready.then(() => {
              if (!cancelled) ScrollTrigger.refresh();
            });
          }

          return () => {
            setScrubBgActive(false);
            gsap.set(scope, { clearProps: 'backgroundColor' });
          };
        });

        // Mobile: directional scroll-triggered reveals that never leave elements stuck invisible on any scroll direction
        mm.add('(max-width: 767px) and (prefers-reduced-motion: no-preference)', () => {
          const scope = campaignRef.current;
          if (!scope) return undefined;
          setScrubBgActive(false);

          scope.querySelectorAll<HTMLElement>('[data-campaign-chapter]').forEach((chapter) => {
            const headline = chapter.querySelector<HTMLElement>('[data-chapter-headline]');
            const animal = chapter.querySelector<HTMLElement>('[data-chapter-animal]');
            const revealPair = () => {
              if (headline) {
                gsap.to(headline, { y: 0, opacity: 1, duration: 0.65, ease: 'power3.out', overwrite: 'auto' });
              }
              if (animal) {
                gsap.to(animal, { y: 0, scale: 1, opacity: 1, duration: 0.8, ease: 'power3.out', overwrite: 'auto' });
              }
            };

            if (headline) gsap.set(headline, { y: 24, opacity: 0 });
            if (animal) gsap.set(animal, { y: 38, scale: 0.94, opacity: 0 });

            ScrollTrigger.create({
              trigger: chapter,
              start: 'top 92%',
              end: 'bottom 8%',
              onEnter: revealPair,
              onEnterBack: revealPair,
            });
          });

          if (document.fonts?.ready) {
            document.fonts.ready.then(() => {
              if (!cancelled) ScrollTrigger.refresh();
            });
          }
          return undefined;
        });

        cleanup = () => mm.revert();
      } catch {
        setScrubBgActive(false);
      }
    })();

    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, []);

  const railIsDark = activeChapter === 2;

  return (
    <div ref={campaignRef} id="intro" className="relative bg-pear">
      {/* Subtle fixed right-side chapter rail on desktop while inside the 4-animal campaign */}
      <nav
        aria-label="Intro chapters"
        className={cn(
          'fixed right-6 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-center gap-3 transition-opacity duration-500 lg:flex',
          showRail ? 'opacity-100' : 'pointer-events-none opacity-0',
        )}
      >
        {ALL_CHAPTERS_META.map((item, index) => {
          const isActive = activeChapter === index;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => jumpToChapter(item.id)}
              aria-label={`Jump to ${item.species}`}
              aria-current={isActive ? 'true' : undefined}
              className="group flex items-center gap-2 py-0.5"
            >
              <span
                className={cn(
                  'pointer-events-none text-[0.62rem] font-extrabold uppercase tracking-[0.18em] opacity-0 transition-opacity duration-300 group-hover:opacity-80',
                  railIsDark ? 'text-pear' : 'text-midnight',
                )}
              >
                {item.label}
              </span>
              <span
                className={cn(
                  'block rounded-full transition-all duration-300',
                  isActive ? 'h-7 w-2' : 'h-2 w-2 opacity-35 group-hover:opacity-75',
                  railIsDark ? 'bg-pear' : 'bg-midnight',
                )}
              />
            </button>
          );
        })}
      </nav>

      {/* ============================================================
          INTRO 01 — DOGS (Full-viewport editorial poster)
          ============================================================ */}
      <section
        id="intro-dogs"
        data-hero-stage
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        aria-labelledby="hero-heading"
        className={cn(
          'relative isolate flex h-[100svh] min-h-[560px] w-full flex-col items-center justify-start overflow-hidden px-4 pt-[18svh] sm:px-8 sm:pt-[11svh] lg:pt-[9.5svh]',
          !scrubBgActive && 'bg-pear',
        )}
      >
        {/* Phase 1: Per-letter masked editorial typography BEHIND the dog */}
        <div data-hero-type className="relative z-10 w-full max-w-[92rem] select-none text-center">
          <motion.div style={{ x: typeX, y: typeY }}>
            <h1 id="hero-heading" className="editorial-display text-midnight">
              <MaskedHeadlineLine text="little lives" delayStart={0.04} canAnimate={heroCanAnimate} />
              <MaskedHeadlineLine text="big love" delayStart={0.22} canAnimate={heroCanAnimate} />
            </h1>
          </motion.div>
        </div>

        {/* Soft grounding shadow under paws (Midnight tint only — no extra colors) */}
        <div
          data-hero-shadow
          aria-hidden="true"
          className="pointer-events-none absolute bottom-[2.2svh] left-1/2 z-[15] -translate-x-1/2"
        >
          <motion.div
            style={{ x: shadowX, scaleX: shadowScale }}
            initial={{ opacity: 0, scaleX: 0.4 }}
            animate={heroCanAnimate ? { opacity: 1, scaleX: 1 } : { opacity: 0, scaleX: 0.4 }}
            transition={{ duration: 0.95, ease: EASE_ENTRANCE, delay: heroCanAnimate ? 0.36 : 0 }}
            className="h-8 w-[19rem] rounded-full bg-midnight/18 blur-xl sm:h-10 sm:w-[24rem]"
          />
        </div>

        {/* Phase 2 & 3: Photorealistic Golden Retriever foreground cutout overlapping typography */}
        <div
          data-hero-animal
          className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex justify-center"
        >
          <motion.div
            style={{ x: dogX, y: dogY, rotate: dogRotate, transformOrigin: '50% 90%' }}
            className="will-change-transform"
          >
            <motion.div
              initial={{ y: '24%', scale: 0.84, opacity: 0, rotate: -2 }}
              animate={heroCanAnimate ? { y: '0%', scale: 1, opacity: 1, rotate: 0 } : { y: '24%', scale: 0.84, opacity: 0, rotate: -2 }}
              transition={{ duration: 1.05, ease: EASE_ENTRANCE, delay: heroCanAnimate ? 0.24 : 0 }}
            >
              <img
                src="/images/intro/dog.webp"
                width={431}
                height={855}
                alt="Happy Golden Retriever sitting upright at Liya's Animal & Bird Clinic"
                decoding="async"
                className="animate-editorial-breathe block h-[68svh] w-auto max-w-[86vw] select-none object-contain object-bottom sm:h-[64svh] lg:h-[69svh]"
                {...({ fetchpriority: 'high' } as Record<string, string>)}
              />
            </motion.div>
          </motion.div>
        </div>

        {/* Phase 3: Corner texts & Single Editorial CTA */}
        <div
          data-hero-meta
          className="pointer-events-none absolute inset-x-0 bottom-0 z-30 bg-gradient-to-t from-pear via-pear/90 to-transparent px-4 pb-5 pt-10 sm:px-8 md:bottom-8 md:bg-none md:px-8 md:py-0 lg:px-12"
        >
          <div className="mx-auto grid max-w-[92rem] grid-cols-2 items-end gap-x-3 gap-y-3 md:grid-cols-[1fr_auto_1fr]">
            {/* Bottom-left corner text */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={heroCanAnimate ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
              transition={{ duration: 0.72, ease: EASE_EDITORIAL, delay: heroCanAnimate ? 0.65 : 0 }}
              className="text-left text-[0.72rem] font-semibold leading-[1.35] tracking-[0.005em] text-midnight/85 sm:text-[0.82rem]"
            >
              Compassionate care
              <br />
              for every little life.
            </motion.p>

            {/* Bottom-right corner text */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={heroCanAnimate ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
              transition={{ duration: 0.72, ease: EASE_EDITORIAL, delay: heroCanAnimate ? 0.75 : 0 }}
              className="text-right text-[0.72rem] font-semibold leading-[1.35] tracking-[0.005em] text-midnight/85 sm:text-[0.82rem] md:order-3"
            >
              Every feather, fur
              <br />
              &amp; friend matters.
            </motion.p>

            {/* Single Hero CTA */}
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.96 }}
              animate={heroCanAnimate ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 18, scale: 0.96 }}
              transition={{ duration: 0.75, ease: EASE_EDITORIAL, delay: heroCanAnimate ? 0.85 : 0 }}
              className="pointer-events-auto col-span-2 flex justify-center md:order-2 md:col-span-1"
            >
              <a
                href={site.whatsappBase}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2.5 rounded-full bg-midnight px-6 py-3.5 text-[0.84rem] font-bold tracking-[0.01em] text-pear shadow-[0_14px_34px_-12px_rgba(8,31,92,0.55)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-midnight-600 focus-visible:outline-midnight sm:px-7 sm:py-3.5 sm:text-[0.9rem]"
              >
                <span>Let&rsquo;s Meet Your Little One</span>
                <span
                  aria-hidden="true"
                  className="inline-block transition-transform duration-300 group-hover:translate-x-1"
                >
                  &rarr;
                </span>
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ============================================================
          INTRO 02–04 — CATS, BIRDS, EXOTIC PETS
          ============================================================ */}
      {campaignChapters.map((chapter) => (
        <section
          key={chapter.id}
          id={chapter.id}
          data-campaign-chapter
          data-bg={chapter.bgHex}
          aria-labelledby={`${chapter.id}-heading`}
          className={cn(
            'relative isolate flex h-[100svh] min-h-[560px] w-full flex-col items-center justify-start overflow-hidden px-4 pt-[15.5svh] sm:px-8 sm:pt-[12svh] lg:pt-[10svh]',
            !scrubBgActive && chapter.fallbackBgClass,
          )}
        >
          {/* Quiet chapter marker */}
          <div className="pointer-events-none absolute inset-x-0 top-[4.85rem] z-30 px-4 sm:top-24 sm:px-8 lg:px-12">
            <div className={cn('mx-auto flex max-w-[92rem] items-center justify-between text-[0.7rem] font-extrabold uppercase tracking-[0.22em] sm:text-xs', chapter.mutedClass)}>
              <span>
                {chapter.indexLabel} &mdash; {chapter.species}
              </span>
              <span className="hidden sm:inline">Liya&rsquo;s Animal &amp; Bird Clinic</span>
            </div>
          </div>

          {/* Oversized rounded editorial typography BEHIND the animal */}
          <div data-chapter-headline className="relative z-10 w-full max-w-[90rem] select-none text-center will-change-transform">
            <h2
              id={`${chapter.id}-heading`}
              className={cn('editorial-chapter-display', chapter.textClass)}
            >
              {chapter.headlineLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </h2>
          </div>

          {/* Grounding shadow */}
          <div
            data-chapter-shadow
            aria-hidden="true"
            className="pointer-events-none absolute bottom-[2svh] left-1/2 z-[15] -translate-x-1/2"
          >
            <div className={cn('h-8 w-[17rem] rounded-full blur-xl sm:h-10 sm:w-[22rem]', chapter.shadowClass)} />
          </div>

          {/* Photorealistic transparent animal cutout overlapping typography */}
          <div
            data-chapter-animal
            className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex justify-center will-change-transform"
          >
            <img
              src={chapter.image}
              width={chapter.imageWidth}
              height={chapter.imageHeight}
              alt={chapter.alt}
              decoding="async"
              className={cn(
                'animate-editorial-breathe block w-auto max-w-[90vw] select-none object-contain object-bottom',
                chapter.animalHeightClass,
              )}
            />
          </div>

          {/* Supporting copy & quiet chapter link */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.12 }}
            transition={{ duration: 0.65, ease: EASE_EDITORIAL }}
            className={cn(
              'pointer-events-none absolute inset-x-0 bottom-0 z-30 px-4 pb-5 pt-10 sm:bottom-9 sm:bg-none sm:px-8 sm:py-0 lg:px-12',
              chapter.mobileScrimClass,
            )}
          >
            <div className="mx-auto flex max-w-[92rem] flex-col items-start justify-between gap-2.5 pr-14 sm:flex-row sm:items-end sm:gap-3 sm:pr-0">
              <p className={cn('max-w-xs text-[0.84rem] font-semibold leading-snug sm:max-w-sm sm:text-[0.95rem]', chapter.mutedClass)}>
                {chapter.supporting}
              </p>
              <Link
                to={chapter.linkTo}
                className={cn(
                  'pointer-events-auto inline-flex items-center gap-2 rounded-full border px-4 py-2 text-[0.76rem] font-extrabold tracking-[0.02em] transition-all duration-300',
                  chapter.chipClass,
                )}
              >
                {chapter.linkLabel}
              </Link>
            </div>
          </motion.div>
        </section>
      ))}
    </div>
  );
}
