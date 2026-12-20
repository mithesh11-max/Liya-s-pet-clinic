import { OG_IMAGE } from './routes';
import { SITE_URL, site } from './site';
import { services, servicePageList, type ServicePageContent } from './services';

const ORG_ID = `${SITE_URL}/#clinic`;
const WEBSITE_ID = `${SITE_URL}/#website`;
export const LOGO_IMAGE = '/images/liyas-animal-bird-clinic-logo.png';

export function absUrl(path: string): string {
  if (path === '/') return `${SITE_URL}/`;
  return `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`;
}

/** VeterinaryCare + LocalBusiness node built only from verified clinic data. */
export function clinicSchema(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': ['VeterinaryCare', 'LocalBusiness'],
    '@id': ORG_ID,
    name: site.name,
    alternateName: site.altName,
    description: site.description,
    url: absUrl('/'),
    image: [absUrl(OG_IMAGE)],
    logo: {
      '@type': 'ImageObject',
      url: absUrl(LOGO_IMAGE),
      width: 512,
      height: 512,
    },
    telephone: site.phonePrimaryRaw,
    email: site.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: site.address.schemaStreet,
      addressLocality: site.address.city,
      addressRegion: site.address.region,
      postalCode: site.address.postalCode,
      addressCountry: site.address.country,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: site.coordinates.lat,
      longitude: site.coordinates.lng,
    },
    hasMap: site.maps.place,
    openingHoursSpecification: site.hours.schema.map((slot) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: slot.days.map((day) => `https://schema.org/${day}`),
      opens: slot.opens,
      closes: slot.closes,
    })),
    sameAs: [site.social.instagram, site.social.facebook, site.maps.place],
    areaServed: [...site.serviceArea],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Veterinary services',
      itemListElement: services.map((service) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: service.title,
          description: service.summary,
          url: absUrl(service.href.split('#')[0]),
        },
      })),
    },
  };
}

export function websiteSchema(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: absUrl('/'),
    name: site.name,
    description: site.description,
    inLanguage: 'en-IN',
    publisher: { '@id': ORG_ID },
  };
}

export function doctorSchema(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': `${SITE_URL}/about-us#dr-abhishek-gupta`,
    name: site.doctor.name,
    jobTitle: site.doctor.role,
    description: site.doctor.bio,
    url: `${SITE_URL}/about-us#dr-abhishek-gupta`,
    worksFor: { '@id': ORG_ID },
  };
}

export function breadcrumbSchema(items: Array<{ name: string; path: string }>): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absUrl(item.path),
    })),
  };
}

export function faqSchema(faqs: Array<{ question: string; answer: string }>): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

export function serviceSchema(content: ServicePageContent): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${absUrl(content.slug)}#service`,
    name: content.highlight,
    serviceType: content.eyebrow,
    description: content.description,
    url: absUrl(content.slug),
    provider: { '@id': ORG_ID },
    areaServed: [...site.serviceArea],
  };
}

interface WebPageSchemaInput {
  type?: 'WebPage' | 'AboutPage' | 'ContactPage' | 'CollectionPage';
  path: string;
  name: string;
  description: string;
  primaryImage?: string;
}

export function webPageSchema({
  type = 'WebPage',
  path,
  name,
  description,
  primaryImage,
}: WebPageSchemaInput): Record<string, unknown> {
  const url = absUrl(path);
  return {
    '@context': 'https://schema.org',
    '@type': type,
    '@id': `${url}#webpage`,
    url,
    name,
    description,
    inLanguage: 'en-IN',
    isPartOf: { '@id': WEBSITE_ID },
    about: { '@id': ORG_ID },
    ...(primaryImage ? { primaryImageOfPage: absUrl(primaryImage) } : {}),
  };
}

export function serviceItemListSchema(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Veterinary services at Liya’s Animal & Bird Clinic',
    itemListElement: servicePageList.map((page, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: page.highlight,
      url: absUrl(page.slug),
    })),
  };
}
