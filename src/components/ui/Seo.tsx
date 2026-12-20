import { Helmet } from 'react-helmet-async';
import { OG_IMAGE, PAGE_META, type PageKey } from '../../data/routes';
import { SITE_URL, site } from '../../data/site';

interface SeoProps {
  page: PageKey;
  /** Route path used for canonical + og:url. Defaults to the page's own path. */
  path?: string;
  /** Optional overrides (use sparingly — titles/descriptions live in routes.ts). */
  title?: string;
  description?: string;
  noindex?: boolean;
  ogType?: 'website' | 'article';
}

/**
 * Per-page document head: title, meta description, robots, canonical,
 * Open Graph, Twitter card and theme colour. Prerendered into static HTML.
 */
export function Seo({ page, path, title, description, noindex = false, ogType = 'website' }: SeoProps) {
  const meta = PAGE_META[page];
  const finalTitle = title ?? meta.title;
  const finalDescription = description ?? meta.description;
  const routePath = path ?? meta.path;
  const isHome = routePath === '/';
  const canonical = noindex ? undefined : `${SITE_URL}${isHome ? '/' : routePath}`;
  const ogImage = `${SITE_URL}${OG_IMAGE}`;
  const ogImageAlt =
    "Liya's Animal & Bird Clinic, Kothanur, Bengaluru — clay puppy, kitten, cockatiel and tortoise illustration";

  return (
    <Helmet prioritizeSeoTags>
      <title>{finalTitle}</title>
      <meta name="description" content={finalDescription} />
      <meta
        name="robots"
        content={noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large, max-snippet:-1'}
      />
      {canonical ? <link rel="canonical" href={canonical} /> : null}

      <meta property="og:type" content={ogType} />
      <meta property="og:site_name" content={site.name} />
      <meta property="og:locale" content="en_IN" />
      <meta property="og:title" content={finalTitle} />
      <meta property="og:description" content={finalDescription} />
      {canonical ? <meta property="og:url" content={canonical} /> : null}
      <meta property="og:image" content={ogImage} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content={ogImageAlt} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={finalTitle} />
      <meta name="twitter:description" content={finalDescription} />
      <meta name="twitter:image" content={ogImage} />
      <meta name="twitter:image:alt" content={ogImageAlt} />

      <meta name="geo.region" content="IN-KA" />
      <meta name="geo.placename" content="Kothanur, Bengaluru, Karnataka" />
      <meta name="geo.position" content={`${site.coordinates.lat};${site.coordinates.lng}`} />
      <meta name="ICBM" content={`${site.coordinates.lat}, ${site.coordinates.lng}`} />
    </Helmet>
  );
}
