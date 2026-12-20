import { motion } from 'framer-motion';
import { Icon } from '../ui/Icon';
import { site } from '../../data/site';
import { bouncySpring } from '../../lib/motion';

/**
 * Floating Call + WhatsApp action dock visible on every page across desktop and mobile.
 * Positioned clear of the Hero bottom-right corner text and the mid-right chapter rail.
 */
export function MobileWhatsAppCta() {
  return (
    <div
      aria-label="Quick clinic contact"
      className="fixed bottom-20 right-3 z-40 flex flex-col items-center gap-2 sm:bottom-24 sm:right-6 sm:gap-2.5"
    >
      {/* Call button */}
      <motion.a
        href={site.phonePrimaryHref}
        aria-label={`Call Liya's Animal & Bird Clinic at ${site.phonePrimary}`}
        title={`Call ${site.phonePrimary}`}
        whileHover={{ scale: 1.08, y: -2 }}
        whileTap={{ scale: 0.92, y: 1 }}
        transition={bouncySpring}
        className="flex h-10 w-10 items-center justify-center rounded-full border border-midnight/15 bg-pear text-midnight shadow-[0_6px_18px_-6px_rgba(8,31,92,0.45)] transition-colors hover:bg-dawn-100 sm:h-12 sm:w-12"
      >
        <Icon name="Phone" size={18} strokeWidth={2.3} />
      </motion.a>

      {/* WhatsApp button */}
      <div className="relative">
        <span
          aria-hidden="true"
          className="pulse-ring absolute inset-0 rounded-full bg-dawn-400/70"
        />
        <motion.a
          href={site.whatsappBase}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp Liya's Animal & Bird Clinic"
          title="Chat on WhatsApp"
          whileHover={{ scale: 1.08, y: -2 }}
          whileTap={{ scale: 0.92, y: 1 }}
          transition={bouncySpring}
          className="relative flex h-11 w-11 items-center justify-center rounded-full border border-pear/25 bg-midnight text-pear shadow-[0_10px_24px_-8px_rgba(8,31,92,0.65)] transition-colors hover:bg-midnight-600 sm:h-[3.25rem] sm:w-[3.25rem]"
        >
          <Icon name="MessageCircle" size={20} strokeWidth={2.2} />
        </motion.a>
      </div>
    </div>
  );
}
