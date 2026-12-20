export type PageKey =
  | 'home'
  | 'about'
  | 'services'
  | 'avianExotic'
  | 'dogCat'
  | 'grooming'
  | 'vaccination'
  | 'diagnostics'
  | 'pharmacy'
  | 'location'
  | 'contact'
  | 'reviews'
  | 'bookAppointment'
  | 'notFound';

export interface PageMeta {
  key: PageKey;
  path: string;
  title: string;
  description: string;
  ogImage?: string;
}

export const OG_IMAGE = '/images/liyas-animal-bird-clinic-kothanur-og.png';

export const PAGE_META: Record<PageKey, PageMeta> = {
  home: {
    key: 'home',
    path: '/',
    title: "Liya's Animal & Bird Clinic | Vet & Exotic Pet Care in Kothanur",
    description:
      "Looking for a pet clinic in Kothanur, Bengaluru? Liya's Animal & Bird Clinic offers veterinary care for dogs, cats, birds, parrots, rabbits and exotic pets.",
  },
  about: {
    key: 'about',
    path: '/about-us',
    title: "About Liya's Animal & Bird Clinic | Dr. Abhishek Gupta, Kothanur",
    description:
      "Meet Dr. Abhishek Gupta and the team behind Liya's Animal & Bird Clinic in Kothanur, Bengaluru — compassionate veterinary care for pets, birds and exotic companions.",
  },
  services: {
    key: 'services',
    path: '/services',
    title: "Veterinary Services in Kothanur | Liya's Animal & Bird Clinic",
    description:
      "Explore veterinary consultations, avian and exotic pet care, grooming, vaccination, diagnostics, surgery, pharmacy and boarding at Liya's Animal & Bird Clinic, Kothanur.",
  },
  avianExotic: {
    key: 'avianExotic',
    path: '/services/avian-exotic-pet-care',
    title: 'Avian & Exotic Pet Care in Bengaluru | Bird Vet in Kothanur',
    description:
      "Specialized avian and exotic pet care in Kothanur, Bengaluru for parrots, cockatiels, conures, macaws, rabbits, tortoises, turtles and reptiles at Liya's Animal & Bird Clinic.",
  },
  dogCat: {
    key: 'dogCat',
    path: '/services/dog-cat-veterinary-care',
    title: "Dog & Cat Veterinary Care in Kothanur | Liya's Animal & Bird Clinic",
    description:
      "Compassionate veterinary care for dogs, puppies, cats and kittens in Kothanur, Bengaluru — consultations, health checkups, vaccination, deworming, spaying and neutering.",
  },
  grooming: {
    key: 'grooming',
    path: '/services/pet-grooming',
    title: "Pet Grooming & Boarding in Kothanur | Liya's Animal & Bird Clinic",
    description:
      "Gentle pet grooming, ear cleaning, nail trimming and boarding for dogs, cats and small companions at Liya's Animal & Bird Clinic in Kothanur, Bengaluru.",
  },
  vaccination: {
    key: 'vaccination',
    path: '/services/pet-vaccination',
    title: "Pet Vaccination & Deworming in Kothanur | Liya's Animal & Bird Clinic",
    description:
      "Puppy, kitten and annual booster vaccinations, deworming and preventive care at Liya's Animal & Bird Clinic in Kothanur, Bengaluru. Book a visit on WhatsApp.",
  },
  diagnostics: {
    key: 'diagnostics',
    path: '/services/pet-diagnostics-surgery',
    title: "Pet Diagnostics, X-Ray & Veterinary Surgery in Kothanur | Liya's Clinic",
    description:
      "Pet diagnostics, X-rays, veterinary surgery and sterilization for dogs, cats and exotic pets at Liya's Animal & Bird Clinic in Kothanur, Bengaluru.",
  },
  pharmacy: {
    key: 'pharmacy',
    path: '/services/pet-pharmacy',
    title: "Pet Pharmacy & Pet Store in Kothanur | Liya's Animal & Bird Clinic",
    description:
      "An in-house pet pharmacy and pet store at Liya's Animal & Bird Clinic in Kothanur, Bengaluru, with guidance on medicines, nutrition and preventive care.",
  },
  location: {
    key: 'location',
    path: '/location/kothanur-bengaluru',
    title: "Veterinary Clinic in Kothanur, Bengaluru | Liya's Animal & Bird Clinic",
    description:
      "Find Liya's Animal & Bird Clinic at Gubbi Cross on Hennur–Bagalur Main Road in Kothanur, Bengaluru. Address, hours, directions and appointment booking.",
  },
  contact: {
    key: 'contact',
    path: '/contact',
    title: "Contact Liya's Animal & Bird Clinic | Kothanur, Bengaluru",
    description:
      "Call, WhatsApp or email Liya's Animal & Bird Clinic in Kothanur, Bengaluru. See clinic hours, location, phone numbers and social links.",
  },
  reviews: {
    key: 'reviews',
    path: '/reviews',
    title: "Reviews | Liya's Animal & Bird Clinic, Kothanur, Bengaluru",
    description:
      "Read review highlights from pet parents who brought their parrots, birds and reptiles to Liya's Animal & Bird Clinic in Kothanur, Bengaluru.",
  },
  bookAppointment: {
    key: 'bookAppointment',
    path: '/book-appointment',
    title: "Book an Appointment | Liya's Animal & Bird Clinic, Kothanur",
    description:
      "Request an appointment at Liya's Animal & Bird Clinic in Kothanur, Bengaluru using our smart pet-specific intake form and send directly via WhatsApp.",
  },
  notFound: {
    key: 'notFound',
    path: '/404',
    title: "Page not found | Liya's Animal & Bird Clinic",
    description:
      "The page you're looking for has wandered off. Explore Liya's Animal & Bird Clinic services, location and contact details.",
  },
};

export interface PrerenderRoute {
  path: string;
  priority: string;
  changefreq: 'weekly' | 'monthly' | 'yearly';
}

export const ROUTE_PATHS: PrerenderRoute[] = [
  { path: '/', priority: '1.0', changefreq: 'weekly' },
  { path: '/about-us', priority: '0.8', changefreq: 'monthly' },
  { path: '/services', priority: '0.9', changefreq: 'monthly' },
  { path: '/services/avian-exotic-pet-care', priority: '0.9', changefreq: 'monthly' },
  { path: '/services/dog-cat-veterinary-care', priority: '0.8', changefreq: 'monthly' },
  { path: '/services/pet-grooming', priority: '0.7', changefreq: 'monthly' },
  { path: '/services/pet-vaccination', priority: '0.8', changefreq: 'monthly' },
  { path: '/services/pet-diagnostics-surgery', priority: '0.7', changefreq: 'monthly' },
  { path: '/services/pet-pharmacy', priority: '0.6', changefreq: 'monthly' },
  { path: '/location/kothanur-bengaluru', priority: '0.8', changefreq: 'monthly' },
  { path: '/contact', priority: '0.7', changefreq: 'monthly' },
  { path: '/reviews', priority: '0.6', changefreq: 'monthly' },
  { path: '/book-appointment', priority: '0.9', changefreq: 'weekly' },
];

export const PRERENDER_PATHS = [...ROUTE_PATHS.map((route) => route.path), '/404'];
