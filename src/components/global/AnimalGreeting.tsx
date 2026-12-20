import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { PetVisual } from '../ui/PetPhoto';
import { Icon } from '../ui/Icon';
import { whatsappUrl } from '../../data/site';
import { bouncySpring, easeSoft } from '../../lib/motion';

const SESSION_KEY = 'liyas:greeting-seen';
const SHOW_DELAY = 2300;
const AUTO_HIDE = 10500;

/**
 * Small once-per-session hello from a clay puppy. Sits bottom-left on phones
 * and tablets (clear of the floating WhatsApp button on the right) and moves
 * to the free bottom-right corner on desktop so it never covers the hero CTAs.
 */
export function AnimalGreeting() {
  const [open, setOpen] = useState(false);
  const hideTimer = useRef<number | null>(null);
  const showTimer = useRef<number | null>(null);

  useEffect(() => {
    try {
      if (window.sessionStorage.getItem(SESSION_KEY) === '1') return undefined;
    } catch {
      return undefined;
    }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    showTimer.current = window.setTimeout(() => {
      setOpen(true);
      try {
        window.sessionStorage.setItem(SESSION_KEY, '1');
      } catch {
        /* ignore */
      }
      hideTimer.current = window.setTimeout(() => setOpen(false), AUTO_HIDE);
    }, SHOW_DELAY);

    return () => {
      if (showTimer.current) window.clearTimeout(showTimer.current);
      if (hideTimer.current) window.clearTimeout(hideTimer.current);
    };
  }, []);

  const dismiss = () => {
    setOpen(false);
    if (hideTimer.current) window.clearTimeout(hideTimer.current);
  };

  return (
    <AnimatePresence>
      {open ? (
        <motion.aside
          initial={{ opacity: 0, y: 26, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 18, scale: 0.94 }}
          transition={bouncySpring}
          aria-label="Greeting from Liya's Animal & Bird Clinic"
          className="fixed bottom-[5.75rem] left-3 right-3 z-[55] sm:bottom-6 sm:left-6 sm:right-auto sm:w-[20.5rem] lg:left-auto lg:right-6"
        >
          <div className="clay-card-solid relative flex items-end gap-2.5 rounded-[1.75rem] p-3 pr-9 shadow-clay-lg">
            <button
              type="button"
              onClick={dismiss}
              aria-label="Dismiss greeting"
              className="absolute right-2.5 top-2.5 inline-flex h-7 w-7 items-center justify-center rounded-full bg-midnight/8 text-midnight/60 transition-colors hover:bg-midnight hover:text-pear"
            >
              <Icon name="X" size={14} strokeWidth={2.8} />
            </button>

            <div className="relative -mt-8 h-[4.6rem] w-[4.6rem] shrink-0 overflow-hidden rounded-[1.4rem] border-2 border-white bg-dawn shadow-clay-sm">
              <div className="flex h-full w-full items-end justify-center pt-1">
                <PetVisual character="goldenPuppy" decorative />
              </div>
            </div>

            <div className="min-w-0 flex-1 pb-0.5">
              <p className="font-display text-[0.98rem] font-extrabold leading-tight text-midnight">
                Hey there, pet parent! <span className="text-logo">♡</span>
              </p>
              <p className="mt-0.5 text-[0.78rem] font-semibold leading-snug text-midnight/65">
                Need a paw? We&rsquo;re one message away.
              </p>
              <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.76rem] font-extrabold">
                <a
                  href={whatsappUrl("Hello Liya's Animal & Bird Clinic! I'd like to book an appointment for my pet.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1 text-midnight underline decoration-dawn-400 decoration-2 underline-offset-4 transition-colors hover:text-logo"
                >
                  Chat on WhatsApp
                  <Icon
                    name="ArrowRight"
                    size={13}
                    strokeWidth={2.8}
                    className="transition-transform duration-300 group-hover:translate-x-0.5"
                  />
                </a>
                <Link
                  to="/contact"
                  onClick={dismiss}
                  className="inline-flex items-center gap-1 text-midnight/55 underline decoration-midnight/15 decoration-2 underline-offset-4 transition-colors hover:text-midnight"
                >
                  Clinic hours
                </Link>
              </div>
            </div>
          </div>
        </motion.aside>
      ) : null}
    </AnimatePresence>
  );
}

/** Tiny helper so the greeting can be delayed near page transitions if needed. */
export const greetingEase = easeSoft;
