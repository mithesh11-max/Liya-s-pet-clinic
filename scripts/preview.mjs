#!/usr/bin/env node
/**
 * Tiny zero-dependency static preview server for the prerendered dist/ folder.
 *
 * Static hosts resolve clean URLs to their prerendered files:
 *   /about-us  ->  dist/about-us/index.html
 * Unknown routes receive dist/404.html with an HTTP 404 status, matching
 * Netlify / Vercel / Cloudflare Pages behaviour (Vite's own `vite preview`
 * would otherwise fall back to the SPA root index.html for every URL).
 *
 * Usage: node scripts/preview.mjs [--port 4173] [--host 127.0.0.1]
 */
import { createReadStream, existsSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const distDir = path.join(projectRoot, 'dist');

function readArg(flag, fallback) {
  const index = process.argv.indexOf(flag);
  if (index !== -1 && process.argv[index + 1]) return process.argv[index + 1];
  const prefixed = process.argv.find((arg) => arg.startsWith(`${flag}=`));
  if (prefixed) return prefixed.slice(flag.length + 1);
  return fallback;
}

const port = Number(readArg('--port', process.env.PORT || '4173'));
const host = readArg('--host', '127.0.0.1');

if (!existsSync(path.join(distDir, 'index.html'))) {
  console.error('dist/index.html was not found. Run "npm run build" first.');
  process.exit(1);
}

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
};

/** Resolve a request pathname to a real file inside dist/, or null. */
function resolveFile(pathname) {
  const relative = pathname.replace(/^\/+/, '');
  const candidates =
    relative === ''
      ? ['index.html']
      : relative.endsWith('/')
        ? [`${relative}index.html`]
        : [relative, `${relative}.html`, `${relative}/index.html`];

  for (const candidate of candidates) {
    const absolute = path.resolve(distDir, candidate);
    if (absolute !== distDir && !absolute.startsWith(distDir + path.sep)) continue;
    if (existsSync(absolute) && statSync(absolute).isFile()) return absolute;
  }
  return null;
}

function cacheControl(file, status) {
  if (status !== 200) return 'no-store';
  const relative = path.relative(distDir, file).replace(/\\/g, '/');
  if (relative.startsWith('assets/')) return 'public, max-age=31536000, immutable';
  if (relative.endsWith('.html')) return 'no-cache';
  return 'public, max-age=3600';
}

const server = createServer((request, response) => {
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    response.writeHead(405, { Allow: 'GET, HEAD', 'Content-Type': 'text/plain; charset=utf-8' });
    response.end('Method Not Allowed');
    return;
  }

  let pathname;
  try {
    pathname = decodeURIComponent(new URL(request.url ?? '/', 'http://localhost').pathname);
  } catch {
    pathname = null;
  }

  let status = 200;
  let file = pathname === null || pathname.includes('\0') ? null : resolveFile(pathname);

  if (!file) {
    status = 404;
    file = path.join(distDir, '404.html');
    if (!existsSync(file)) file = path.join(distDir, 'index.html');
  }

  const type = MIME_TYPES[path.extname(file).toLowerCase()] ?? 'application/octet-stream';
  const stats = statSync(file);
  response.writeHead(status, {
    'Content-Type': type,
    'Content-Length': stats.size,
    'Cache-Control': cacheControl(file, status),
    'X-Content-Type-Options': 'nosniff',
  });

  if (request.method === 'HEAD') {
    response.end();
    return;
  }
  createReadStream(file).pipe(response);
});

server.on('error', (error) => {
  if (error && error.code === 'EADDRINUSE') {
    console.error(`Port ${port} is already in use. Try: npm run preview -- --port 4174`);
  } else {
    console.error(error);
  }
  process.exit(1);
});

server.listen(port, host, () => {
  console.log(`\n  Prerendered site preview:  http://${host}:${port}/\n  Serving:                   ${distDir}\n  Press Ctrl+C to stop.\n`);
});
