/**
 * Generates raster brand assets from hand-built SVG using sharp:
 *   public/favicon.svg
 *   public/apple-touch-icon.png (180×180)
 *   public/icon-192.png, public/icon-512.png
 *   public/images/liyas-animal-bird-clinic-logo.png (512×512)
 *   public/images/liyas-animal-bird-clinic-kothanur-og.png (1200×630)
 *
 * Usage: npm run generate:assets
 */
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '..');
const publicDir = path.join(projectRoot, 'public');
const imagesDir = path.join(publicDir, 'images');

await mkdir(imagesDir, { recursive: true });

/* ------------------------------------------------------------------ */
/* Logo mark (matches src/components/ui/Logo.tsx)                      */
/* ------------------------------------------------------------------ */

const logoInner = `
  <rect x="0" y="0" width="120" height="120" rx="26" fill="#0A78BD" />
  <rect x="1.5" y="1.5" width="117" height="117" rx="24.5" fill="none" stroke="#FFFFFF" stroke-opacity="0.16" stroke-width="3" />
  <path fill-rule="evenodd" fill="#FFFFFF" d="M49 8 L71 8 Q80 8 80 17 L80 40 L103 40 Q112 40 112 49 L112 71 Q112 80 103 80 L80 80 L80 103 Q80 112 71 112 L49 112 Q40 112 40 103 L40 80 L17 80 Q8 80 8 71 L8 49 Q8 40 17 40 L40 40 L40 17 Q40 8 49 8 Z M49 14 Q46 14 46 17 L46 46 L17 46 Q14 46 14 49 L14 71 Q14 74 17 74 L46 74 L46 103 Q46 106 49 106 L71 106 Q74 106 74 103 L74 74 L103 74 Q106 74 106 71 L106 49 Q106 46 103 46 L74 46 L74 17 Q74 14 71 14 Z" />
  <path fill="#FFFFFF" d="M58 68 C55 63 57 58 63 56 C66 50 73 47 80 49 C82 45 84 41 86 39 C89 41 90 46 90 50 C96 54 98 61 95 68 C92 74 86 77 80 77 C76 77 72 76 69 73 C65 73 61 71 58 68 Z" />
  <path fill="#FFFFFF" d="M66 74 C61 80 55 89 53 100 C52 105 52 112 52 112 L77 112 C77 101 78 90 81 78 C76 78 70 77 66 74 Z" />
  <path fill="#FFFFFF" d="M88 49 C95 51 98 60 94 68 C92 72 89 71 89 67 C89 61 87 55 84 52 Z" />
  <path fill="#FFFFFF" d="M31 52 C29 46 29 40 30 37 C34 39 37 44 39 49 C42 48 46 47 49 49 C50 43 50 37 49 33 C53 36 55 44 55 51 C59 56 61 62 61 67 C61 73 56 78 49 79 C41 80 34 77 31 71 C28 65 29 58 31 52 Z" />
  <path fill="#FFFFFF" d="M36 75 C30 84 30 98 34 108 L34 112 L48 112 C45 102 44 90 47 80 Z" />
  <path fill="#FFFFFF" d="M45 24 C52 21 58 22 62 26 C64 21 68 16 73 14 C73 20 71 25 67 28 C71 30 76 30 81 29 C77 34 72 37 66 38 C61 43 53 45 45 43 C48 40 50 37 51 34 C48 32 46 28 45 24 Z" />
`;

const logoMarkSvg = (size = 512, opts = {}) => {
  const { pad = 0, solidBackground = false } = opts;
  const inner = `translate(${pad} ${pad}) scale(${(120 - pad * 2) / 120})`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 120 120">
    ${solidBackground ? `<rect width="120" height="120" fill="#0A78BD" rx="0" />` : ''}
    <g transform="${inner}">${logoInner}</g>
  </svg>`;
};

/* ------------------------------------------------------------------ */
/* Output: logo icons                                                  */
/* ------------------------------------------------------------------ */

await writeFile(path.join(publicDir, 'favicon.svg'), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">${logoInner}</svg>\n`, 'utf8');
await sharp(Buffer.from(logoMarkSvg(512))).png().toFile(path.join(imagesDir, 'liyas-animal-bird-clinic-logo.png'));
await sharp(Buffer.from(logoMarkSvg(512))).resize(512, 512).png().toFile(path.join(publicDir, 'icon-512.png'));
await sharp(Buffer.from(logoMarkSvg(512))).resize(192, 192).png().toFile(path.join(publicDir, 'icon-192.png'));
// Apple touch icons should be opaque, so render the full-bleed blue mark with a small inset.
await sharp(Buffer.from(logoMarkSvg(180, { pad: 20, solidBackground: true }))).resize(180, 180).png().toFile(path.join(publicDir, 'apple-touch-icon.png'));

/* ------------------------------------------------------------------ */
/* Output: Open Graph / social share card (1200×630)                   */
/* ------------------------------------------------------------------ */

const starPath = (cx, cy, r) => {
  const points = [];
  for (let i = 0; i < 10; i += 1) {
    const radius = i % 2 === 0 ? r : r * 0.45;
    const angle = (Math.PI / 5) * i - Math.PI / 2;
    points.push(`${(cx + Math.cos(angle) * radius).toFixed(1)},${(cy + Math.sin(angle) * radius).toFixed(1)}`);
  }
  return `M${points.join(' L')} Z`;
};

const ogSvg = `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="bgGrad" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#F7F5E7" />
      <stop offset="1" stop-color="#F2F0DE" />
    </linearGradient>
    <linearGradient id="panelGrad" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#1B4190" />
      <stop offset="0.5" stop-color="#0C2A66" />
      <stop offset="1" stop-color="#081F5C" />
    </linearGradient>
    <radialGradient id="blobGrad" cx="0.35" cy="0.25" r="0.85">
      <stop offset="0" stop-color="#F0F7FF" />
      <stop offset="0.55" stop-color="#D0E3FF" />
      <stop offset="1" stop-color="#E9E5CC" />
    </radialGradient>
    <linearGradient id="puppyFur" x1="0" y1="0" x2="0.6" y2="1">
      <stop offset="0" stop-color="#F8DFA6" />
      <stop offset="1" stop-color="#E3B163" />
    </linearGradient>
    <linearGradient id="puppyLight" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#FFF3D6" />
      <stop offset="1" stop-color="#F3D38F" />
    </linearGradient>
    <linearGradient id="catFur" x1="0" y1="0" x2="0.6" y2="1">
      <stop offset="0" stop-color="#F6EEE3" />
      <stop offset="1" stop-color="#D8C3AE" />
    </linearGradient>
    <linearGradient id="birdBody" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#A9B7CC" />
      <stop offset="1" stop-color="#6E819E" />
    </linearGradient>
    <linearGradient id="birdHead" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#FFE27A" />
      <stop offset="1" stop-color="#F3BE45" />
    </linearGradient>
    <linearGradient id="shellGrad" x1="0" y1="0" x2="0.4" y2="1">
      <stop offset="0" stop-color="#B8C987" />
      <stop offset="1" stop-color="#7E9455" />
    </linearGradient>
    <linearGradient id="tortoiseSkin" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#B7CE9A" />
      <stop offset="1" stop-color="#86A26A" />
    </linearGradient>
    <pattern id="dots" width="34" height="34" patternUnits="userSpaceOnUse">
      <circle cx="6" cy="6" r="2.4" fill="#081F5C" opacity="0.1" />
    </pattern>
  </defs>

  <!-- background -->
  <rect width="1200" height="630" fill="url(#bgGrad)" />
  <rect width="1200" height="630" fill="url(#dots)" />
  <ellipse cx="980" cy="130" rx="300" ry="200" fill="#D0E3FF" opacity="0.55" />
  <ellipse cx="1160" cy="560" rx="260" ry="200" fill="#E9E5CC" opacity="0.9" />

  <!-- left midnight panel -->
  <rect x="46" y="46" width="548" height="538" rx="58" fill="url(#panelGrad)" />
  <rect x="47.5" y="47.5" width="545" height="535" rx="56.5" fill="none" stroke="#FFFFFF" stroke-opacity="0.14" stroke-width="3" />
  <g opacity="0.09">
    <circle cx="530" cy="110" r="14" fill="#F2F0DE" />
    <circle cx="560" cy="110" r="14" fill="#F2F0DE" />
    <circle cx="545" cy="92" r="14" fill="#F2F0DE" />
    <circle cx="514" cy="132" r="14" fill="#F2F0DE" />
    <circle cx="576" cy="132" r="14" fill="#F2F0DE" />
  </g>
  <circle cx="520" cy="500" r="110" fill="#0A78BD" opacity="0.25" />

  <!-- logo mark -->
  <g transform="translate(92 84) scale(0.74)">${logoInner}</g>
  <text x="204" y="128" font-family="Segoe UI, Trebuchet MS, Arial, sans-serif" font-size="22" font-weight="700" letter-spacing="3.4" fill="#D0E3FF">KOTHANUR · BENGALURU</text>
  <text x="204" y="164" font-family="Segoe UI, Trebuchet MS, Arial, sans-serif" font-size="20" font-weight="600" fill="#F2F0DE" opacity="0.72">Veterinary clinic for every companion</text>

  <!-- headline -->
  <text x="92" y="304" font-family="Segoe UI, Trebuchet MS, Arial, sans-serif" font-size="76" font-weight="800" fill="#F2F0DE" letter-spacing="-1.5">Liya&#8217;s Animal</text>
  <text x="92" y="382" font-family="Segoe UI, Trebuchet MS, Arial, sans-serif" font-size="76" font-weight="800" fill="#F2F0DE" letter-spacing="-1.5">&amp; Bird Clinic</text>

  <text x="92" y="436" font-family="Segoe UI, Trebuchet MS, Arial, sans-serif" font-size="30" font-weight="700" fill="#D0E3FF">Little paws. Big love.</text>

  <!-- service chips -->
  <g font-family="Segoe UI, Trebuchet MS, Arial, sans-serif" font-size="19" font-weight="700" fill="#F2F0DE">
    <rect x="92" y="462" width="126" height="40" rx="20" fill="#FFFFFF" fill-opacity="0.09" stroke="#FFFFFF" stroke-opacity="0.14" stroke-width="2" />
    <text x="155" y="488" text-anchor="middle">Dogs &amp; cats</text>
    <rect x="228" y="462" width="94" height="40" rx="20" fill="#FFFFFF" fill-opacity="0.09" stroke="#FFFFFF" stroke-opacity="0.14" stroke-width="2" />
    <text x="275" y="488" text-anchor="middle">Birds</text>
    <rect x="332" y="462" width="112" height="40" rx="20" fill="#FFFFFF" fill-opacity="0.09" stroke="#FFFFFF" stroke-opacity="0.14" stroke-width="2" />
    <text x="388" y="488" text-anchor="middle">Exotics</text>
  </g>

  <!-- bottom rating & booking -->
  <g transform="translate(92 522)">
    <g fill="#D0E3FF">
      ${[0, 1, 2, 3, 4].map((i) => `<path d="${starPath(14 + i * 28, 14, 12)}" />`).join('')}
    </g>
    <text x="160" y="22" font-family="Segoe UI, Trebuchet MS, Arial, sans-serif" font-size="23" font-weight="800" fill="#F2F0DE">4.7 · 560+ Google reviews</text>
  </g>

  <!-- right clay stage -->
  <g transform="translate(0 6)">
    <ellipse cx="906" cy="332" rx="252" ry="246" fill="url(#blobGrad)" stroke="#FFFFFF" stroke-width="6" />
    <ellipse cx="820" cy="196" rx="78" ry="46" fill="#FFFFFF" opacity="0.5" transform="rotate(-24 820 196)" />
    <ellipse cx="906" cy="540" rx="210" ry="38" fill="#081F5C" opacity="0.1" />

    <!-- tortoise (peeking, bottom left) -->
    <g transform="translate(670 438)">
      <ellipse cx="86" cy="92" rx="86" ry="20" fill="#081F5C" opacity="0.12" />
      <path d="M40 82 C34 96 36 104 48 106 L86 106 C98 104 102 92 96 80 Z" fill="url(#tortoiseSkin)" />
      <path d="M146 78 C168 74 180 66 184 56 C188 44 180 32 168 32 C156 32 150 42 148 56 Z" fill="url(#tortoiseSkin)" />
      <circle cx="171" cy="44" r="5.5" fill="#1B2333" />
      <circle cx="172.6" cy="42.4" r="1.8" fill="#FFFFFF" />
      <path d="M184 58 C190 58 192 62 186 64 C180 66 176 64 174 60 Z" fill="#E9E5CC" opacity="0.75" />
      <path d="M8 84 C8 36 48 8 96 8 C144 8 178 38 176 84 C176 94 168 98 156 98 L26 98 C14 98 8 94 8 84 Z" fill="url(#shellGrad)" />
      <path d="M38 74 C40 44 64 24 96 24 C128 24 150 44 152 74 C152 84 146 88 136 88 L54 88 C44 88 38 84 38 74 Z" fill="#94AA64" opacity="0.65" />
      <g fill="none" stroke="#5F7440" stroke-width="5" stroke-linecap="round" opacity="0.7">
        <path d="M96 26 L96 86 M60 34 L76 86 M132 34 L116 86 M28 62 L164 62" />
      </g>
      <path d="M42 44 C58 26 78 17 98 17" fill="none" stroke="#FFFFFF" stroke-opacity="0.5" stroke-width="7" stroke-linecap="round" />
      <ellipse cx="44" cy="100" rx="20" ry="11" fill="#9CB57F" />
      <ellipse cx="146" cy="100" rx="20" ry="11" fill="#9CB57F" />
    </g>

    <!-- persian kitten (left) -->
    <g transform="translate(704 250)">
      <ellipse cx="88" cy="176" rx="68" ry="15" fill="#081F5C" opacity="0.1" />
      <path d="M40 160 C38 128 56 112 88 112 C120 112 138 128 136 160 C136 174 122 180 88 180 C54 180 40 174 40 160 Z" fill="url(#catFur)" />
      <path d="M36 70 C26 44 30 22 42 18 C54 16 68 36 72 56 Z" fill="url(#catFur)" />
      <path d="M44 58 C39 42 42 32 47 30 C53 32 59 42 62 54 Z" fill="#E7B5AE" opacity="0.8" />
      <path d="M140 70 C150 44 146 22 134 18 C122 16 108 36 104 56 Z" fill="url(#catFur)" />
      <path d="M132 58 C137 42 134 32 129 30 C123 32 117 42 114 54 Z" fill="#E7B5AE" opacity="0.8" />
      <ellipse cx="88" cy="94" rx="62" ry="52" fill="url(#catFur)" />
      <ellipse cx="88" cy="108" rx="34" ry="26" fill="#FBF5EC" opacity="0.85" />
      <g fill="#1B2333">
        <ellipse cx="66" cy="90" rx="7.5" ry="9.5" />
        <ellipse cx="110" cy="90" rx="7.5" ry="9.5" />
      </g>
      <circle cx="68.5" cy="86.5" r="2.8" fill="#FFFFFF" />
      <circle cx="112.5" cy="86.5" r="2.8" fill="#FFFFFF" />
      <path d="M81 106 C83 102 93 102 95 106 C94 112 90 115 88 115 C86 115 82 112 81 106 Z" fill="#E7A19A" />
      <path d="M88 115 C88 121 83 124 78 123 M88 115 C88 121 93 124 98 123" fill="none" stroke="#8A6A5C" stroke-width="3" stroke-linecap="round" />
      <g stroke="#B79882" stroke-width="2.6" stroke-linecap="round" opacity="0.75">
        <path d="M50 104 L26 100 M50 112 L28 114 M126 104 L150 100 M126 112 L148 114" />
      </g>
      <ellipse cx="52" cy="106" rx="8" ry="5" fill="#E7B5AE" opacity="0.55" />
      <ellipse cx="124" cy="106" rx="8" ry="5" fill="#E7B5AE" opacity="0.55" />
      <path d="M54 138 C62 132 114 132 122 138 C120 166 108 176 88 176 C68 176 56 166 54 138 Z" fill="#FBF5EC" opacity="0.9" />
    </g>

    <!-- golden puppy (center front) -->
    <g transform="translate(760 232)">
      <ellipse cx="120" cy="296" rx="112" ry="20" fill="#081F5C" opacity="0.12" />
      <!-- body -->
      <path d="M44 292 C40 232 72 192 120 192 C168 192 200 232 196 292 Z" fill="url(#puppyFur)" />
      <ellipse cx="120" cy="256" rx="44" ry="42" fill="url(#puppyLight)" />
      <!-- ears -->
      <path d="M52 92 C14 96 2 146 22 196 C32 220 58 214 62 186 C66 156 68 118 66 100 Z" fill="#C98F45" />
      <path d="M188 92 C226 96 238 146 218 196 C208 220 182 214 178 186 C174 156 172 118 174 100 Z" fill="#C98F45" />
      <!-- head -->
      <ellipse cx="120" cy="128" rx="84" ry="76" fill="url(#puppyFur)" />
      <ellipse cx="120" cy="152" rx="46" ry="38" fill="url(#puppyLight)" />
      <!-- eyes -->
      <g fill="#1B2333">
        <ellipse cx="88" cy="120" rx="10" ry="12.5" />
        <ellipse cx="152" cy="120" rx="10" ry="12.5" />
      </g>
      <circle cx="91.5" cy="115.5" r="3.6" fill="#FFFFFF" />
      <circle cx="155.5" cy="115.5" r="3.6" fill="#FFFFFF" />
      <circle cx="84.5" cy="125" r="1.8" fill="#FFFFFF" opacity="0.7" />
      <circle cx="148.5" cy="125" r="1.8" fill="#FFFFFF" opacity="0.7" />
      <!-- brows -->
      <ellipse cx="86" cy="102" rx="10" ry="4" fill="#FFF3D6" opacity="0.65" transform="rotate(-12 86 102)" />
      <ellipse cx="154" cy="102" rx="10" ry="4" fill="#FFF3D6" opacity="0.65" transform="rotate(12 154 102)" />
      <!-- muzzle -->
      <ellipse cx="120" cy="152" rx="14" ry="10" fill="#2B2F3A" />
      <ellipse cx="115" cy="149" rx="4.5" ry="2.5" fill="#FFFFFF" opacity="0.35" />
      <path d="M120 160 C120 172 110 178 100 174 M120 160 C120 172 130 178 140 174" fill="none" stroke="#6B5237" stroke-width="4" stroke-linecap="round" />
      <path d="M112 178 C112 196 128 196 128 178 Z" fill="#E58F86" />
      <ellipse cx="68" cy="150" rx="11" ry="7" fill="#E58F86" opacity="0.35" />
      <ellipse cx="172" cy="150" rx="11" ry="7" fill="#E58F86" opacity="0.35" />
      <!-- collar -->
      <path d="M76 200 C98 214 142 214 164 200 L166 216 C142 230 98 230 74 216 Z" fill="#081F5C" />
      <circle cx="120" cy="222" r="11" fill="#D0E3FF" />
      <circle cx="120" cy="222" r="4.5" fill="#081F5C" />
    </g>

    <!-- cockatiel (top right, flying) -->
    <g transform="translate(1000 112)">
      <path d="M24 66 C6 52 2 34 10 22 C24 28 36 42 42 58 Z" fill="#7E8FA8" />
      <path d="M96 62 C118 48 128 28 124 10 C108 16 92 32 84 52 Z" fill="#8C9DB5" />
      <path d="M60 88 C58 114 66 132 84 136 C96 126 100 104 94 84 Z" fill="url(#birdBody)" />
      <path d="M68 84 C72 110 82 122 96 122 C104 110 102 92 94 80 Z" fill="#F2F0DE" opacity="0.85" />
      <ellipse cx="70" cy="74" rx="44" ry="38" fill="url(#birdBody)" />
      <circle cx="62" cy="48" r="34" fill="url(#birdHead)" />
      <path d="M54 22 C50 4 62 -8 76 -6 C70 4 72 14 78 22 Z" fill="#F6C94F" />
      <path d="M66 20 C66 2 80 -2 90 6 C84 12 84 20 82 26 Z" fill="#FFE27A" />
      <circle cx="72" cy="46" r="6.5" fill="#1B2333" />
      <circle cx="74" cy="43.6" r="2.2" fill="#FFFFFF" />
      <path d="M40 52 C30 52 26 58 30 64 C34 70 46 68 50 60 Z" fill="#D9C9AE" />
      <circle cx="54" cy="66" r="10" fill="#F09A63" opacity="0.9" />
      <path d="M26 104 C10 110 2 122 8 130 C26 128 42 120 50 108 Z" fill="#8C9DB5" />
    </g>

    <!-- floating decorations -->
    <path d="${starPath(1136, 212, 16)}" fill="#0A78BD" opacity="0.55" />
    <path d="${starPath(640, 166, 13)}" fill="#081F5C" opacity="0.35" />
    <path d="M1106 494 C1096 486 1090 478 1094 470 C1098 462 1108 464 1110 472 C1114 464 1124 464 1127 472 C1130 480 1118 488 1110 496 Z" fill="#E08E86" transform="rotate(8 1110 480)" />
    <path d="M1090 420 C1080 410 1078 400 1084 394 C1090 388 1098 392 1100 400 C1104 392 1112 390 1117 396 C1122 404 1110 414 1100 424 Z" fill="#E08E86" opacity="0.8" transform="rotate(-14 1098 406)" />
    <g fill="#081F5C" opacity="0.25" transform="translate(636 340) rotate(-18)">
      <ellipse cx="18" cy="28" rx="15" ry="12" />
      <ellipse cx="4" cy="14" rx="5" ry="7" />
      <ellipse cx="14" cy="6" rx="5" ry="7" />
      <ellipse cx="26" cy="6" rx="5" ry="7" />
      <ellipse cx="34" cy="15" rx="5" ry="7" />
    </g>
  </g>
</svg>
`;

await sharp(Buffer.from(ogSvg)).png({ compressionLevel: 9 }).toFile(path.join(imagesDir, 'liyas-animal-bird-clinic-kothanur-og.png'));

/* ------------------------------------------------------------------ */
/* Web manifest                                                        */
/* ------------------------------------------------------------------ */

const manifest = {
  name: "Liya's Animal & Bird Clinic",
  short_name: "Liya's Clinic",
  description:
    "Veterinary clinic in Kothanur, Bengaluru for dogs, cats, birds, rabbits, tortoises and exotic companions.",
  start_url: '/',
  scope: '/',
  display: 'standalone',
  background_color: '#F2F0DE',
  theme_color: '#F2F0DE',
  lang: 'en-IN',
  icons: [
    { src: '/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
    { src: '/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
    { src: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
  ],
};
await writeFile(path.join(publicDir, 'site.webmanifest'), `${JSON.stringify(manifest, null, 2)}\n`, 'utf8');

console.log('✓ Generated favicon.svg, icons, logo PNG, manifest and OG image (1200×630).');
