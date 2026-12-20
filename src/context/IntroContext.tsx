import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useState,
  type ReactNode,
} from 'react';

const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

interface IntroContextValue {
  /** True while the cinematic intro overlay is actively covering / transitioning. */
  introActive: boolean;
  /** True once the intro has completely unmounted after handoff. */
  introDone: boolean;
  /** True once the real navbar brand is visible at opacity 1 (before intro unmounts for zero-blink handoff). */
  navBrandReady: boolean;
  /** True when underlying hero / page entrance animations may begin revealing (~5.0s). */
  revealSiteContent: boolean;
  setRevealSiteContent: (ready: boolean) => void;
  setNavBrandReady: (ready: boolean) => void;
  completeIntro: () => void;
}

const IntroContext = createContext<IntroContextValue>({
  introActive: false,
  introDone: true,
  navBrandReady: true,
  revealSiteContent: true,
  setRevealSiteContent: () => {},
  setNavBrandReady: () => {},
  completeIntro: () => {},
});

export function IntroProvider({ children }: { children: ReactNode }) {
  const [introDone, setIntroDone] = useState<boolean>(false);
  const [navBrandReady, setNavBrandReady] = useState<boolean>(false);
  const [revealSiteContent, setRevealSiteContent] = useState<boolean>(false);

  // Skip the 8s intro synchronously if deep-linking directly to Emergency Care triage.
  useIsomorphicLayoutEffect(() => {
    if (window.location.search.includes('service=emergency')) {
      setRevealSiteContent(true);
      setNavBrandReady(true);
      setIntroDone(true);
    }
  }, []);

  const completeIntro = useCallback(() => {
    setRevealSiteContent(true);
    setNavBrandReady(true);
    setIntroDone(true);
  }, []);

  return (
    <IntroContext.Provider
      value={{
        introActive: !introDone,
        introDone,
        navBrandReady,
        revealSiteContent,
        setRevealSiteContent,
        setNavBrandReady,
        completeIntro,
      }}
    >
      {children}
    </IntroContext.Provider>
  );
}

export function useIntro() {
  return useContext(IntroContext);
}
