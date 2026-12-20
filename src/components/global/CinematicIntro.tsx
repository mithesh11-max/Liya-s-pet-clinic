import { useCallback, useEffect, useLayoutEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { useIntro } from '../../context/IntroContext';

const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

/**
 * Exact solver for CSS cubic-bezier(0.22, 1, 0.36, 1) so GSAP follows the
 * exact cinematic easing curve specified.
 */
function createCubicBezierEase(x1: number, y1: number, x2: number, y2: number) {
  const sample = (t: number, a: number, b: number) =>
    ((1 - 3 * b + 3 * a) * t + (3 * b - 6 * a)) * t * t + 3 * a * t;
  const slope = (t: number, a: number, b: number) =>
    3 * (1 - 3 * b + 3 * a) * t * t + 2 * (3 * b - 6 * a) * t + 3 * a;

  return (x: number): number => {
    if (x <= 0) return 0;
    if (x >= 1) return 1;
    let t = x;
    for (let i = 0; i < 6; i += 1) {
      const err = sample(t, x1, x2) - x;
      if (Math.abs(err) < 1e-6) break;
      const d = slope(t, x1, x2);
      if (Math.abs(d) < 1e-6) break;
      t -= err / d;
    }
    return sample(Math.max(0, Math.min(1, t)), y1, y2);
  };
}

const CINEMATIC_EASE = createCubicBezierEase(0.22, 1, 0.36, 1);

export function CinematicIntro() {
  const { pathname } = useLocation();
  const { introDone, setRevealSiteContent, setNavBrandReady, completeIntro } = useIntro();

  const overlayRef = useRef<HTMLDivElement | null>(null);
  const backdropRef = useRef<HTMLDivElement | null>(null);
  const auraRef = useRef<HTMLDivElement | null>(null);
  const sheenRef = useRef<HTMLDivElement | null>(null);
  const brandRef = useRef<HTMLDivElement | null>(null);
  const logoWrapRef = useRef<HTMLDivElement | null>(null);
  const textWrapRef = useRef<HTMLDivElement | null>(null);
  const primaryWordRef = useRef<HTMLSpanElement | null>(null);
  const subtitleWordRef = useRef<HTMLSpanElement | null>(null);
  const skipHintRef = useRef<HTMLParagraphElement | null>(null);

  const gsapRef = useRef<typeof import('gsap').gsap | null>(null);
  const tlRef = useRef<{ kill: () => void } | null>(null);
  const skippedRef = useRef<boolean>(false);

  // Dark inner pages have a light (Asian Pear) top navbar before scrolling.
  const isLightTopNavbar = pathname !== '/' && pathname !== '/book-appointment' && pathname !== '/404';

  const handleSkipIntro = useCallback(() => {
    if (introDone || skippedRef.current) return;
    skippedRef.current = true;

    tlRef.current?.kill();

    const gsap = gsapRef.current;
    const overlay = overlayRef.current;
    const elements = [
      brandRef.current,
      logoWrapRef.current,
      textWrapRef.current,
      backdropRef.current,
      auraRef.current,
      sheenRef.current,
      subtitleWordRef.current,
      skipHintRef.current,
    ].filter(Boolean);

    if (gsap && elements.length > 0) {
      gsap.killTweensOf(elements);
    }

    setRevealSiteContent(true);
    setNavBrandReady(true);

    if (gsap && overlay) {
      gsap.to(overlay, {
        opacity: 0,
        duration: 0.35,
        ease: CINEMATIC_EASE,
        onComplete: () => completeIntro(),
      });
    } else {
      completeIntro();
    }
  }, [completeIntro, introDone, setNavBrandReady, setRevealSiteContent]);

  // Lock background scrolling strictly during the intro without layout shift.
  useIsomorphicLayoutEffect(() => {
    if (introDone) return undefined;
    const html = document.documentElement;
    const body = document.body;
    const prevHtmlOverflow = html.style.overflow;
    const prevBodyOverflow = body.style.overflow;
    html.style.overflow = 'hidden';
    body.style.overflow = 'hidden';

    return () => {
      html.style.overflow = prevHtmlOverflow;
      body.style.overflow = prevBodyOverflow;
    };
  }, [introDone]);

  // Keyboard shortcut (Escape / Enter / Space) also skips cleanly
  useEffect(() => {
    if (introDone) return undefined;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' || event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        handleSkipIntro();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleSkipIntro, introDone]);

  useEffect(() => {
    if (introDone) return undefined;

    let cancelled = false;
    const safetyTimer = window.setTimeout(() => {
      if (!cancelled && !skippedRef.current) {
        completeIntro();
      }
    }, 9200);

    (async () => {
      try {
        const gsapModule = await import('gsap');
        if (cancelled || skippedRef.current) return;
        const gsap = gsapModule.gsap ?? gsapModule.default;
        gsapRef.current = gsap;

        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const overlay = overlayRef.current;
        const backdrop = backdropRef.current;
        const aura = auraRef.current;
        const sheen = sheenRef.current;
        const brand = brandRef.current;
        const logoWrap = logoWrapRef.current;
        const textWrap = textWrapRef.current;
        const primaryWord = primaryWordRef.current;
        const subtitleWord = subtitleWordRef.current;
        const skipHint = skipHintRef.current;

        if (!overlay || !backdrop || !brand || !logoWrap || !textWrap) {
          completeIntro();
          return;
        }

        if (document.fonts?.ready) {
          await Promise.race([
            document.fonts.ready,
            new Promise((resolve) => window.setTimeout(resolve, 400)),
          ]);
        }
        if (cancelled || skippedRef.current) return;

        // Shortened, gentle fade transition when user prefers reduced motion
        if (reduced) {
          setRevealSiteContent(true);
          setNavBrandReady(true);
          const tl = gsap.timeline({
            onComplete: () => {
              if (!cancelled && !skippedRef.current) completeIntro();
            },
          });
          tlRef.current = tl;
          gsap.set([logoWrap, textWrap], { opacity: 0, y: 0, scale: 1 });
          tl.to([logoWrap, textWrap], { opacity: 1, duration: 0.35, ease: 'power1.out' })
            .to(overlay, { opacity: 0, duration: 0.45, delay: 0.25, ease: 'power1.out' });
          return;
        }

        const compactMobile = window.innerWidth < 440;

        // Initial centered intro composition
        gsap.set(backdrop, { opacity: 1 });
        gsap.set(aura, { opacity: 0, scale: 0.86 });
        gsap.set(sheen, { xPercent: -135, opacity: 0 });
        gsap.set(logoWrap, { opacity: 0, scale: 0.78, y: 12, transformOrigin: 'center center' });
        gsap.set(textWrap, { opacity: 0, y: 18 });
        if (skipHint) gsap.set(skipHint, { opacity: 0, y: 6 });

        const tl = gsap.timeline({
          onComplete: () => {
            if (!cancelled && !skippedRef.current) completeIntro();
          },
        });
        tlRef.current = tl;

        // -------------------------------------------------------------
        // PHASE 1 (0.0s -> 2.0s): Smooth Emergence on Asian Pear #F2F0DE
        // -------------------------------------------------------------
        tl.to(
          logoWrap,
          {
            opacity: 1,
            scale: 1,
            y: 0,
            duration: 1.45,
            ease: CINEMATIC_EASE,
          },
          0,
        )
          .to(
            textWrap,
            {
              opacity: 1,
              y: 0,
              duration: 1.35,
              ease: CINEMATIC_EASE,
            },
            0.55,
          )
          .to(
            aura,
            {
              opacity: 0.52,
              scale: 1,
              duration: 1.6,
              ease: CINEMATIC_EASE,
            },
            0.4,
          );

        if (skipHint) {
          tl.to(
            skipHint,
            {
              opacity: 0.5,
              y: 0,
              duration: 0.8,
              ease: CINEMATIC_EASE,
            },
            0.9,
          );
        }

        // -------------------------------------------------------------
        // PHASE 2 (2.0s -> 5.0s): Logo Reveal & Subtle Studio Depth
        // -------------------------------------------------------------
        tl.to(
          aura,
          {
            opacity: 0.7,
            scale: 1.07,
            duration: 1.6,
            ease: 'sine.inOut',
          },
          2.0,
        )
          .to(
            aura,
            {
              opacity: 0.4,
              scale: 1,
              duration: 1.4,
              ease: 'sine.inOut',
            },
            3.6,
          )
          .fromTo(
            sheen,
            { xPercent: -135, opacity: 0 },
            {
              xPercent: 145,
              opacity: 0.65,
              duration: 1.7,
              ease: 'power2.inOut',
            },
            2.35,
          )
          .to(
            sheen,
            {
              opacity: 0,
              duration: 0.35,
            },
            3.9,
          );

        // -------------------------------------------------------------
        // PHASE 3 (5.0s -> 7.86s): Unified Travel to Exact Navbar Brand
        // -------------------------------------------------------------
        if (skipHint) {
          tl.to(
            skipHint,
            {
              opacity: 0,
              duration: 0.45,
              ease: CINEMATIC_EASE,
            },
            4.85,
          );
        }

        tl.add(() => {
          if (skippedRef.current) return;
          setRevealSiteContent(true);

          const navLogo = document.querySelector<HTMLElement>('[data-nav-logo]');
          const navPrimary = document.querySelector<HTMLElement>('[data-nav-primary]');
          if (!navLogo) return;

          if (!compactMobile) {
            const brandRect = brand.getBoundingClientRect();
            const startLogoRect = logoWrap.getBoundingClientRect();
            const targetLogoRect = navLogo.getBoundingClientRect();

            const ox = startLogoRect.left - brandRect.left + startLogoRect.width / 2;
            const oy = startLogoRect.top - brandRect.top + startLogoRect.height / 2;

            const startCenterX = startLogoRect.left + startLogoRect.width / 2;
            const startCenterY = startLogoRect.top + startLogoRect.height / 2;
            const targetCenterX = targetLogoRect.left + targetLogoRect.width / 2;
            const targetCenterY = targetLogoRect.top + targetLogoRect.height / 2;

            const endScale = targetLogoRect.width / startLogoRect.width;

            gsap.set(brand, { transformOrigin: `${ox}px ${oy}px` });
            gsap.to(brand, {
              x: targetCenterX - startCenterX,
              y: targetCenterY - startCenterY,
              scale: endScale,
              duration: 2.75,
              ease: CINEMATIC_EASE,
            });
          } else {
            const logoRect = logoWrap.getBoundingClientRect();
            const navLogoRect = navLogo.getBoundingClientRect();
            const primaryRect = primaryWord?.getBoundingClientRect();
            const navPrimaryRect = navPrimary?.getBoundingClientRect();

            const logoScale = navLogoRect.width / logoRect.width;
            gsap.set(logoWrap, { transformOrigin: 'center center' });
            gsap.to(logoWrap, {
              x: navLogoRect.left + navLogoRect.width / 2 - (logoRect.left + logoRect.width / 2),
              y: navLogoRect.top + navLogoRect.height / 2 - (logoRect.top + logoRect.height / 2),
              scale: logoScale,
              duration: 2.75,
              ease: CINEMATIC_EASE,
            });

            if (subtitleWord) {
              gsap.to(subtitleWord, {
                opacity: 0,
                width: 0,
                marginLeft: 0,
                duration: 0.8,
                ease: CINEMATIC_EASE,
              });
            }

            if (primaryWord && primaryRect && navPrimaryRect && navPrimaryRect.width > 0) {
              const textScale = navPrimaryRect.height / primaryRect.height;
              gsap.set(textWrap, { transformOrigin: 'top left' });
              gsap.to(textWrap, {
                x: navPrimaryRect.left - primaryRect.left,
                y: navPrimaryRect.top - primaryRect.top,
                scale: textScale,
                duration: 2.75,
                ease: CINEMATIC_EASE,
              });
            } else {
              gsap.to(textWrap, { opacity: 0, duration: 0.9, ease: CINEMATIC_EASE });
            }
          }
        }, 5.0)
          .to(
            logoWrap,
            {
              boxShadow: '0 0 0 0 rgba(8,31,92,0)',
              duration: 1.0,
              ease: CINEMATIC_EASE,
            },
            5.0,
          )
          .to(
            aura,
            {
              opacity: 0,
              scale: 0.72,
              duration: 1.1,
              ease: CINEMATIC_EASE,
            },
            5.0,
          )
          .to(
            backdrop,
            {
              opacity: 0,
              duration: 2.3,
              ease: CINEMATIC_EASE,
            },
            5.15,
          );

        if (isLightTopNavbar) {
          tl.to(
            textWrap,
            {
              color: '#F2F0DE',
              duration: 1.8,
              ease: CINEMATIC_EASE,
            },
            5.55,
          );
        }

        // Seamless two-step handoff at destination
        tl.add(() => {
          if (!skippedRef.current) setNavBrandReady(true);
        }, 7.8)
          .to(
            brand,
            {
              opacity: 0,
              duration: 0.16,
              ease: 'none',
            },
            7.84,
          );
      } catch {
        completeIntro();
      }
    })();

    return () => {
      cancelled = true;
      window.clearTimeout(safetyTimer);
      tlRef.current?.kill();
    };
  }, [completeIntro, introDone, isLightTopNavbar, setNavBrandReady, setRevealSiteContent]);

  if (introDone) return null;

  return (
    <div
      ref={overlayRef}
      role="button"
      tabIndex={0}
      aria-label="Liya's Animal & Bird Clinic intro — click anywhere to skip"
      onClick={handleSkipIntro}
      className="cinematic-intro-layer pointer-events-auto fixed inset-0 z-[100] cursor-pointer select-none overflow-hidden touch-none focus:outline-none"
    >
      {/* Asian Pear clean studio canvas */}
      <div ref={backdropRef} className="absolute inset-0 bg-pear">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(65%_55%_at_50%_48%,rgba(208,227,255,0.42)_0%,rgba(242,240,222,0)_72%)]"
        />
      </div>

      {/* Unified brand lockup matching exact Navbar line-heights, gaps, and 2x/2.5x proportions */}
      <div className="relative flex h-full w-full items-center justify-center px-4">
        <div
          ref={auraRef}
          aria-hidden="true"
          className="pointer-events-none absolute h-56 w-56 rounded-full bg-dawn/70 blur-3xl sm:h-72 sm:w-72"
        />

        <div
          ref={brandRef}
          className="relative flex flex-col items-center justify-center gap-3 text-center will-change-transform min-[440px]:flex-row min-[440px]:gap-4 min-[440px]:text-left sm:gap-[25px]"
        >
          {/* Official clinic logo asset */}
          <div
            ref={logoWrapRef}
            className="relative h-16 w-16 shrink-0 overflow-hidden rounded-[0.95rem] shadow-[0_18px_40px_-14px_rgba(8,31,92,0.28)] min-[440px]:h-14 min-[440px]:w-14 min-[440px]:rounded-[0.9rem] sm:h-20 sm:w-20 sm:rounded-[1.125rem]"
          >
            <img
              src="/images/liyas-animal-bird-clinic-logo.png"
              width={512}
              height={512}
              alt="Liya's Animal and Bird Clinic logo"
              decoding="sync"
              className="block h-full w-full object-contain"
              {...({ fetchpriority: 'high' } as Record<string, string>)}
            />
            <div
              ref={sheenRef}
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-dawn-100/55 to-transparent"
            />
          </div>

          {/* Exact navbar typography scaled 2x / 2.5x cleanly with identical leading-[1.2] */}
          <div
            ref={textWrapRef}
            className="flex flex-col items-center font-editorial text-[1.9rem] font-semibold leading-[1.2] tracking-[-0.01em] text-midnight min-[440px]:flex-row min-[440px]:items-baseline min-[440px]:whitespace-nowrap min-[440px]:text-[1.8rem] sm:text-[2.55rem]"
          >
            <span ref={primaryWordRef} className="inline-block leading-[1.2]">
              Liya&rsquo;s
            </span>
            <span
              ref={subtitleWordRef}
              className="mt-1.5 inline-block overflow-hidden whitespace-nowrap font-body text-[0.95rem] font-bold leading-[1.2] tracking-[0.02em] opacity-75 min-[440px]:ml-[0.23em] min-[440px]:mt-0 min-[440px]:text-[1.36rem] sm:text-[1.9rem] xl:text-[2rem]"
            >
              Animal &amp; Bird Clinic
            </span>
          </div>
        </div>

        <p
          ref={skipHintRef}
          className="pointer-events-none absolute inset-x-0 bottom-7 text-center text-[0.68rem] font-extrabold uppercase tracking-[0.2em] text-midnight/55 sm:bottom-9"
        >
          Click anywhere to skip
        </p>
      </div>
    </div>
  );
}
