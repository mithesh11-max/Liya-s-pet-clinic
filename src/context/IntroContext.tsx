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
  /** True once the intro has handed off to the real navbar brand cleanly. */
  introDone: boolean;
  /** True when underlying hero / page entrance animations may begin revealing (at ~5.0s or immediately if skipped). */
  revealSiteContent: boolean;
  setRevealSiteContent: (ready: boolean) => void;
  completeIntro: () => void;
}

const IntroContext = createContext<IntroContextValue>({
  introActive: false,
  introDone: true,
  revealSiteContent: true,
  setRevealSiteContent: () => {},
  completeIntro: () => {},
});

export function IntroProvider({ children }: { children: ReactNode }) {
  const [introDone, setIntroDone] = useState<boolean>(false);
  const [revealSiteContent, setRevealSiteContent] = useState<boolean>(false);

  // Skip the 8s intro synchronously if deep-linking directly to Emergency Care triage.
  useIsomorphicLayoutEffect(() => {
    if (window.location.search.includes('service=emergency')) {
      setRevealSiteContent(true);
      setIntroDone(true);
    }
  }, []);

  const completeIntro = useCallback(() => {
    setRevealSiteContent(true);
    setIntroDone(true);
  }, []);

  return (
    <IntroContext.Provider
      value={{
        introActive: !introDone,
        introDone,
        revealSiteContent,
        setRevealSiteContent,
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
