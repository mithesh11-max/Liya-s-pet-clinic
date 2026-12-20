import { useEffect, useRef, useState } from 'react';

interface PawRipple {
  id: number;
  x: number;
  y: number;
  tilt: number;
}

const MAX_RIPPLES = 5;
const DURATION_MS = 460;

/**
 * Minimal click feedback matching the 44×44 paw cursor:
 * a soft expanding ring and subtle paw press stamp at the exact click point.
 * Fine pointers only; disabled automatically for touch and reduced motion.
 */
export function PawClickEffect() {
  const [ripples, setRipples] = useState<PawRipple[]>([]);
  const timersRef = useRef<number[]>([]);
  const counterRef = useRef(0);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reduce) return undefined;

    const onPointerDown = (event: PointerEvent) => {
      if (event.pointerType === 'touch' || event.button !== 0) return;
      counterRef.current += 1;
      const id = counterRef.current;
      const tilt = ((counterRef.current % 3) - 1) * 9;
      const next: PawRipple = { id, x: event.clientX, y: event.clientY, tilt };

      setRipples((prev) => [...prev.slice(-(MAX_RIPPLES - 1)), next]);

      const timer = window.setTimeout(() => {
        setRipples((prev) => prev.filter((item) => item.id !== id));
        timersRef.current = timersRef.current.filter((t) => t !== timer);
      }, DURATION_MS);
      timersRef.current.push(timer);
    };

    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    return () => {
      window.removeEventListener('pointerdown', onPointerDown);
      timersRef.current.forEach((timer) => window.clearTimeout(timer));
      timersRef.current = [];
    };
  }, []);

  if (ripples.length === 0) return null;

  return (
    <div aria-hidden="true" className="paw-click-layer pointer-events-none fixed inset-0 z-[999] overflow-hidden">
      {ripples.map((item) => (
        <span
          key={item.id}
          className="pointer-events-none fixed left-0 top-0"
          style={{
            transform: `translate3d(${item.x}px, ${item.y}px, 0)`,
          }}
        >
          <span className="paw-click-ring block" />
          <img
            src="/images/paw-cursor.png"
            width={44}
            height={44}
            alt=""
            className="paw-click-stamp block"
            style={{ ['--click-tilt' as string]: `${item.tilt}deg` }}
          />
        </span>
      ))}
    </div>
  );
}
