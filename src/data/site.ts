const rawSiteUrl = (import.meta.env.VITE_SITE_URL as string | undefined) || 'https://www.liyasvetclinic.com';

/**
 * Canonical origin for this website.
 * Set VITE_SITE_URL (and SITE_URL for build scripts) to the final production
 * domain before deploying so canonicals, Open Graph URLs and the sitemap match.
 */
export const SITE_URL = rawSiteUrl.replace(/\/+$/, '');

export const site = {
  name: "Liya's Animal & Bird Clinic",
  legalName: "Liya's Animal & Bird Clinic",
  altName: "Liya's Pet Clinic",
  shortName: "Liya's",
  tagline: "Every little life matters. ♡",
  mission:
    "Compassionate, specialized care for every life that walks, flies, crawls, or hops through our doors.",
  description:
    "Liya's Animal & Bird Clinic is a veterinary clinic in Kothanur, Bengaluru, offering compassionate care for dogs, cats, birds, parrots and exotic companions, led by Dr. Abhishek Gupta.",
  doctor: {
    name: 'Dr. Abhishek Gupta',
    role: 'Lead Veterinarian',
    bio: "Dr. Abhishek Gupta leads Liya's Animal & Bird Clinic with a gentle, practical approach to veterinary medicine. His work brings together routine companion-animal care and a special focus on birds and exotic pets.",
  },
  phonePrimary: '+91 86609 87779',
  phonePrimaryRaw: '+918660987779',
  phonePrimaryHref: 'tel:+918660987779',
  phoneSecondary: '+91 81052 82402',
  phoneSecondaryRaw: '+918105282402',
  phoneSecondaryHref: 'tel:+918105282402',
  email: 'liyasvetclinic@gmail.com',
  emailHref: 'mailto:liyasvetclinic@gmail.com',
  whatsappBase: 'https://wa.me/918660987779',
  whatsappDefaultMessage:
    "Hello Liya's Animal & Bird Clinic! I'd like to book an appointment for my pet.",
  address: {
    line1: '#56/47, 1st Main Road',
    line2: 'Hennur–Bagalur Main Road',
    line3: 'Gubbi Cross, DR Bendre Layout',
    locality: 'Kothanur',
    city: 'Bengaluru',
    region: 'Karnataka',
    postalCode: '560077',
    country: 'IN',
    landmark: 'Hennur–Bagalur Main Road · Gubbi Cross',
    lines: [
      '#56/47, 1st Main Road',
      'Hennur–Bagalur Main Road',
      'Gubbi Cross, DR Bendre Layout',
      'Kothanur, Bengaluru,',
      'Karnataka 560077',
    ],
    schemaStreet:
      '#56/47, 1st Main Road, Hennur–Bagalur Main Road, Gubbi Cross, DR Bendre Layout, Kothanur',
  },
  hours: {
    days: 'Monday – Sunday',
    morning: '9:30 AM – 2:00 PM',
    evening: '4:30 PM – 8:00 PM',
    note: 'Please call or WhatsApp to confirm availability, especially on Wednesdays.',
    schema: [
      { days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'], opens: '09:30', closes: '14:00' },
      { days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'], opens: '16:30', closes: '20:00' },
    ],
  },
  coordinates: {
    lat: 13.0673035,
    lng: 77.6507235,
    source: 'Google Maps business listing',
  },
  placeId: 'ChIJ1Qy8ORUZrjsR0wrkMvQcz_0',
  maps: {
    place: 'https://maps.app.goo.gl/r85H4HSP67Qf14sS9',
    directions:
      'https://www.google.com/maps/dir/?api=1&destination=13.0673035,77.6507235&destination_place_id=ChIJ1Qy8ORUZrjsR0wrkMvQcz_0',
    embed:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2500!2d77.6507235!3d13.0673035!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae191539bc0cd5%3A0xfdcf1cf432e40ad3!2sLiya%27s%20Animal%20and%20Bird%20Clinic!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin',
    search:
      'https://www.google.com/maps/search/?api=1&query=Liya%27s+Animal+%26+Bird+Clinic+Kothanur+Bengaluru&query_place_id=ChIJ1Qy8ORUZrjsR0wrkMvQcz_0',
    reviews: 'https://maps.app.goo.gl/r85H4HSP67Qf14sS9',
  },
  rating: {
    value: 4.7,
    count: '560+',
    label: '4.7-star rating',
    reviewsLabel: '560+ reviews',
  },
  social: {
    instagram: 'https://www.instagram.com/liyasvetclinic/',
    facebook: 'https://www.facebook.com/liyasvetclinic/',
    instagramHandle: '@liyasvetclinic',
  },
  nearbyAreas: [
    'Kothanur',
    'Hennur',
    'Kalyan Nagar',
    'HBR Layout',
    'Horamavu',
    'Thanisandra',
    'Babusapalya',
    'Banaswadi',
    'Nagawara',
    'North Bengaluru',
  ],
  serviceArea: [
    'Kothanur',
    'Hennur',
    'Kalyan Nagar',
    'HBR Layout',
    'Horamavu',
    'Thanisandra',
    'Babusapalya',
    'Banaswadi',
    'Nagawara',
    'North Bengaluru',
    'Bengaluru',
  ],
  hoursSummary: 'Open all days · 9:30 AM – 2:00 PM and 4:30 PM – 8:00 PM',
} as const;

export function whatsappUrl(message?: string): string {
  const text = message || site.whatsappDefaultMessage;
  return `${site.whatsappBase}?text=${encodeURIComponent(text)}`;
}

export function fullAddress(): string {
  return `${site.address.line1}, ${site.address.line2}, ${site.address.line3}, ${site.address.locality}, ${site.address.city}, ${site.address.region} ${site.address.postalCode}`;
}

export function telDisplay(raw: string): string {
  return raw;
}
