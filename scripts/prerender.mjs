/**
 * Static prerender step.
 *
 * After `vite build` (client) and `vite build --ssr src/entry-server.tsx`
 * this script renders every indexable route to its own HTML file with a
 * complete <head> (title, description, canonical, Open Graph, Twitter) and
 * full body markup. It also emits sitemap.xml and robots.txt for the
 * configured production origin.
 *
 * Usage: node scripts/prerender.mjs
 */
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '..');
const distDir = path.join(projectRoot, 'dist');
const templatePath = path.join(distDir, 'index.html');
const serverEntryPath = path.join(projectRoot, 'dist-ssr', 'entry-server.js');

const { render, PRERENDER_PATHS, ROUTE_PATHS, SITE_URL } = await import(pathToFileURL(serverEntryPath).href);

const siteUrl = String(process.env.SITE_URL || SITE_URL || '').replace(/\/+$/, '');

function assert(condition, message) {
  if (!condition) {
    console.error(`✗ Prerender failed: ${message}`);
    process.exit(1);
  }
}

assert(templatePath, 'dist/index.html was not found. Run "vite build" first.');
assert(serverEntryPath, 'dist-ssr/entry-server.js was not found. Run the SSR build first.');

const template = await readFile(templatePath, 'utf8');
assert(template.includes('<!--app-head-->'), 'dist/index.html is missing the <!--app-head--> placeholder');
assert(template.includes('<div id="root"></div>'), 'dist/index.html is missing <div id="root"></div>');

const now = new Date();
const lastmod = now.toISOString().slice(0, 10);

function headFromHelmet(helmet) {
  if (!helmet) return '';
  return [
    helmet.title?.toString(),
    helmet.priority?.toString(),
    helmet.meta?.toString(),
    helmet.link?.toString(),
    helmet.script?.toString(),
    helmet.style?.toString(),
    helmet.noscript?.toString(),
    helmet.base?.toString(),
  ]
    .filter(Boolean)
    .join('\n    ');
}

function outputPathFor(routePath) {
  if (routePath === '/') return path.join(distDir, 'index.html');
  if (routePath === '/404') return path.join(distDir, '404.html');
  return path.join(distDir, routePath.replace(/^\/+/, ''), 'index.html');
}

const report = [];

for (const routePath of PRERENDER_PATHS) {
  const { html, helmet } = render(routePath);
  const head = headFromHelmet(helmet);

  const isNoindex = routePath === '/404';
  assert(html && html.length > 500, `rendered body for ${routePath} looks empty`);
  assert(head.includes('<title'), `rendered head for ${routePath} is missing <title>`);
  if (!isNoindex) {
    assert(head.includes('name="description"'), `rendered head for ${routePath} is missing meta description`);
    assert(head.includes('rel="canonical"'), `rendered head for ${routePath} is missing canonical link`);
  } else {
    assert(head.includes('noindex'), '404 page should be noindex');
  }

  let page = template.replace('<!--app-head-->', () => head);
  page = page.replace('<div id="root"></div>', () => `<div id="root">${html}</div>`);
  assert(!page.includes('<!--app-head-->'), `placeholder not replaced for ${routePath}`);

  const outFile = outputPathFor(routePath);
  await mkdir(path.dirname(outFile), { recursive: true });
  await writeFile(outFile, page, 'utf8');

  // Also write /404/index.html so hosts that map directory URLs serve the page.
  if (routePath === '/404') {
    const nested = path.join(distDir, '404', 'index.html');
    await mkdir(path.dirname(nested), { recursive: true });
    await writeFile(nested, page, 'utf8');
  }

  const titleMatch = head.match(/<title[^>]*>([\s\S]*?)<\/title>/);
  report.push({ routePath, title: titleMatch ? titleMatch[1].trim() : '(no title)', bytes: Buffer.byteLength(page) });
}

// sitemap.xml (indexable routes only)
const sitemapEntries = ROUTE_PATHS.map((route) => {
  const loc = `${siteUrl}${route.path === '/' ? '/' : route.path}`;
  return [
    '  <url>',
    `    <loc>${loc}</loc>`,
    `    <lastmod>${lastmod}</lastmod>`,
    `    <changefreq>${route.changefreq}</changefreq>`,
    `    <priority>${route.priority}</priority>`,
    '  </url>',
  ].join('\n');
}).join('\n');

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapEntries}\n</urlset>\n`;
await writeFile(path.join(distDir, 'sitemap.xml'), sitemap, 'utf8');

const robots = [
  'User-agent: *',
  'Allow: /',
  '',
  `Sitemap: ${siteUrl}/sitemap.xml`,
  '',
].join('\n');
await writeFile(path.join(distDir, 'robots.txt'), robots, 'utf8');

console.log(`\n✓ Prerendered ${report.length} routes for ${siteUrl}\n`);
for (const item of report) {
  console.log(`  ${item.routePath.padEnd(42)} ${String(item.bytes).padStart(7)} bytes  ${item.title}`);
}
console.log('\n  Wrote dist/sitemap.xml and dist/robots.txt');
