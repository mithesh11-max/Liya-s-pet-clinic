import type { IconName } from '../ui/Icon';
import type { AnimalType, AppointmentServiceId, BookingState, SessionId } from './bookingTypes';

export interface AppointmentOption {
  id: AppointmentServiceId;
  title: string;
  subtitle: string;
  icon: IconName;
  thumbnail?: string;
  thumbnailAlt?: string;
  isEmergency?: boolean;
}

export const APPOINTMENT_OPTIONS: AppointmentOption[] = [
  {
    id: 'general-consultation',
    title: 'General Consultation',
    subtitle: 'Health checkups, everyday symptoms & clinical advice',
    icon: 'Stethoscope',
    thumbnail: '/images/intro/dog.webp',
    thumbnailAlt: 'Golden retriever portrait',
  },
  {
    id: 'avian-exotic',
    title: 'Avian & Exotic Pet Consultation',
    subtitle: 'Birds, parrots, rabbits, turtles, tortoises & reptiles',
    icon: 'Feather',
    thumbnail: '/images/intro/bird.webp',
    thumbnailAlt: 'Conure parrot portrait',
  },
  {
    id: 'vaccination',
    title: 'Vaccination',
    subtitle: 'Puppy, kitten, adult & annual booster shots',
    icon: 'Syringe',
    thumbnail: '/images/intro/cat.webp',
    thumbnailAlt: 'Persian cat portrait',
  },
  {
    id: 'grooming',
    title: 'Grooming',
    subtitle: 'Bathing, trimming, nail clipping & ear cleaning',
    icon: 'Scissors',
    thumbnail: '/images/intro/dog.webp',
    thumbnailAlt: 'Golden retriever portrait',
  },
  {
    id: 'diagnostics',
    title: 'Diagnostics / X-ray',
    subtitle: 'Digital X-ray, blood tests & lab investigations',
    icon: 'ScanLine',
  },
  {
    id: 'surgery',
    title: 'Surgery Consultation',
    subtitle: 'Pre-surgical evaluation & procedure planning',
    icon: 'ShieldCheck',
  },
  {
    id: 'deworming',
    title: 'Deworming',
    subtitle: 'Routine parasite prevention or symptom review',
    icon: 'Pill',
    thumbnail: '/images/intro/rabbit.webp',
    thumbnailAlt: 'Domestic rabbit portrait',
  },
  {
    id: 'follow-up',
    title: 'Follow-up Appointment',
    subtitle: 'Progress check after a previous clinic visit',
    icon: 'ClipboardCheck',
  },
  {
    id: 'emergency',
    title: 'Emergency Care',
    subtitle: 'Priority triage for urgent, distressing symptoms',
    icon: 'AlertTriangle',
    isEmergency: true,
  },
];

export const ANIMAL_TYPE_OPTIONS: {
  id: AnimalType;
  label: string;
  icon: IconName;
  image: string;
}[] = [
  { id: 'dog', label: 'Dog', icon: 'Dog', image: '/images/intro/dog.webp' },
  { id: 'cat', label: 'Cat', icon: 'Cat', image: '/images/intro/cat.webp' },
  { id: 'bird', label: 'Bird', icon: 'Bird', image: '/images/intro/bird.webp' },
  { id: 'rabbit', label: 'Rabbit', icon: 'Rabbit', image: '/images/intro/rabbit.webp' },
  { id: 'turtle', label: 'Turtle', icon: 'Turtle', image: '/images/intro/turtle-cutout.webp' },
  { id: 'tortoise', label: 'Tortoise', icon: 'Turtle', image: '/images/intro/turtle-cutout.webp' },
  { id: 'reptile', label: 'Reptile', icon: 'Leaf', image: '/images/intro/hamster-cutout.webp' },
  { id: 'other', label: 'Other', icon: 'PawPrint', image: '/images/intro/hamster-cutout.webp' },
];

export const BIRD_SPECIES_OPTIONS = [
  'Cockatiel',
  'African Grey',
  'Macaw',
  'Conure',
  'Budgerigar',
  'Lovebird',
  'Other',
] as const;

export const DOG_BREED_SUGGESTIONS = [
  'Golden Retriever',
  'Labrador Retriever',
  'Indie / Indian Pariah',
  'Shih Tzu',
  'Beagle',
  'German Shepherd',
  'Pomeranian',
  'Pug',
  'Cocker Spaniel',
  'French Bulldog',
  'Siberian Husky',
  'Mixed Breed',
];

export const CAT_BREED_SUGGESTIONS = [
  'Domestic Shorthair / Indie',
  'Persian',
  'Siamese',
  'Ragdoll',
  'Bengal',
  'Maine Coon',
  'British Shorthair',
  'Mixed Breed',
];

export const RABBIT_BREED_SUGGESTIONS = [
  'Holland Lop',
  'Netherland Dwarf',
  'Lionhead',
  'New Zealand White',
  'Rex',
  'Indian Domestic Rabbit',
  'Mixed / Not sure',
];

export const GENERAL_DURATION_OPTIONS = [
  'Today',
  '1–3 days',
  '4–7 days',
  'More than a week',
  'Routine checkup',
] as const;

export const AVIAN_DURATION_OPTIONS = [
  'Today',
  '1–3 days',
  '4–7 days',
  'More than a week',
  'Ongoing / Not sure',
] as const;

export const GROOMING_TYPE_OPTIONS = [
  'Bathing',
  'Hair trimming',
  'Nail clipping',
  'Ear cleaning',
  'Full grooming package',
  'Other',
] as const;

export const DEWORMING_SYMPTOM_OPTIONS = [
  'None',
  'Vomiting',
  'Diarrhoea',
  'Visible worms',
  'Loss of appetite',
  'Other',
] as const;

export const EMERGENCY_CONDITION_OPTIONS = [
  'Breathing difficulty',
  'Unconscious / Unresponsive',
  'Severe bleeding',
  'Seizures',
  'Suspected poisoning',
  'Injury / Accident',
  'Unable to eat or drink',
  'Sudden severe illness',
  'Other',
] as const;

export const CLINIC_SESSIONS: Record<
  SessionId,
  {
    label: string;
    hours: string;
    slots: string[];
  }
> = {
  morning: {
    label: 'Morning Session',
    hours: '9:30 AM – 2:00 PM',
    slots: [
      'Any morning time (9:30 AM – 2:00 PM)',
      '9:30 AM – 11:00 AM',
      '11:00 AM – 12:30 PM',
      '12:30 PM – 2:00 PM',
    ],
  },
  evening: {
    label: 'Evening Session',
    hours: '4:30 PM – 8:00 PM',
    slots: [
      'Any evening time (4:30 PM – 8:00 PM)',
      '4:30 PM – 6:00 PM',
      '6:00 PM – 7:00 PM',
      '7:00 PM – 8:00 PM',
    ],
  },
};

export function createInitialBookingState(defaultService: AppointmentServiceId | '' = ''): BookingState {
  return {
    service: defaultService,
    owner: {
      fullName: '',
      phone: '',
      email: '',
    },
    pet: {
      name: '',
      animalType: '',
      breedOrSpecies: '',
      birdSpeciesCustom: '',
      otherAnimalSpec: '',
      age: '',
      gender: '',
      numberOfBirds: '',
    },
    schedule: {
      preferredDate: '',
      session: '',
      preferredTime: '',
    },
    general: {
      examineArea: '',
      concernDescription: '',
      duration: '',
      takingMedication: '',
      visitedAnotherVet: '',
    },
    avianExotic: {
      speciesOverride: '',
      mainConcern: '',
      eatingDrinkingNormally: '',
      unusualBehaviour: '',
      duration: '',
      previousTreatment: '',
      additionalInfo: '',
    },
    vaccination: {
      doseType: '',
      previousDate: '',
      recordsAvailable: '',
      currentlyHealthy: '',
      previousReactions: '',
      reactionDetails: '',
    },
    grooming: {
      groomingTypes: [],
      otherGrooming: '',
      breedFallback: '',
      size: '',
      skinProblems: '',
      skinDetails: '',
    },
    diagnostics: {
      concernSymptoms: '',
      vetRecommended: '',
      diagnosticType: '',
      previousReports: '',
      ongoingTreatment: '',
    },
    surgery: {
      recommendedProcedure: '',
      vetEvaluated: '',
      medicalConcern: '',
      diagnosticsPerformed: '',
      isUrgent: '',
    },
    deworming: {
      lastDewormingDate: '',
      approximateWeight: '',
      reasonType: '',
      symptoms: [],
      otherSymptomNote: '',
    },
    followUp: {
      previousVisitDate: '',
      previousReason: '',
      vetName: '',
      improvingStatus: '',
      newSymptoms: '',
    },
    emergency: {
      ownerName: '',
      callbackNumber: '',
      animalType: '',
      petName: '',
      speciesOrBreed: '',
      whatHappened: '',
      currentCondition: '',
      currentLocation: '',
      accuracyConfirmed: false,
    },
    accuracyConfirmed: false,
  };
}
