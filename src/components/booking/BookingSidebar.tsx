import { AnimatePresence, motion } from 'framer-motion';
import { Icon } from '../ui/Icon';
import { ANIMAL_TYPE_OPTIONS } from './bookingConstants';
import {
  formatDisplayDate,
  getAnimalLabel,
  getPreferredTimeLabel,
  getServiceLabel,
} from './bookingUtils';
import type { BookingState } from './bookingTypes';
import { site } from '../../data/site';

interface BookingSidebarProps {
  state: BookingState;
}

function getContextualPhoto(state: BookingState): {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption: string;
  tag: string;
} {
  const animal = state.service === 'emergency' ? state.emergency.animalType : state.pet.animalType;

  if (animal === 'cat') {
    return {
      src: '/images/intro/cat.webp',
      alt: 'Persian cat portrait at Liya’s Animal & Bird Clinic',
      width: 634,
      height: 825,
      caption: 'Gentle, low-stress feline care',
      tag: 'Cats & Kittens',
    };
  }
  if (animal === 'bird') {
    return {
      src: '/images/intro/bird.webp',
      alt: 'Sun conure parrot portrait at Liya’s Animal & Bird Clinic',
      width: 547,
      height: 1017,
      caption: 'Species-aware avian consultations',
      tag: 'Birds & Parrots',
    };
  }
  if (animal === 'rabbit') {
    return {
      src: '/images/intro/rabbit.webp',
      alt: 'Fawn rabbit portrait at Liya’s Animal & Bird Clinic',
      width: 521,
      height: 841,
      caption: 'Quiet, careful small-mammal handling',
      tag: 'Rabbits & Small Pets',
    };
  }
  if (animal === 'turtle' || animal === 'tortoise') {
    return {
      src: '/images/intro/turtle-cutout.webp',
      alt: 'Indian Star tortoise portrait at Liya’s Animal & Bird Clinic',
      width: 833,
      height: 565,
      caption: 'Shell, diet & husbandry support',
      tag: 'Turtles & Tortoises',
    };
  }
  if (animal === 'reptile' || animal === 'other') {
    return {
      src: '/images/intro/hamster-cutout.webp',
      alt: 'Small exotic pet portrait at Liya’s Animal & Bird Clinic',
      width: 509,
      height: 702,
      caption: 'Thoughtful care for unusual companions',
      tag: 'Exotic Companions',
    };
  }
  if (animal === 'dog') {
    return {
      src: '/images/intro/dog.webp',
      alt: 'Golden retriever portrait at Liya’s Animal & Bird Clinic',
      width: 431,
      height: 855,
      caption: 'Warm, attentive veterinary medicine',
      tag: 'Dogs & Puppies',
    };
  }

  // Contextual photo based on chosen service before animal is picked
  if (state.service === 'avian-exotic') {
    return {
      src: '/images/intro/bird.webp',
      alt: 'Sun conure parrot portrait at Liya’s Animal & Bird Clinic',
      width: 547,
      height: 1017,
      caption: 'Dedicated care for feathers, scales & small fur',
      tag: 'Avian & Exotic Focus',
    };
  }
  if (state.service === 'vaccination') {
    return {
      src: '/images/intro/cat.webp',
      alt: 'Persian cat portrait at Liya’s Animal & Bird Clinic',
      width: 634,
      height: 825,
      caption: 'Thoughtful preventive protection',
      tag: 'Preventive Care',
    };
  }
  if (state.service === 'deworming') {
    return {
      src: '/images/intro/rabbit.webp',
      alt: 'Domestic rabbit portrait at Liya’s Animal & Bird Clinic',
      width: 521,
      height: 841,
      caption: 'Weight-accurate parasite support',
      tag: 'Deworming Care',
    };
  }

  return {
    src: '/images/intro/dog.webp',
    alt: 'Golden retriever portrait at Liya’s Animal & Bird Clinic',
    width: 431,
    height: 855,
    caption: 'Every feather, fur & friend matters',
    tag: 'Dr. Abhishek Gupta · Kothanur',
  };
}

export function BookingSidebar({ state }: BookingSidebarProps) {
  const photo = getContextualPhoto(state);
  const serviceLabel = getServiceLabel(state.service);
  const animalId = state.service === 'emergency' ? state.emergency.animalType : state.pet.animalType;
  const animalLabel = animalId ? getAnimalLabel(animalId) : '';
  const animalMatch = ANIMAL_TYPE_OPTIONS.find((item) => item.id === animalId);

  return (
    <aside className="flex flex-col justify-between gap-5 rounded-[2rem] bg-midnight p-5 text-pear sm:p-7">
      <div>
        <div className="inline-flex items-center gap-2 rounded-full border border-pear/20 bg-pear/10 px-3 py-1 text-[0.68rem] font-extrabold uppercase tracking-[0.16em] text-dawn-200">
          <span className="h-1.5 w-1.5 rounded-full bg-dawn-200" aria-hidden="true" />
          WhatsApp Appointment Desk
        </div>

        <h3 className="mt-4 font-display text-[1.55rem] font-bold leading-tight text-pear sm:text-[1.8rem]">
          Tell us about your little one.
        </h3>
        <p className="mt-2 text-[0.88rem] font-semibold leading-relaxed text-pear/75">
          Answer a few tailored questions so Dr. Abhishek Gupta&rsquo;s team can prepare the right session and care for your companion.
        </p>

        {/* Contextual photographic stage */}
        <div className="relative mt-5 overflow-hidden rounded-[1.75rem] border border-white/15 bg-dawn p-4 pb-0 text-midnight">
          <div className="flex items-center justify-between gap-2">
            <span className="rounded-full bg-midnight px-3 py-1 text-[0.66rem] font-extrabold uppercase tracking-[0.14em] text-pear">
              {photo.tag}
            </span>
            {animalMatch ? (
              <span className="inline-flex items-center gap-1 text-[0.74rem] font-extrabold text-midnight/75">
                <Icon name={animalMatch.icon} size={14} strokeWidth={2.5} />
                {animalMatch.label}
              </span>
            ) : null}
          </div>

          <div className="relative mt-2 flex h-44 items-end justify-center sm:h-52">
            <AnimatePresence mode="wait">
              <motion.img
                key={photo.src}
                src={photo.src}
                width={photo.width}
                height={photo.height}
                alt={photo.alt}
                initial={{ opacity: 0, y: 12, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.97 }}
                transition={{ duration: 0.28 }}
                className="h-full w-auto max-w-full select-none object-contain object-bottom"
              />
            </AnimatePresence>
          </div>
        </div>

        <p className="mt-2.5 text-center text-[0.74rem] font-bold tracking-[0.04em] text-dawn-200/85">
          {photo.caption}
        </p>

        {/* Live selection pills */}
        {serviceLabel || state.pet.name.trim() || state.schedule.preferredDate ? (
          <div className="mt-5 space-y-2 rounded-[1.4rem] border border-white/12 bg-white/5 p-3.5 text-[0.8rem]">
            <p className="text-[0.65rem] font-extrabold uppercase tracking-[0.16em] text-dawn-200/75">
              Your Request So Far
            </p>
            {serviceLabel ? (
              <div className="flex items-center justify-between gap-2">
                <span className="text-pear/65">Service</span>
                <span className="text-right font-bold text-pear">{serviceLabel}</span>
              </div>
            ) : null}
            {state.pet.name.trim() || animalLabel ? (
              <div className="flex items-center justify-between gap-2">
                <span className="text-pear/65">Companion</span>
                <span className="text-right font-bold text-pear">
                  {[state.pet.name.trim(), animalLabel].filter(Boolean).join(' · ')}
                </span>
              </div>
            ) : null}
            {state.schedule.preferredDate ? (
              <div className="flex items-center justify-between gap-2">
                <span className="text-pear/65">Requested slot</span>
                <span className="text-right font-bold text-dawn-200">
                  {formatDisplayDate(state.schedule.preferredDate)}
                  {state.schedule.session ? ` · ${getPreferredTimeLabel(state).split(' — ')[0]}` : ''}
                </span>
              </div>
            ) : null}
          </div>
        ) : null}
      </div>

      {/* Clinic hours & direct lines + privacy note */}
      <div className="space-y-3 border-t border-white/12 pt-4 text-[0.8rem]">
        <div className="rounded-2xl bg-white/8 p-3.5">
          <div className="flex items-center justify-between text-[0.68rem] font-extrabold uppercase tracking-[0.14em] text-dawn-200">
            <span className="inline-flex items-center gap-1.5">
              <Icon name="Clock" size={13} strokeWidth={2.5} />
              Clinic Hours (Mon–Sun)
            </span>
          </div>
          <div className="mt-2 grid grid-cols-2 gap-2 text-[0.78rem] font-bold">
            <div>
              <span className="block text-[0.64rem] uppercase tracking-[0.12em] text-pear/55">Morning</span>
              <span>{site.hours.morning}</span>
            </div>
            <div>
              <span className="block text-[0.64rem] uppercase tracking-[0.12em] text-pear/55">Evening</span>
              <span>{site.hours.evening}</span>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <a
            href={site.phonePrimaryHref}
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-pear/20 bg-pear/10 px-3 py-2 text-[0.76rem] font-extrabold text-pear transition-colors hover:bg-pear hover:text-midnight"
          >
            <Icon name="Phone" size={13} strokeWidth={2.5} />
            {site.phonePrimary}
          </a>
          <a
            href={site.phoneSecondaryHref}
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-pear/20 bg-pear/10 px-3 py-2 text-[0.76rem] font-extrabold text-pear transition-colors hover:bg-pear hover:text-midnight"
          >
            <Icon name="Phone" size={13} strokeWidth={2.5} />
            {site.phoneSecondary}
          </a>
        </div>

        <p className="text-[0.72rem] font-semibold leading-relaxed text-pear/60">
          Your information will be shared with Liya&rsquo;s Animal &amp; Bird Clinic through WhatsApp solely to handle your appointment request.
        </p>
      </div>
    </aside>
  );
}
