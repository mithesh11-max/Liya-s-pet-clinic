import { Icon, type IconName } from './Icon';
import { cn } from '../../lib/utils';
import type { ServiceSceneName } from '../../data/services';

type AnimalKey =
  | 'goldenPuppy'
  | 'shihTzu'
  | 'persianKitten'
  | 'fluffyKitten'
  | 'cockatiel'
  | 'africanGrey'
  | 'conure'
  | 'macaw'
  | 'rabbit'
  | 'tortoise'
  | 'turtle'
  | 'reptile'
  | 'vet';

interface PhotoSpec {
  kind: 'photo';
  src: string;
  alt: string;
  width: number;
  height: number;
  objectPos?: string;
  cover?: boolean;
}

interface EmblemSpec {
  kind: 'emblem';
  icon: IconName;
  label: string;
}

const ANIMAL_VISUALS: Record<AnimalKey, PhotoSpec | EmblemSpec> = {
  goldenPuppy: {
    kind: 'photo',
    src: '/images/intro/dog.webp',
    alt: 'Golden Retriever',
    width: 431,
    height: 855,
    objectPos: 'object-top',
  },
  shihTzu: {
    kind: 'photo',
    src: '/images/intro/dog.webp',
    alt: 'Companion dog',
    width: 431,
    height: 855,
    objectPos: 'object-top',
  },
  persianKitten: {
    kind: 'photo',
    src: '/images/intro/cat.webp',
    alt: 'Persian cat',
    width: 634,
    height: 825,
    objectPos: 'object-top',
  },
  fluffyKitten: {
    kind: 'photo',
    src: '/images/intro/cat.webp',
    alt: 'Fluffy cat',
    width: 634,
    height: 825,
    objectPos: 'object-top',
  },
  cockatiel: {
    kind: 'photo',
    src: '/images/intro/bird.webp',
    alt: 'Lutino pearl cockatiel',
    width: 547,
    height: 1017,
    objectPos: 'object-top',
  },
  africanGrey: {
    kind: 'photo',
    src: '/images/intro/bird.webp',
    alt: 'Companion parrot',
    width: 547,
    height: 1017,
    objectPos: 'object-top',
  },
  conure: {
    kind: 'photo',
    src: '/images/intro/bird.webp',
    alt: 'Conure parrot',
    width: 547,
    height: 1017,
    objectPos: 'object-top',
  },
  macaw: {
    kind: 'photo',
    src: '/images/intro/bird.webp',
    alt: 'Exotic bird',
    width: 547,
    height: 1017,
    objectPos: 'object-top',
  },
  rabbit: {
    kind: 'photo',
    src: '/images/intro/rabbit.webp',
    alt: 'Domestic rabbit',
    width: 521,
    height: 841,
    objectPos: 'object-top',
  },
  tortoise: {
    kind: 'photo',
    src: '/images/intro/turtle-cutout.webp',
    alt: 'Indian Star tortoise studio portrait',
    width: 833,
    height: 565,
    objectPos: 'object-bottom',
    cover: false,
  },
  turtle: {
    kind: 'photo',
    src: '/images/intro/turtle-cutout.webp',
    alt: 'Indian Star tortoise studio portrait',
    width: 833,
    height: 565,
    objectPos: 'object-bottom',
    cover: false,
  },
  reptile: {
    kind: 'photo',
    src: '/images/intro/hamster-cutout.webp',
    alt: 'Golden Syrian hamster studio portrait',
    width: 509,
    height: 702,
    objectPos: 'object-bottom',
    cover: false,
  },
  vet: {
    kind: 'emblem',
    icon: 'Stethoscope',
    label: 'Veterinary Team',
  },
};

export function PetVisual({
  character,
  decorative = false,
  className,
  dark = false,
}: {
  character: string;
  decorative?: boolean;
  className?: string;
  dark?: boolean;
}) {
  const spec = ANIMAL_VISUALS[character as AnimalKey] ?? ANIMAL_VISUALS.goldenPuppy;

  if (spec.kind === 'photo') {
    return (
      <img
        src={spec.src}
        width={spec.width}
        height={spec.height}
        alt={decorative ? '' : spec.alt}
        aria-hidden={decorative || undefined}
        loading="lazy"
        decoding="async"
        className={cn(
          'block select-none',
          spec.cover
            ? cn('h-full w-full object-cover', spec.objectPos ?? 'object-center')
            : 'h-full w-auto max-w-full object-contain object-bottom',
          className,
        )}
      />
    );
  }

  return (
    <div
      aria-hidden={decorative || undefined}
      className={cn(
        'flex h-full w-full flex-col items-center justify-center gap-2 p-4 text-center',
        dark ? 'text-pear' : 'text-midnight',
        className,
      )}
    >
      <span
        className={cn(
          'flex h-16 w-16 items-center justify-center rounded-full border sm:h-20 sm:w-20',
          dark
            ? 'border-pear/20 bg-pear/10 text-dawn-200'
            : 'border-midnight/12 bg-midnight/8 text-midnight',
        )}
      >
        <Icon name={spec.icon} size={34} strokeWidth={1.9} />
      </span>
      <span className="text-[0.66rem] font-extrabold uppercase tracking-[0.16em] opacity-65">
        {spec.label}
      </span>
    </div>
  );
}

interface ServiceStageSpec {
  bg: string;
  dark: boolean;
  wordmark: string;
  image: string;
  imageWidth: number;
  imageHeight: number;
  secondaryImage?: { src: string; width: number; height: number; alt: string };
  alt: string;
  icon: IconName;
  caption: string;
}

const SERVICE_STAGES: Record<ServiceSceneName, ServiceStageSpec> = {
  consultation: {
    bg: 'bg-dawn',
    dark: false,
    wordmark: 'checkup',
    image: '/images/intro/dog.webp',
    imageWidth: 431,
    imageHeight: 855,
    alt: 'Golden Retriever ready for a veterinary consultation',
    icon: 'Stethoscope',
    caption: 'Calm nose-to-tail exams',
  },
  avian: {
    bg: 'bg-midnight',
    dark: true,
    wordmark: 'wings',
    image: '/images/intro/bird.webp',
    imageWidth: 547,
    imageHeight: 1017,
    alt: 'Lutino pearl cockatiel perched for avian care',
    icon: 'Feather',
    caption: 'Avian & exotic expertise',
  },
  grooming: {
    bg: 'bg-pear-200',
    dark: false,
    wordmark: 'groom',
    image: '/images/intro/cat.webp',
    imageWidth: 634,
    imageHeight: 825,
    alt: 'Persian cat after gentle grooming care',
    icon: 'Scissors',
    caption: 'Gentle baths & coat care',
  },
  vaccination: {
    bg: 'bg-dawn-100',
    dark: false,
    wordmark: 'shield',
    image: '/images/intro/dog.webp',
    imageWidth: 431,
    imageHeight: 855,
    alt: 'Healthy Golden Retriever for preventive vaccination care',
    icon: 'Syringe',
    caption: 'Schedules & deworming',
  },
  diagnostics: {
    bg: 'bg-midnight',
    dark: true,
    wordmark: 'insight',
    image: '/images/intro/cat.webp',
    imageWidth: 634,
    imageHeight: 825,
    alt: 'Persian cat diagnostic wellness portrait',
    icon: 'ScanLine',
    caption: 'Clear X-ray & surgery care',
  },
  pharmacy: {
    bg: 'bg-dawn',
    dark: false,
    wordmark: 'care',
    image: '/images/intro/rabbit.webp',
    imageWidth: 521,
    imageHeight: 841,
    alt: 'Domestic rabbit companion wellness care',
    icon: 'Pill',
    caption: 'In-house medicines & nutrition',
  },
  boarding: {
    bg: 'bg-midnight',
    dark: true,
    wordmark: 'stay',
    image: '/images/intro/dog.webp',
    imageWidth: 431,
    imageHeight: 855,
    secondaryImage: { src: '/images/intro/cat.webp', width: 634, height: 825, alt: 'Persian cat' },
    alt: 'Dog and cat resting comfortably during boarding',
    icon: 'BedDouble',
    caption: 'Supervised, calm stays',
  },
};

export function EditorialServiceStage({
  scene,
  className,
  fill = false,
  aspectClass = 'aspect-[16/10]',
  label,
}: {
  scene: ServiceSceneName;
  className?: string;
  fill?: boolean;
  aspectClass?: string;
  label?: string;
}) {
  const stage = SERVICE_STAGES[scene] ?? SERVICE_STAGES.consultation;

  return (
    <div
      role="img"
      aria-label={label || stage.caption}
      className={cn(
        'relative isolate overflow-hidden rounded-[1.6rem]',
        stage.bg,
        fill ? 'h-full min-h-[260px] w-full' : cn('w-full', aspectClass),
        className,
      )}
    >
      {/* Subtle editorial wordmark behind the real photo */}
      <span
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute inset-x-0 top-[14%] select-none text-center font-editorial font-bold leading-none tracking-[-0.04em]',
          stage.dark ? 'text-pear/12' : 'text-midnight/10',
        )}
        style={{ fontSize: 'clamp(3.2rem, 8.5vw, 6.2rem)' }}
      >
        {stage.wordmark}
      </span>

      {/* Photorealistic cutout foreground */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex h-[92%] items-end justify-center gap-1 px-4">
        <img
          src={stage.image}
          width={stage.imageWidth}
          height={stage.imageHeight}
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
          className={cn(
            'block h-full w-auto max-w-[78%] select-none object-contain object-bottom transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]',
            stage.secondaryImage && 'max-w-[46%]',
          )}
        />
        {stage.secondaryImage ? (
          <img
            src={stage.secondaryImage.src}
            width={stage.secondaryImage.width}
            height={stage.secondaryImage.height}
            alt=""
            aria-hidden="true"
            loading="lazy"
            decoding="async"
            className="block h-[84%] w-auto max-w-[46%] select-none object-contain object-bottom transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
          />
        ) : null}
      </div>

      {/* Quiet caption chip at bottom */}
      <span
        className={cn(
          'absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[0.68rem] font-extrabold tracking-[0.04em] backdrop-blur-sm',
          stage.dark ? 'bg-midnight/65 text-pear/90 border border-pear/15' : 'bg-pear/80 text-midnight/80 border border-midnight/10',
        )}
      >
        <Icon name={stage.icon} size={12} strokeWidth={2.5} />
        {stage.caption}
      </span>
    </div>
  );
}
