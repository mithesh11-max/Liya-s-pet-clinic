import { useEffect, useRef } from 'react';
import { cn } from '../../lib/utils';

interface AnimeLightningButtonProps {
  href: string;
  children: string;
  className?: string;
}

interface PerimeterSample {
  x: number;
  y: number;
  nx: number;
  ny: number;
}

/**
 * Samples a rounded-rectangle perimeter cleanly by normalized arc length s in [0, 1).
 * Returns point (x, y) and outward unit normal (nx, ny).
 */
function sampleRoundedRect(
  sInput: number,
  x: number,
  y: number,
  w: number,
  h: number,
  rInput: number,
): PerimeterSample {
  const s = ((sInput % 1) + 1) % 1;
  const r = Math.max(0, Math.min(rInput, w / 2, h / 2));
  const topLen = Math.max(0, w - 2 * r);
  const sideLen = Math.max(0, h - 2 * r);
  const cornerLen = 0.5 * Math.PI * r;
  const total = 2 * topLen + 2 * sideLen + 4 * cornerLen;

  let d = s * total;

  // 1. Top edge (left -> right)
  if (d <= topLen) {
    return { x: x + r + d, y, nx: 0, ny: -1 };
  }
  d -= topLen;

  // 2. Top-right corner
  if (d <= cornerLen) {
    const a = -Math.PI / 2 + (d / cornerLen) * (Math.PI / 2);
    const cos = Math.cos(a);
    const sin = Math.sin(a);
    return { x: x + w - r + cos * r, y: y + r + sin * r, nx: cos, ny: sin };
  }
  d -= cornerLen;

  // 3. Right edge (top -> bottom)
  if (d <= sideLen) {
    return { x: x + w, y: y + r + d, nx: 1, ny: 0 };
  }
  d -= sideLen;

  // 4. Bottom-right corner
  if (d <= cornerLen) {
    const a = (d / cornerLen) * (Math.PI / 2);
    const cos = Math.cos(a);
    const sin = Math.sin(a);
    return { x: x + w - r + cos * r, y: y + h - r + sin * r, nx: cos, ny: sin };
  }
  d -= cornerLen;

  // 5. Bottom edge (right -> left)
  if (d <= topLen) {
    return { x: x + w - r - d, y: y + h, nx: 0, ny: 1 };
  }
  d -= topLen;

  // 6. Bottom-left corner
  if (d <= cornerLen) {
    const a = Math.PI / 2 + (d / cornerLen) * (Math.PI / 2);
    const cos = Math.cos(a);
    const sin = Math.sin(a);
    return { x: x + r + cos * r, y: y + h - r + sin * r, nx: cos, ny: sin };
  }
  d -= cornerLen;

  // 7. Left edge (bottom -> top)
  if (d <= sideLen) {
    return { x, y: y + h - r - d, nx: -1, ny: 0 };
  }
  d -= sideLen;

  // 8. Top-left corner
  const a = Math.PI + (d / Math.max(0.0001, cornerLen)) * (Math.PI / 2);
  const cos = Math.cos(a);
  const sin = Math.sin(a);
  return { x: x + r + cos * r, y: y + r + sin * r, nx: cos, ny: sin };
}

/** Fast deterministic hash in [-1, 1] for crisp anime frame-stepped kinks. */
function hashNoise(seed: number): number {
  const n = Math.sin(seed * 127.1 + 311.7) * 43758.5453123;
  return (n - Math.floor(n)) * 2 - 1;
}

/**
 * Draws a tapered, multi-stranded anime lightning arc wrapping around a wire perimeter.
 * Uses smooth S-bends + subtle frame-stepped kinks, a thin intertwined companion filament,
 * and detached trailing energy sparks matching the hand-drawn neon lightning feel.
 */
function drawAnimeBolt(
  ctx: CanvasRenderingContext2D,
  bx: number,
  by: number,
  bw: number,
  bh: number,
  br: number,
  headPos: number,
  arcLen: number,
  tick: number,
  streamSeed: number,
  burstAlpha = 1,
  breakup = 0,
) {
  const steps = 28;
  const phase = tick * 1.85 + streamSeed * 19.3;
  const mainPts: { x: number; y: number; nx: number; ny: number }[] = [];
  const twinPts: { x: number; y: number }[] = [];

  for (let i = 0; i <= steps; i++) {
    const u = i / steps;
    const s = headPos - (1 - u) * arcLen;
    const base = sampleRoundedRect(s, bx, by, bw, bh, br);

    // Taper envelope so head and tail sharpen cleanly around the wire perimeter
    const env = Math.pow(Math.sin(Math.PI * u), 0.72);
    const kink = hashNoise(i * 3.7 + tick * 8.1 + streamSeed * 41);
    const prevKink = hashNoise((i - 1) * 3.7 + tick * 8.1 + streamSeed * 41);
    const kinkSmooth = kink * 0.72 + prevKink * 0.28;

    // Sweeping anime S-curve + crisp angular whip outside the button perimeter
    const sWave =
      Math.sin(u * Math.PI * 3.1 + phase) * 3.4 + Math.sin(u * Math.PI * 6.2 - phase * 0.8) * 1.7;
    const mainOffset = Math.max(0.8, 1.4 + env * (4.1 + sWave + kinkSmooth * 2.8));

    mainPts.push({
      x: base.x + base.nx * mainOffset,
      y: base.y + base.ny * mainOffset,
      nx: base.nx,
      ny: base.ny,
    });

    // Intertwined thin companion filament twisting around the primary bolt
    const twinWave = -Math.sin(u * Math.PI * 4.0 + phase * 1.15) * 3.2 - kinkSmooth * 2.0;
    const twinOffset = Math.max(0.5, 1.2 + env * (3.6 + twinWave));
    twinPts.push({
      x: base.x + base.nx * twinOffset,
      y: base.y + base.ny * twinOffset,
    });
  }

  // Sharp cel-shaded #0099ff electric arcs with tight corona (zero muddy bleed onto #F2F0DE)
  ctx.save();
  ctx.strokeStyle = LIGHTNING_COLOR;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  // As a burst ends (breakup > 0), the solid core thins and fragments into detached sparks
  const coreScale = Math.max(0, 1 - breakup * 0.85);
  const bodyAlpha = burstAlpha * coreScale;

  // 1. Delicate companion twisting strand
  if (bodyAlpha > 0.08) {
    ctx.shadowColor = LIGHTNING_COLOR;
    ctx.shadowBlur = 2.5;
    ctx.globalAlpha = 0.82 * bodyAlpha;
    for (let i = 1; i < twinPts.length; i++) {
      const u = i / twinPts.length;
      if (u < 0.05 || u > 0.96) continue;
      if (breakup > 0.3 && (i + tick) % 3 === 0) continue;
      const prev = twinPts[i - 1];
      const curr = twinPts[i];
      ctx.beginPath();
      ctx.moveTo(prev.x, prev.y);
      ctx.lineTo(curr.x, curr.y);
      ctx.lineWidth = 0.65 + Math.sin(Math.PI * u) * 0.85;
      ctx.stroke();
    }
  }

  // 2. Main medium-thick tapered anime lightning bolt (#0099ff)
  if (bodyAlpha > 0.08) {
    ctx.globalAlpha = bodyAlpha;
    ctx.shadowColor = LIGHTNING_COLOR;
    ctx.shadowBlur = 3.2;
    for (let i = 1; i < mainPts.length; i++) {
      const u = i / mainPts.length;
      if (breakup > 0.4 && (i + tick * 2) % 4 === 0) continue;
      const prev = mainPts[i - 1];
      const curr = mainPts[i];
      const p0 = i >= 2 ? mainPts[i - 2] : prev;
      const mx1 = (p0.x + prev.x) * 0.5;
      const my1 = (p0.y + prev.y) * 0.5;
      const mx2 = (prev.x + curr.x) * 0.5;
      const my2 = (prev.y + curr.y) * 0.5;

      ctx.beginPath();
      ctx.moveTo(mx1, my1);
      ctx.quadraticCurveTo(prev.x, prev.y, mx2, my2);
      // Medium-bold core (up to ~2.75px) tapering to crisp needle tips (~0.75px)
      ctx.lineWidth = (0.75 + Math.pow(Math.sin(Math.PI * u), 0.62) * 2.0) * (0.45 + 0.55 * coreScale);
      ctx.stroke();
    }
  }

  // 3. Occasional crisp forked whip splitting off a bend on active surge frames
  if (bodyAlpha > 0.25 && tick % 3 !== 2) {
    const forkIdx = 8 + ((tick * 5 + streamSeed * 7) % 10);
    const origin = mainPts[forkIdx];
    if (origin) {
      const fDir = hashNoise(tick * 3.3 + streamSeed) >= 0 ? 1 : -1;
      const midX = origin.x + origin.nx * 4.5 + origin.ny * (3.2 * fDir);
      const midY = origin.y + origin.ny * 4.5 - origin.nx * (3.2 * fDir);
      const tipX = midX + origin.nx * 3.8 + origin.ny * (4.4 * fDir);
      const tipY = midY + origin.ny * 3.8 - origin.nx * (4.4 * fDir);

      ctx.globalAlpha = 0.92 * bodyAlpha;
      ctx.shadowBlur = 2.5;
      ctx.lineWidth = 1.65;
      ctx.beginPath();
      ctx.moveTo(origin.x, origin.y);
      ctx.lineTo(midX, midY);
      ctx.stroke();

      ctx.lineWidth = 0.9;
      ctx.beginPath();
      ctx.moveTo(midX, midY);
      ctx.lineTo(tipX, tipY);
      ctx.stroke();
    }
  }

  // 4. Crisp trailing energy sparks snapping off the tail (and dispersing during breakup)
  const sparkCount = breakup > 0.15 ? 4 : 3;
  for (let k = 0; k < sparkCount; k++) {
    const age = ((tick + k * 2 + streamSeed * 5) % 6) / 6;
    const spPos = headPos - arcLen * (0.35 + 0.65 * (1 - breakup)) - 0.015 - k * 0.032 - age * 0.028;
    const anchor = sampleRoundedRect(spPos, bx, by, bw, bh, br);
    const outDist = 3.0 + (age + breakup * 0.6) * 6.5 + (k % 2) * 2.0;
    const bend = hashNoise(tick * 5.7 + k * 13 + streamSeed) * 3.2;
    const sx = anchor.x + anchor.nx * outDist + anchor.ny * bend;
    const sy = anchor.y + anchor.ny * outDist - anchor.nx * bend;
    const ex = sx + anchor.nx * (3.6 - age * 1.8) - anchor.ny * bend * 0.65;
    const ey = sy + anchor.ny * (3.6 - age * 1.8) + anchor.nx * bend * 0.65;

    ctx.globalAlpha = burstAlpha * Math.max(0.15, 0.95 - age * 0.78);
    ctx.shadowBlur = 2.5;
    ctx.lineWidth = Math.max(0.95, 1.9 - age * 0.95);
    ctx.beginPath();
    ctx.moveTo(sx, sy);
    ctx.lineTo(ex, ey);
    ctx.stroke();
  }

  ctx.restore();
}

interface SurgeSpec {
  start: number;
  duration: number;
  anchorStart: number;
  travel: number;
  maxLen: number;
  seed: number;
}

const LIGHTNING_COLOR = '#0099ff';
const CYCLE_SECONDS = 3.0;
const SURGES: SurgeSpec[] = [
  // Burst 1 (0.20s -> 0.72s): quick strike along upper-left into top edge, then calm gap
  { start: 0.2, duration: 0.52, anchorStart: 0.06, travel: 0.28, maxLen: 0.26, seed: 1 },
  // Burst 2 (1.35s -> 1.92s): twin surge hitting bottom-right & trailing across bottom wire
  { start: 1.35, duration: 0.57, anchorStart: 0.54, travel: 0.31, maxLen: 0.28, seed: 2 },
  // Counter-spark overlapping tail of Burst 2 (1.50s -> 1.94s)
  { start: 1.5, duration: 0.44, anchorStart: 0.26, travel: 0.19, maxLen: 0.17, seed: 3 },
];

/**
 * High-contrast #F2F0DE button with #000000 label and intermittent #0099ff
 * anime-style lightning bursts crackling around its perimeter.
 */
export function AnimeLightningButton({ href, children, className }: AnimeLightningButtonProps) {
  const wrapRef = useRef<HTMLSpanElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const pad = 15;
    const cornerRadius = 8;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = 0;
    let height = 0;
    let rafId = 0;
    let inView = true;
    let startTime = performance.now();

    const syncSize = () => {
      const rect = wrap.getBoundingClientRect();
      width = Math.max(40, Math.round(rect.width));
      height = Math.max(20, Math.round(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const cw = width + pad * 2;
      const ch = height + pad * 2;
      if (canvas.width !== Math.round(cw * dpr) || canvas.height !== Math.round(ch * dpr)) {
        canvas.width = Math.round(cw * dpr);
        canvas.height = Math.round(ch * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
    };

    const drawFrame = (now: number) => {
      if (width === 0 || height === 0) syncSize();
      const cw = width + pad * 2;
      const ch = height + pad * 2;
      ctx.clearRect(0, 0, cw, ch);

      const elapsed = reduced ? 0.35 : (now - startTime) / 1000;
      const cycleIndex = Math.floor(elapsed / CYCLE_SECONDS);
      const t = elapsed % CYCLE_SECONDS;
      // 16fps stepped sakuga rhythm for organic cel kinks during active bursts
      const tick = reduced ? 3 : Math.floor(elapsed * 16);

      if (reduced) {
        drawAnimeBolt(ctx, pad, pad, width, height, cornerRadius, 0.28, 0.25, tick, 1, 1, 0);
        return;
      }

      // Intermittent electric bursts with quiet calm intervals between strikes
      for (const surge of SURGES) {
        if (t < surge.start || t > surge.start + surge.duration) continue;
        const u = (t - surge.start) / surge.duration;
        const rampIn = Math.min(1, u / 0.14);
        const fadeOut = u > 0.68 ? Math.max(0, (1 - u) / 0.32) : 1;
        const breakup = u > 0.62 ? (u - 0.62) / 0.38 : 0;

        // Shift strike anchor slightly each cycle so bursts crackle around different spots
        const cycleOffset = (cycleIndex * 0.37) % 1;
        const head = surge.anchorStart + cycleOffset + u * surge.travel;
        const len = surge.maxLen * (0.28 + 0.72 * rampIn) * (1 - breakup * 0.35);

        drawAnimeBolt(
          ctx,
          pad,
          pad,
          width,
          height,
          cornerRadius,
          head,
          len,
          tick + surge.seed * 3,
          surge.seed + cycleIndex * 5,
          rampIn * fadeOut,
          breakup,
        );
      }
    };

    const loop = (now: number) => {
      if (!inView || reduced) return;
      drawFrame(now);
      rafId = window.requestAnimationFrame(loop);
    };

    syncSize();
    drawFrame(startTime);

    const resizeObserver =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => {
            syncSize();
            drawFrame(performance.now());
          })
        : null;
    resizeObserver?.observe(wrap);

    const intersectionObserver =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            (entries) => {
              const visible = entries[0]?.isIntersecting ?? true;
              if (visible && !inView) {
                inView = true;
                startTime = performance.now();
                if (!reduced) rafId = window.requestAnimationFrame(loop);
              } else if (!visible && inView) {
                inView = false;
                if (rafId) window.cancelAnimationFrame(rafId);
              }
            },
            { threshold: 0.05 },
          )
        : null;
    intersectionObserver?.observe(wrap);

    if (!reduced) {
      rafId = window.requestAnimationFrame(loop);
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      resizeObserver?.disconnect();
      intersectionObserver?.disconnect();
    };
  }, []);

  return (
    <span ref={wrapRef} className="relative inline-flex shrink-0 items-center justify-center">
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute -inset-[15px] z-20 h-[calc(100%+30px)] w-[calc(100%+30px)]"
      />
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(
          'relative z-10 inline-flex items-center justify-center rounded-[0.5rem] bg-[#F2F0DE] px-3.5 py-1.5 text-[0.76rem] font-extrabold leading-none tracking-[0.01em] text-[#000000] transition-transform duration-200 hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0099ff] focus-visible:ring-offset-2 focus-visible:ring-offset-midnight',
          className,
        )}
      >
        {children}
      </a>
    </span>
  );
}
