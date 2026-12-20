import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useIntro } from './IntroContext';
import { cn } from '../../lib/utils';

const EASE_LUXURY = 'cubic-bezier(0.22, 1, 0.36, 1)';

interface FlipGeometry {
  targetLeft: number;
  targetTop: number;
  targetHeight: number;
  isNarrowMobile: boolean;
  centerTx: number;
  centerTy: number;
  centerScale: number;
  logoOnlyShiftX: number;
}

const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

export function CinematicIntro() {
  const { stage, getNavTargets } = useIntro();
  const lockupRef = useRef<HTMLDivElement | null>(null);
  const logoSpanRef = useRef<HTMLSpanElement | null>(null);
  const [geom, setGeom] = useState<FlipGeometry | null>(null);
  const [isNarrowScreen, setIsNarrowScreen] = useState(false);

  const measureGeometry = () => {
    const { logoMark } = getNavTargets();
    const lockup = lockupRef.current;
    const logoSpan = logoSpanRef.current;
    if (!logoMark || !lockup || !logoSpan) return;

    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const narrow = vw < 440;
    setIsNarrowScreen(narrow);

    const targetRect = logoMark.getBoundingClientRect();
    if (targetRect.width === 0 || targetRect.height === 0) return;

    const lockupWidth = lockup.offsetWidth;
    const logoWidth = logoSpan.offsetWidth;
    const targetHeight = targetRect.height;

    // Fit nicely on every phone while keeping ~2.25x editorial center scale on desktop
    const desiredScale = vw < 640 ? 1.55 : 2.35;
    const maxSafeScale = Math.max(1.05, (vw - 36) / Math.max(1, lockupWidth));
    const centerScale = Math.min(desiredScale, maxSafeScale);

    // transformOrigin: 'left center' sits at (targetRect.left, targetRect.top + targetHeight / 2)
    const originX = targetRect.left;
    const originY = targetRect.top + targetHeight / 2;

    const centerTx = vw / 2 - originX - (lockupWidth * centerScale) / 2;
    const centerTy = vh / 2 - originY;
    const logoOnlyShiftX = vw / 2 - originX - (logoWidth * centerScale) / 2;

    setGeom({
      targetLeft: targetRect.left,
      targetTop: targetRect.top,
      targetHeight,
      isNarrowMobile: narrow,
      centerTx,
      centerTy,
      centerScale,
      logoOnlyShiftX,
    });
  };

  useIsomorphicLayoutEffect(() => {
    if (stage === 'done') return undefined;

    // Delay one microtask/frame if refs just mounted, plus keep updated on resize until travel begins
    measureGeometry();
    const raf = window.requestAnimationFrame(measureGeometry);
    const onResize = () => {
      if (stage === 'opening' || stage === 'logo' || stage === 'name') {
        measureGeometry();
      }
    };
    window.addEventListener('resize', onResize, { passive: true });
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (stage === 'opening' || stage === 'logo' || stage === 'name') {
          measureGeometry();
        }
      });
    }

    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
    };
  }, [stage]);

  if (stage === 'done') return null;

  const isReduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const isOpening = stage === 'opening';
  const isLogoOnly = stage === 'opening' || stage === 'logo';
  const isNameShown = stage === 'name' || stage === 'travel' || stage === 'handoff';
  const isTraveling = stage === 'travel' || stage === 'handoff';
  const isHandoff = stage === 'handoff';

  const veilOpacity = isReduced ? 0 : isTraveling ? 0 : 1;

  // Compute lockup transform at each stage
  let lockupTransform = 'translate3d(0px, 0px, 0px) scale(1)';
  if (geom) {
    if (isOpening) {
      lockupTransform = `translate3d(${geom.logoOnlyShiftX}px, ${geom.centerTy}px, 0px) scale(${geom.centerScale * 0.85})`;
    } else if (stage === 'logo') {
      lockupTransform = `translate3d(${geom.logoOnlyShiftX}px, ${geom.centerTy}px, 0px) scale(${geom.centerScale})`;
    } else if (stage === 'name') {
      lockupTransform = `translate3d(${geom.centerTx}px, ${geom.centerTy}px, 0px) scale(${geom.centerScale})`;
    } else {
      lockupTransform = 'translate3d(0px, 0px, 0px) scale(1)';
    }
  } else {
    // Initial SSR / pre-measurement fallback centered strictly in #F2F0DE
    lockupTransform = 'translate3d(-50%, -50%, 0px) scale(1.7)';
  }

  return (
    <div
      aria-hidden="true"
      className={cn(
        'loader-screen pointer-events-auto fixed inset-0 z-[100] select-none',
        isHandoff && 'pointer-events-none',
      )}
    >
      {/* Clean Asian Pear #F2F0DE full-screen backdrop that opens during 2.3s–3.45s */}
      <div
        className="absolute inset-0 bg-pear"
        style={{
          opacity: veilOpacity,
          transition: isReduced
            ? `opacity 400ms ${EASE_LUXURY}`
            : `opacity 1150ms ${EASE_LUXURY}`,
        }}
      />

      {/* Exact FLIP Lockup matching Navbar logo & typography */}
      <div
        ref={lockupRef}
        className="fixed flex items-center gap-2 sm:gap-2.5 will-change-transform"
        style={{
          left: geom ? `${geom.targetLeft}px` : '50%',
          top: geom ? `${geom.targetTop}px` : '50%',
          height: geom ? `${geom.targetHeight}px` : undefined,
          transformOrigin: geom ? 'left center' : 'center center',
          transform: lockupTransform,
          opacity: isReduced ? 0 : isHandoff ? 0 : 1,
          transition:
            stage === 'opening'
              ? 'none'
              : stage === 'travel'
                ? `transform 1400ms ${EASE_LUXURY}, opacity 300ms ${EASE_LUXURY}`
                : stage === 'handoff'
                  ? `transform 1400ms ${EASE_LUXURY}, opacity 280ms ${EASE_LUXURY}`
                  : isLogoOnly || stage === 'name'
                    ? `transform 1150ms ${EASE_LUXURY}, opacity 500ms ${EASE_LUXURY}`
                    : undefined,
        }}
      >
        {/* Actual Clinic Logo PNG (0.0s–1.8s smooth fade + 85% -> 100% reveal) */}
        <span
          ref={logoSpanRef}
          className="block h-7 w-7 shrink-0 overflow-hidden rounded-[0.45rem] sm:h-8 sm:w-8"
          style={{
            opacity: isOpening ? 0 : 1,
            transition: `opacity 600ms ${EASE_LUXURY}`,
          }}
        >
          <img
            src="/images/liyas-animal-bird-clinic-logo.png"
            width={512}
            height={512}
            alt=""
            decoding="sync"
            className="block h-full w-full object-contain"
          />
        </span>

        {/* Clinic Name Reveal (1.2s–2.3s fade + slight upward slide, matches navbar typography) */}
        <span
          className="whitespace-nowrap font-editorial text-[0.9rem] font-semibold tracking-[-0.01em] text-midnight sm:text-[1.02rem]"
          style={{
            opacity: isNameShown ? 1 : 0,
            transform: isNameShown ? 'translate3d(0, 0, 0)' : 'translate3d(0, 6px, 0)',
            transition: `opacity 780ms ${EASE_LUXURY}, transform 780ms ${EASE_LUXURY}`,
          }}
        >
          Liya&rsquo;s{' '}
          <span
            className="font-body text-[0.68rem] font-bold tracking-[0.02em] opacity-75 sm:text-[0.76rem] xl:text-[0.8rem]"
            style={{
              // On very narrow <440px phones where mobile navbar hides the subtitle, fade subtitle cleanly during travel
              opacity:
                isTraveling && isNarrowScreen
                  ? 0
                  : isHandoff
                    ? 0
                    : 0.75,
              transition: `opacity 240ms ${EASE_LUXURY}`,
            }}
          >
            Animal and Bird Clinic
          </span>
        </span>
      </div>
    </div>
  );
}
