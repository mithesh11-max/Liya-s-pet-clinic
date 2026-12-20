import { useEffect, useLayoutEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

function instantScrollTo(top: number) {
  const html = document.documentElement;
  const prevBehavior = html.style.scrollBehavior;
  html.style.scrollBehavior = 'auto';
  window.scrollTo({ top, left: 0, behavior: 'instant' as ScrollBehavior });
  if (top === 0) {
    html.scrollTop = 0;
    document.body.scrollTop = 0;
  }
  html.style.scrollBehavior = prevBehavior;
}

export function ScrollManager() {
  const { pathname, hash, key } = useLocation();
  const prevPathnameRef = useRef<string | null>(null);

  useEffect(() => {
    if (typeof window !== 'undefined' && 'scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
  }, []);

  useIsomorphicLayoutEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isInitialOrCrossPage = prevPathnameRef.current === null || prevPathnameRef.current !== pathname;
    prevPathnameRef.current = pathname;

    const isPatientsTarget = pathname === '/' && hash === '#patients';
    const allowInPageHash = !isInitialOrCrossPage && Boolean(hash);

    if (isPatientsTarget || allowInPageHash) {
      const id = decodeURIComponent(hash.replace(/^#/, ''));
      const instant = isInitialOrCrossPage || reduce;

      const scrollToTarget = (): boolean => {
        const target = document.getElementById(id);
        if (!target) return false;
        const rect = target.getBoundingClientRect();
        const top = Math.max(0, window.scrollY + rect.top - 72);
        if (instant) {
          instantScrollTo(top);
        } else {
          window.scrollTo({ top, left: 0, behavior: 'smooth' });
        }
        return true;
      };

      const matchedNow = scrollToTarget();
      if (!matchedNow) {
        let attempts = 0;
        let rafId = 0;
        const tryScroll = () => {
          attempts += 1;
          if (scrollToTarget() || attempts >= 20) return;
          rafId = window.requestAnimationFrame(tryScroll);
        };
        rafId = window.requestAnimationFrame(tryScroll);
        return () => window.cancelAnimationFrame(rafId);
      }

      if (instant) {
        const rafId = window.requestAnimationFrame(() => {
          scrollToTarget();
        });
        return () => window.cancelAnimationFrame(rafId);
      }

      return undefined;
    }

    instantScrollTo(0);
    const rafId = window.requestAnimationFrame(() => {
      instantScrollTo(0);
    });
    return () => window.cancelAnimationFrame(rafId);
  }, [pathname, hash, key]);

  return null;
}
