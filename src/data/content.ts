import type { IconName } from '../components/ui/Icon';

export type CharacterKey =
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

export interface TrustIndicator {
  icon: IconName;
  title: string;
  subtitle: string;
  stars?: boolean;
}

export const trustIndicators: TrustIndicator[] = [
  {
    icon: 'Star',
    title: '4.7-star rating',
    subtitle: 'Loved by pet parents around Kothanur',
    stars: true,
  },
  {
    icon: 'MessageCircle',
    title: '560+ reviews',
    subtitle: 'Little patients, big comeback stories',
  },
  {
    icon: 'Feather',
    title: 'Avian care specialization',
    subtitle: 'Birds, rabbits, tortoises & exotic companions',
  },
  {
    icon: 'Heart',
    title: 'Every little life matters',
    subtitle: 'Gentle care for every kind of companion',
  },
];

export interface PatientCategory {
  id: string;
  number: string;
  title: string;
  blurb: string;
  tags: string[];
  href: string;
  cta: string;
  character: CharacterKey;
  theme: 'pear' | 'dawn' | 'midnight';
  characterLabel: string;
}

export const patientCategories: PatientCategory[] = [
  {
    id: 'dogs',
    number: '01',
    title: 'Dogs & Puppies',
    blurb: 'From wiggly first checkups to gentle senior care, every tail gets a warm welcome.',
    tags: ['Consultations', 'Vaccination', 'Surgery'],
    href: '/services/dog-cat-veterinary-care',
    cta: 'Dog & cat care',
    character: 'goldenPuppy',
    theme: 'pear',
    characterLabel: 'Golden retriever puppy clay illustration',
  },
  {
    id: 'cats',
    number: '02',
    title: 'Cats & Kittens',
    blurb: 'Curious kittens, cosy adults and particular seniors — handled with patience and quiet respect.',
    tags: ['Health checkups', 'Vaccination', 'Grooming'],
    href: '/services/dog-cat-veterinary-care',
    cta: 'Feline care',
    character: 'persianKitten',
    theme: 'dawn',
    characterLabel: 'Persian kitten clay illustration',
  },
  {
    id: 'birds',
    number: '03',
    title: 'Birds & Parrots',
    blurb: 'Cockatiels, conures, macaws, budgies and parrots get species-aware, gentle care.',
    tags: ['Avian checks', 'Egg-binding support', 'DNA sexing'],
    href: '/services/avian-exotic-pet-care',
    cta: 'Avian care',
    character: 'cockatiel',
    theme: 'midnight',
    characterLabel: 'Cockatiel clay illustration',
  },
  {
    id: 'rabbits',
    number: '04',
    title: 'Rabbits & Small Animals',
    blurb: 'Soft little companions with big personalities — nutrition, dental checks and gentle handling.',
    tags: ['Consultations', 'Diet guidance', 'Nail care'],
    href: '/services/avian-exotic-pet-care',
    cta: 'Small animal care',
    character: 'rabbit',
    theme: 'pear',
    characterLabel: 'Rabbit clay illustration',
  },
  {
    id: 'turtles',
    number: '05',
    title: 'Turtles & Tortoises',
    blurb: 'Slow and steady care for shells, beaks, hydration habits and happy basking spots.',
    tags: ['Shell checks', 'Beak & nail care', 'Husbandry advice'],
    href: '/services/avian-exotic-pet-care',
    cta: 'Tortoise & turtle care',
    character: 'tortoise',
    theme: 'dawn',
    characterLabel: 'Tortoise clay illustration',
  },
  {
    id: 'exotic',
    number: '06',
    title: 'Exotic Companions',
    blurb: 'Geckos, lizards, reptiles and other small exotics get thoughtful, species-aware support.',
    tags: ['Health checks', 'Diet advice', 'Husbandry review'],
    href: '/services/avian-exotic-pet-care',
    cta: 'Exotic pet care',
    character: 'reptile',
    theme: 'pear',
    characterLabel: 'Small green reptile clay illustration',
  },
];

export interface FeatureItem {
  icon: IconName;
  title: string;
  text: string;
}

export const aboutFeatures: FeatureItem[] = [
  {
    icon: 'HeartHandshake',
    title: 'Compassion First',
    text: 'We listen before we examine and explain before we act, so every visit feels calm and clear.',
  },
  {
    icon: 'Feather',
    title: 'Specialized Expertise',
    text: 'Focused experience with birds and exotic companions, alongside everyday dog and cat care.',
  },
  {
    icon: 'PawPrint',
    title: 'Every Life Matters',
    text: 'Small, scaly, feathered or furry — every patient gets careful attention and gentle handling.',
  },
];

export const whyFeatures: FeatureItem[] = [
  {
    icon: 'Feather',
    title: 'Specialized Exotic Care',
    text: 'Birds, rabbits, tortoises, turtles and reptiles receive species-aware attention from a team that understands their unique needs.',
  },
  {
    icon: 'HeartHandshake',
    title: 'Compassionate Approach',
    text: 'Calm handling, patient explanations and a little extra time for nervous pets and worried pet parents.',
  },
  {
    icon: 'Sparkles',
    title: 'Comprehensive Services',
    text: 'From vaccinations and grooming to diagnostics, surgery and an in-house pharmacy, care stays connected under one roof.',
  },
  {
    icon: 'ClipboardCheck',
    title: 'Veterinary Guidance',
    text: 'Practical advice for home care, prevention and when to check back — so you feel confident between visits.',
  },
];

export interface Testimonial {
  id: string;
  label: string;
  quote: string;
  character: CharacterKey;
  characterLabel: string;
  accent: 'dawn' | 'pear' | 'midnight';
}

export const testimonials: Testimonial[] = [
  {
    id: 'parrot-recovery',
    label: 'Parrot recovery',
    quote:
      'My parrot was too sick so I went to Liya’s clinic. Within 10 days my parrot recovered. The doctor is polite and the treatment went smoothly.',
    character: 'africanGrey',
    characterLabel: 'African grey parrot clay illustration',
    accent: 'dawn',
  },
  {
    id: 'avian-treatment',
    label: 'Avian treatment',
    quote:
      'Very satisfied with the treatment provided for my birds, especially for my cockatiel’s egg-binding issues and conure’s general health checkup including X-rays.',
    character: 'cockatiel',
    characterLabel: 'Cockatiel clay illustration',
    accent: 'pear',
  },
  {
    id: 'reptile-recovery',
    label: 'Reptile recovery',
    quote:
      'Today her shell has healed and she is back to normal—thanks to the care she received at Liya’s Bird and Animal Clinic.',
    character: 'tortoise',
    characterLabel: 'Tortoise clay illustration',
    accent: 'dawn',
  },
];

export interface PricingItem {
  id: string;
  title: string;
  price: string;
  prefix: string;
  note: string;
  icon: IconName;
  character: CharacterKey;
  characterLabel: string;
}

export const pricingItems: PricingItem[] = [
  {
    id: 'follow-up',
    title: 'Follow-up consultation',
    price: '350',
    prefix: 'From ₹',
    note: 'A quick review after a recent visit.',
    icon: 'Stethoscope',
    character: 'persianKitten',
    characterLabel: 'Persian kitten clay illustration',
  },
  {
    id: 'annual-booster',
    title: 'Annual booster vaccination',
    price: '1,600',
    prefix: 'From ₹',
    note: 'Keep routine protection up to date.',
    icon: 'Syringe',
    character: 'goldenPuppy',
    characterLabel: 'Golden retriever puppy clay illustration',
  },
  {
    id: 'puppy-vaccine',
    title: 'Puppy combined vaccine',
    price: '750',
    prefix: 'From ₹',
    note: 'A gentle start to puppy protection.',
    icon: 'ShieldCheck',
    character: 'shihTzu',
    characterLabel: 'Shih Tzu puppy clay illustration',
  },
  {
    id: 'deworming',
    title: 'Deworming dose',
    price: '240',
    prefix: 'From ₹',
    note: 'Planned around age and weight.',
    icon: 'Shield',
    character: 'rabbit',
    characterLabel: 'Rabbit clay illustration',
  },
  {
    id: 'ear-cleaning',
    title: 'Ear cleaning',
    price: '400',
    prefix: 'From ₹',
    note: 'Gentle external ear care.',
    icon: 'Ear',
    character: 'fluffyKitten',
    characterLabel: 'Fluffy kitten clay illustration',
  },
  {
    id: 'nail-trimming',
    title: 'Nail trimming',
    price: '240',
    prefix: 'From ₹',
    note: 'Tidy nails for comfortable paws.',
    icon: 'PawPrint',
    character: 'cockatiel',
    characterLabel: 'Cockatiel clay illustration',
  },
];

export const pricingDisclaimer =
  "Prices are indicative starting rates and may vary depending on your pet's requirements. Please contact the clinic to confirm current pricing.";

export interface RichFAQ {
  question: string;
  answer: string;
  link?: { label: string; href: string };
}

export const homeFaqs: RichFAQ[] = [
  {
    question: 'Where is Liya’s Animal & Bird Clinic located?',
    answer:
      'The clinic is at #56/47, 1st Main Road, Hennur–Bagalur Main Road, Gubbi Cross, DR Bendre Layout, Kothanur, Bengaluru, Karnataka 560077 — near Decathlon on Hennur Road. You can open directions or view the location page for help finding us.',
    link: { label: 'View clinic location', href: '/location/kothanur-bengaluru' },
  },
  {
    question: 'How can I book an appointment?',
    answer:
      'Message us on WhatsApp at +91 86609 87779 with your name, your pet’s species, age and the concern. You can also call +91 86609 87779 or +91 81052 82402. Appointments are recommended so the team can plan enough time for your pet.',
    link: { label: 'Chat on WhatsApp', href: 'whatsapp' },
  },
  {
    question: 'Does Liya’s Clinic treat parrots and cockatiels?',
    answer:
      'Yes. The clinic provides avian care for parrots, cockatiels, conures, macaws, budgies and other pet birds, including health checkups, beak and nail checks, egg-binding concerns and general illness assessments.',
    link: { label: 'Explore avian care', href: '/services/avian-exotic-pet-care' },
  },
  {
    question: 'Does the clinic provide avian DNA sexing?',
    answer:
      'Avian DNA sexing can be arranged. Please call or WhatsApp ahead to confirm sample collection, current availability and the process before visiting, so the team can guide you smoothly.',
    link: { label: 'More on avian services', href: '/services/avian-exotic-pet-care' },
  },
  {
    question: 'Does the clinic treat rabbits and tortoises?',
    answer:
      'Yes. Rabbits, tortoises, turtles and small reptiles are welcome for health checks, husbandry and diet guidance, shell assessments and concerns such as reduced appetite, beak overgrowth or nail care. Please call ahead with the species and concern.',
    link: { label: 'Rabbit, tortoise & reptile care', href: '/services/avian-exotic-pet-care' },
  },
  {
    question: 'Can I bring my dog for vaccination?',
    answer:
      'Yes. Puppy combined vaccines start from ₹750 and annual booster vaccinations from ₹1,600. Bring your dog’s previous vaccination record so the vet can confirm what is due and check that your dog is well enough for vaccination on the day.',
    link: { label: 'Vaccination details', href: '/services/pet-vaccination' },
  },
  {
    question: 'Does the clinic provide pet grooming?',
    answer:
      'Yes. Gentle grooming, ear cleaning from ₹400 and nail trimming from ₹240 are available for dogs and cats. Short boarding stays can also be arranged subject to availability. Call or WhatsApp ahead to check slots.',
    link: { label: 'Grooming & boarding', href: '/services/pet-grooming' },
  },
  {
    question: 'Does the clinic offer X-ray and diagnostic services?',
    answer:
      'Yes. Diagnostics and X-rays are available for dogs, cats, birds and exotic pets when they are medically indicated. The vet will examine your pet first and explain whether imaging or other tests would help.',
    link: { label: 'Diagnostics & surgery', href: '/services/pet-diagnostics-surgery' },
  },
  {
    question: 'What are the clinic’s operating hours?',
    answer:
      'The clinic is open Monday to Sunday, 9:30 AM–2:00 PM and 4:30 PM–8:00 PM. Hours can change on holidays or busy days, so please call or WhatsApp to confirm availability, especially on Wednesdays.',
    link: { label: 'Contact & hours', href: '/contact' },
  },
  {
    question: 'How can I contact Dr. Abhishek Gupta?',
    answer:
      'Dr. Abhishek Gupta leads Liya’s Animal & Bird Clinic. You can reach him and the team through the clinic on +91 86609 87779 or +91 81052 82402, on WhatsApp, or by email at liyasvetclinic@gmail.com. Booking ahead is recommended.',
    link: { label: 'About Dr. Abhishek Gupta', href: '/about-us' },
  },
  {
    question: 'Does the clinic have an in-house pharmacy?',
    answer:
      'Yes. The clinic has an in-house pharmacy and pet store for prescription medicines, parasite prevention, food and everyday essentials. Some medicines need a prescription or examination first, and stock varies, so message ahead for specific products.',
    link: { label: 'Pharmacy & pet store', href: '/services/pet-pharmacy' },
  },
  {
    question: 'Should I call before visiting?',
    answer:
      'Yes, it is best to call or WhatsApp before visiting. Appointments help the team prepare for your pet, especially for birds and exotic pets, boarding enquiries, surgery reviews or when your pet is unwell. The clinic is not a 24-hour emergency hospital.',
    link: { label: 'Plan a visit', href: '/contact' },
  },
];

export interface SearchLink {
  label: string;
  href: string;
}

export interface SearchGroup {
  id: string;
  number: string;
  title: string;
  links: SearchLink[];
}

export const popularSearchGroups: SearchGroup[] = [
  {
    id: 'veterinary-services',
    number: '01',
    title: 'Veterinary Services',
    links: [
      { label: 'Dog Consultation Near Me', href: '/services/dog-cat-veterinary-care' },
      { label: 'Cat Consultation Near Me', href: '/services/dog-cat-veterinary-care' },
      { label: 'Pet Vaccination in Bengaluru', href: '/services/pet-vaccination' },
      { label: 'Dog Vaccination Near Me', href: '/services/pet-vaccination' },
      { label: 'Cat Vaccination Near Me', href: '/services/pet-vaccination' },
      { label: 'Pet Grooming in Bengaluru', href: '/services/pet-grooming' },
      { label: 'Pet Diagnostics in Bengaluru', href: '/services/pet-diagnostics-surgery' },
      { label: 'Veterinary Surgery in Bengaluru', href: '/services/pet-diagnostics-surgery' },
      { label: 'Pet Deworming Near Me', href: '/services/pet-vaccination' },
      { label: 'Pet Health Checkup Near Me', href: '/services/dog-cat-veterinary-care' },
    ],
  },
  {
    id: 'bird-exotic',
    number: '02',
    title: 'Bird & Exotic Pet Care',
    links: [
      { label: 'Bird Vet Near Me', href: '/services/avian-exotic-pet-care' },
      { label: 'Parrot Doctor in Bengaluru', href: '/services/avian-exotic-pet-care' },
      { label: 'Avian Vet in Bengaluru', href: '/services/avian-exotic-pet-care' },
      { label: 'Cockatiel Treatment Near Me', href: '/services/avian-exotic-pet-care' },
      { label: 'Parrot Consultation Near Me', href: '/services/avian-exotic-pet-care' },
      { label: 'Bird Health Checkup', href: '/services/avian-exotic-pet-care' },
      { label: 'Bird DNA Sexing in Bengaluru', href: '/services/avian-exotic-pet-care' },
      { label: 'Egg Binding Treatment for Birds', href: '/services/avian-exotic-pet-care' },
      { label: 'Rabbit Vet Near Me', href: '/services/avian-exotic-pet-care' },
      { label: 'Tortoise Vet in Bengaluru', href: '/services/avian-exotic-pet-care' },
      { label: 'Exotic Pet Clinic Near Me', href: '/services/avian-exotic-pet-care' },
    ],
  },
  {
    id: 'local-searches',
    number: '03',
    title: 'Local Pet Clinic Searches',
    links: [
      { label: 'Pet Clinic in Kothanur', href: '/location/kothanur-bengaluru' },
      { label: 'Veterinary Clinic in Kothanur', href: '/location/kothanur-bengaluru' },
      { label: 'Pet Clinic Near Hennur Road', href: '/location/kothanur-bengaluru' },
      { label: 'Vet Near DR Bendre Layout', href: '/location/kothanur-bengaluru' },
      { label: 'Pet Clinic Near Gubbi Cross', href: '/location/kothanur-bengaluru' },
      { label: 'Pet Clinic Near Decathlon Hennur', href: '/location/kothanur-bengaluru' },
      { label: 'Veterinary Doctor in Kothanur', href: '/about-us' },
      { label: 'Pet Clinic in North Bengaluru', href: '/location/kothanur-bengaluru' },
      { label: 'Bird Clinic in Kothanur', href: '/services/avian-exotic-pet-care' },
    ],
  },
  {
    id: 'general-pet-care',
    number: '04',
    title: 'General Pet Care',
    links: [
      { label: 'Veterinary Doctor Near Me', href: '/about-us' },
      { label: 'Pet Hospital Near Me', href: '/services' },
      { label: 'Animal Doctor in Bengaluru', href: '/about-us' },
      { label: 'Pet Consultation Near Me', href: '/services/dog-cat-veterinary-care' },
      { label: 'Dog Grooming Near Me', href: '/services/pet-grooming' },
      { label: 'Pet Vaccination Near Me', href: '/services/pet-vaccination' },
      { label: 'Pet Pharmacy in Bengaluru', href: '/services/pet-pharmacy' },
      { label: 'Animal & Bird Clinic Near Me', href: '/contact' },
    ],
  },
  {
    id: 'about-liyas',
    number: '05',
    title: 'About Liya’s',
    links: [
      { label: 'About Liya’s Animal & Bird Clinic', href: '/about-us' },
      { label: 'Dr. Abhishek Gupta', href: '/about-us' },
      { label: 'Liya’s Pet Clinic Contact', href: '/contact' },
      { label: 'Liya’s Animal & Bird Clinic Reviews', href: '/reviews' },
      { label: 'Liya’s Animal & Bird Clinic Location', href: '/location/kothanur-bengaluru' },
      { label: 'Liya’s Clinic Opening Hours', href: '/contact' },
    ],
  },
];

export const appointmentChecklist = [
  'Your name and your pet’s name & species',
  'What you have noticed, and for how long',
  'A preferred day or time',
  'Any urgent signs such as breathing trouble or straining',
];
