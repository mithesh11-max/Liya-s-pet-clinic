# Liya's Animal & Bird Clinic — Website

A playful, claymorphic marketing site for **Liya's Animal & Bird Clinic**, Kothanur, Bengaluru — built with React 18, TypeScript, Vite, Tailwind CSS, Framer Motion, GSAP (ScrollTrigger) and react-helmet-async. Every page is statically prerendered to real HTML with its own SEO head, structured data and clean URL.

## Quick start

```bash
npm install
npm run generate:assets   # creates icons, logo PNG, manifest and OG image (sharp)
npm run dev               # local dev server at http://localhost:5173
npm run build             # typecheck → client build → SSR build → static prerender
npm run preview           # serve the prerendered production build from dist/
```

> On Windows PowerShell use `npm.cmd` if script execution of `npm.ps1` is restricted.

### Scripts

| Script | What it does |
| --- | --- |
| `dev` | Vite dev server with HMR |
| `typecheck` | `tsc --noEmit` |
| `build` | `tsc --noEmit` → `vite build` → `vite build --ssr src/entry-server.tsx --outDir dist-ssr` → `node scripts/prerender.mjs` |
| `preview` | Serves the built `dist/` with clean-URL resolution and the prerendered 404 page (`scripts/preview.mjs`) |
| `generate:assets` | Regenerates `public/favicon.svg`, PNG icons, logo PNG, `site.webmanifest` and the 1200×630 OG image |
| `prerender` | Re-runs only the static prerender against an existing client + SSR build |

## Production domain

Canonicals, Open Graph URLs, JSON-LD, `sitemap.xml` and `robots.txt` derive from one origin. The default is `https://www.liyasvetclinic.com`; override it before building:

```bash
# .env (copy .env.example)
VITE_SITE_URL=https://your-final-domain.example
SITE_URL=https://your-final-domain.example
```

`VITE_SITE_URL` is read by the app (client + SSR builds); `SITE_URL` is read by `scripts/prerender.mjs` for the sitemap and robots file. Use the same value for both, without a trailing slash.

## Routes

All of these are indexable and prerendered to their own `index.html`:

| Route | Page |
| --- | --- |
| `/` | Home |
| `/about-us` | About the clinic & Dr. Abhishek Gupta (`#dr-abhishek-gupta`) |
| `/services` | Services overview & care guide directory |
| `/services/avian-exotic-pet-care` | Birds, rabbits, tortoises & reptiles |
| `/services/dog-cat-veterinary-care` | Dogs, cats, consultations, surgery & nutrition |
| `/services/pet-grooming` | Grooming, ear/nail care & boarding |
| `/services/pet-vaccination` | Vaccination, boosters & deworming |
| `/services/pet-diagnostics-surgery` | Diagnostics, X-ray, surgery & aftercare |
| `/services/pet-pharmacy` | In-house pharmacy & pet store |
| `/location/kothanur-bengaluru` | Location, directions & nearby areas |
| `/contact` | Contact channels & hours |
| `/reviews` | Review highlights (linked to the Google listing) |
| `/404` + unknown URLs | Friendly not-found page (`noindex`) |

`dist/sitemap.xml` lists the 12 indexable routes; `dist/robots.txt` points at it.

## SEO architecture

- **Per-page `<Seo>`** (`src/components/ui/Seo.tsx`) renders title, meta description, robots, canonical, Open Graph, Twitter card, geo meta and theme colour through `react-helmet-async`.
- **Structured data** (`src/data/schema.ts` + `<JsonLd>`) emits `VeterinaryCare`/`LocalBusiness` (with address, coordinates, hours, `sameAs`, `areaServed` and `hasOfferCatalog`), `WebSite`, `Physician` (Dr. Abhishek Gupta), `BreadcrumbList`, `Service`, `ItemList`, `FAQPage` and page-type schemas (`AboutPage`, `CollectionPage`, `ContactPage`, `WebPage`).
- **Ratings and reviews are never marked up.** The 4.7 rating and “560+ reviews” are shown visually and linked to the clinic's Google Maps listing. The three testimonial quotes are published without reviewer names and without `AggregateRating` or `Review` JSON-LD.
- **Static prerender** (`scripts/prerender.mjs`) injects Helmet's title/meta/link tags into `dist/index.html`'s `<!--app-head-->` and the rendered app into `#root`, writing clean directory URLs (`dist/about-us/index.html`, etc.) plus `dist/404.html`.
- **Hydration** — `src/main.tsx` hydrates prerendered markup and falls back to `createRoot` in the bare dev shell.
- **Headings** follow one `h1` per page with logical `h2`/`h3` sections; every page has visible breadcrumbs (except Home and 404).
- **No hidden keyword blocks.** Location/service terms appear only in visible, useful copy and the visible “Popular searches” accordion.

### No-JavaScript fallback

`index.html` includes a `<noscript>` style that reveals `[data-reveal]` content and hides the loader/paw-trail overlays, so prerendered HTML remains readable without JavaScript. JSON-LD is embedded in the body.

## Content integrity

All business details live in `src/data/`:

- `site.ts` — NAP, phones, email, hours, coordinates, place ID, social links, nearby areas, tagged WhatsApp link helper.
- `content.ts` — patient categories, values, the three exact testimonials, six pricing items + disclaimer, 12 homepage FAQs, five popular-search groups, appointment checklist.
- `services.ts` — seven service cards and six full service-page datasets.
- `routes.ts` — page titles/descriptions and route list.

The clinic is explicitly described as **not a 24-hour emergency hospital**, and hours copy asks visitors to confirm availability, especially on Wednesdays. DNA sexing is phrased as arrangeable after confirming availability and the process.

## Art & motion

- **Clay characters**: hand-built inline SVG components in `src/components/clay/` (puppy, Shih Tzu, Persian kitten, fluffy kitten, cockatiel, African grey, conure, macaw, rabbit, tortoise, turtle, reptile, veterinarian) sharing gradients from `ClayDefs`. Seven unique service scenes live in `ServiceScene.tsx`.
- **Logo**: `src/components/ui/Logo.tsx` recreates the supplied blue medical-cross logo with white dog, cat and bird silhouettes; the same paths generate the favicon, PWA icons and schema logo PNG in `scripts/generate-assets.mjs`.
- **Motion**: Framer Motion for reveals, hero choreography, spring buttons, route transitions, animated rating stars, the once-per-session greeting and mobile menu; CSS keyframes for looping clay idle animations (blink, wag, flap, breathe, ear wiggle, tortoise peek, bubbles, drift/twinkle decor); GSAP `ScrollTrigger` (lazily imported) adds layered parallax to the “Why choose us” clay family; scroll-velocity paw prints appear along the viewport edges on desktop; a short first-visit loader (once per session) and mouse-parallax hero complete the experience.
- **Reduced motion**: `MotionConfig reducedMotion="user"`, JavaScript guards for parallax/GSAP/paw trail/greeting/loader, and `prefers-reduced-motion` CSS rules shut down non-essential movement.

## Deployment

The build outputs a fully static `dist/` directory. Recommended hosts: Netlify, Cloudflare Pages, Vercel or any static host with clean URLs and a custom 404.

- `public/_headers` — cache rules for Netlify / Cloudflare Pages.
- `vercel.json` — `cleanUrls`, `trailingSlash: false` and cache headers for Vercel.
- `dist/404.html` — prerendered not-found page (Netlify, Vercel, Cloudflare and most static hosts serve it automatically with a 404 status).
- SPA-style fallback is optional: because every route is prerendered as a real `index.html`, deep links work without a rewrite. Unknown paths should serve `404.html` rather than silently returning the homepage.

Build command: `npm run build` · Publish directory: `dist`.

> `scripts/generate-assets.mjs` is a dev-time script. Run it once after cloning if `public/images/*` or the icons are missing; their committed outputs are served as-is.

## Project structure

```
index.html                 HTML shell with <!--app-head--> placeholder + no-JS styles
src/
  App.tsx                  Shell, route table, animated route transitions, global overlays
  main.tsx                 Browser entry (fonts, CSS, hydration)
  entry-server.tsx         SSR entry used by scripts/prerender.mjs
  data/                    site facts, content, services, routes, schema builders
  components/
    clay/                  inline SVG clay characters, scenes and shared gradients
    ui/                    buttons, headings, accordion, breadcrumbs, stars, icons, SEO, etc.
    layout/                floating pill navbar, footer
    global/                loader, greeting, paw trail, scroll manager, mobile WhatsApp CTA
    sections/              homepage sections
  pages/                   Home, About, Services, ServicePage template, Location, Contact,
                           Reviews, NotFound
  lib/                     motion presets, utilities
  styles/index.css         Tailwind layers + clay animation system
scripts/
  generate-assets.mjs      sharp-powered icons, logo PNG, manifest and OG image
  prerender.mjs            static route prerender + sitemap.xml + robots.txt
  preview.mjs              local static server for dist/ (clean URLs + 404)
```
