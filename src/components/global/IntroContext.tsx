import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { useLocation } from 'react-router-dom';

export type IntroStage = 'opening' | 'logo' | 'name' | 'travel' | 'handoff' | 'done';

interface IntroContextValue {
  stage: IntroStage;
  introActive: boolean;
  heroCanAnimate: boolean;
  navLinksVisible: boolean;
  navBrandVisible: boolean;
  setLogoMarkRef: (el: HTMLElement | null) => void;
  setBrandLinkRef: (el: HTMLElement | null) => void;
  getNavTargets: () => {
    logoMark: HTMLElement | null;
    brandLink: HTMLElement | null;
  };
  completeIntro: () => void;
}

const IntroContext = createContext<IntroContextValue | null>(null);

const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

export function IntroProvider({ children }: { children: ReactNode }) {
  const location = useLocation();
  const initialShouldPlay = location.pathname === '/' && location.hash !== '#patients';

  const [stage, setStage] = useState<IntroStage>(initialShouldPlay ? 'opening' : 'done');
  const [navLinksVisible, setNavLinksVisible] = useState(!initialShouldPlay);
  const [navBrandVisible, setNavBrandVisible] = useState(!initialShouldPlay);
  const [heroCanAnimate, setHeroCanAnimate] = useState(!initialShouldPlay);

  const logoMarkElRef = useRef<HTMLElement | null>(null);
  const brandLinkElRef = useRef<HTMLElement | null>(null);

  const setLogoMarkRef = useCallback((el: HTMLElement | null) => {
    logoMarkElRef.current = el;
  }, []);

  const setBrandLinkRef = useCallback((el: HTMLElement | null) => {
    brandLinkElRef.current = el;
  }, []);

  const getNavTargets = useCallback(
    () => ({
      logoMark: logoMarkElRef.current,
      brandLink: brandLinkElRef.current,
    }),
    [],
  );

  const completeIntro = useCallback(() => {
    setNavLinksVisible(true);
    setNavBrandVisible(true);
    setHeroCanAnimate(true);
    setStage('done');
  }, []);

  // Prevent scroll during the intro and restore immediately when finished
  useIsomorphicLayoutEffect(() => {
    if (stage === 'done') return undefined;

    const html = document.documentElement;
    const body = document.body;
    const prevHtmlOverflow = html.style.overflow;
    const prevBodyOverflow = body.style.overflow;

    html.style.overflow = 'hidden';
    body.style.overflow = 'hidden';
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });

    return () => {
      html.style.overflow = prevHtmlOverflow;
      body.style.overflow = prevBodyOverflow;
    };
  }, [stage]);

  // Preload official logo & hero image immediately and orchestrate the 4.0s timeline
  useEffect(() => {
    if (!initialShouldPlay) return undefined;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Preload hero image cleanly in background so reveal has zero unloaded visuals
    const heroImg = new Image();
    heroImg.src = '/images/intro/dog.webp';

    if (reduced) {
      setNavLinksVisible(true);
      setNavBrandVisible(true);
      setHeroCanAnimate(true);
      const tReduced = window.setTimeout(() => setStage('done'), 420);
      return () => window.clearTimeout(tReduced);
    }

    const timers: number[] = [];

    // 0.08s: ensure first frame paints before scaling from 0.85 -> 1.00
    timers.push(window.setTimeout(() => setStage('logo'), 60));

    // 1.20s: reveal "Liya's Animal and Bird Clinic" alongside logo
    timers.push(window.setTimeout(() => setStage('name'), 1200));

    // 2.28s: trigger coordinated Hero entrance behind lifting veil
    timers.push(window.setTimeout(() => setHeroCanAnimate(true), 2280));

    // 2.30s: FLIP travel from screen center to exact navbar top-left coordinates
    timers.push(window.setTimeout(() => setStage('travel'), 2300));

    // 2.60s: fade in non-brand navbar links & CTAs while background reveals
    timers.push(window.setTimeout(() => setNavLinksVisible(true), 2600));

    // 3.70s: crossfade landed intro lockup into actual mounted navbar brand
    timers.push(
      window.setTimeout(() => {
        setNavBrandVisible(true);
        setStage('handoff');
      }, 3700),
    );

    // 4.00s: finish cleanly & restore scrolling
    timers.push(window.setTimeout(() => setStage('done'), 4000));

    return () => {
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, [initialShouldPlay]);

  const value = useMemo<IntroContextValue>(
    () => ({
      stage,
      introActive: stage !== 'done',
      heroCanAnimate,
      navLinksVisible,
      navBrandVisible,
      setLogoMarkRef,
      setBrandLinkRef,
      getNavTargets,
      completeIntro,
    }),
    [stage, heroCanAnimate, navLinksVisible, navBrandVisible, setLogoMarkRef, setBrandLinkRef, getNavTargets, completeIntro],
  );

  return <IntroContext.Provider value={value}>{children}</IntroContext.Provider>;
}

export function useIntro() {
  const ctx = useContext(IntroContext);
  if (!ctx) {
    return {
      stage: 'done' as IntroStage,
      introActive: false,
      heroCanAnimate: true,
      navLinksVisible: true,
      navBrandVisible: true,
      setLogoMarkRef: () => {},
      setBrandLinkRef: () => {},
      getNavTargets: () => ({ logoMark: null, brandLink: null }),
      completeIntro: () => {},
    };
  }
  return ctx;
}
