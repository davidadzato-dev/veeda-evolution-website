/**
 * Office patterns, taken from the murals at the E-volution office (Figma: "Office pattern kit").
 * Each pattern has one job, so they never feel random:
 *   Drips    moving from one section to the next (EdgeDrips), or paint running off a chunk (ChunkDrips)
 *   Shard    peeking out from behind a photo or chunk
 *   Stripes  sweeping out of one corner
 *   Dots     a small marker stuck on an edge
 * Everything is placed in design pixels (1rem = 1px of the 1728px frame), like the rest of the kit.
 * Shards, stripes, dots and chunk drips are hidden on phones (class "deco"); edge drips stay.
 * Motion lives in components/motion/effects/patterns.ts.
 */
import type { CSSProperties } from 'react';

type Drip = [center: number, width: number, length: number];

/** Drips spread across a width, the same every build (seeded, so server and browser agree). */
function makeDrips(width: number, seed: number, maxLen: number): Drip[] {
  let s = seed * 9301 + 49297;
  const rnd = () => (s = (s * 9301 + 49297) % 233280) / 233280;
  const out: Drip[] = [];
  let x = 20 + rnd() * 40;
  while (x < width - 30) {
    const w = 28 + rnd() * 44;
    out.push([x + w / 2, w, maxLen * (0.18 + rnd() * 0.82)]);
    x += w + 34 + rnd() * 70;
  }
  return out;
}

/** One drip hanging from y = top: shoulders into the band, a straight run, a round end. */
function dripPath([c, w, len]: Drip, top: number) {
  const r = w / 2,
    s = Math.min(14, r);
  return (
    `M${c - r - s} ${top} L${c + r + s} ${top} Q${c + r} ${top} ${c + r} ${top + s} L${c + r} ${top + len} ` +
    `C${c + r} ${top + len + r * 1.33} ${c - r} ${top + len + r * 1.33} ${c - r} ${top + len} L${c - r} ${top + s} Q${c - r} ${top} ${c - r - s} ${top} Z`
  );
}

function DripSvg({ w, h, band, c, seed }: { w: number; h: number; band: number; c: string; seed: number }) {
  const drips = makeDrips(w, seed, h - band - 40);
  // the longest drip keeps creeping, and now and then a drop falls off its tip (see effects/patterns.ts)
  const longest = drips.reduce((best, d, i) => (d[2] > drips[best][2] ? i : best), 0);
  const [lc, lw, ll] = drips[longest];
  return (
    <svg viewBox={`0 0 ${w} ${h}`} width="100%" height="100%" aria-hidden>
      {band > 0 && <rect className="band" x={0} y={0} width={w} height={band + 1} fill={c} />}
      {drips.map((d, i) =>
        i === longest ? (
          <g key={i} className="long">
            <path className="d" d={dripPath(d, band)} fill={c} />
          </g>
        ) : (
          <path key={i} className="d" d={dripPath(d, band)} fill={c} />
        ),
      )}
      <circle className="drop" cx={lc} cy={band + ll + lw * 0.45} r={lw * 0.42} fill={c} opacity={0} />
    </svg>
  );
}

/**
 * Paint from the section above running down over the top of this one.
 * Put it first inside the lower section, in the upper section's colour.
 */
export function EdgeDrips({ c, seed = 1, h = 210 }: { c: string; seed?: number; h?: number }) {
  return (
    <div className="drips edgeDrips" style={{ height: `${h}rem` }}>
      <DripSvg w={1728} h={h} band={0} c={c} seed={seed} />
    </div>
  );
}

/** Paint running off the bottom of a chunk. Place it just before the chunk, so the chunk hides the band. */
export function ChunkDrips({
  c,
  x,
  y,
  w,
  h = 190,
  seed = 2,
}: {
  c: string;
  x: number;
  y: number;
  w: number;
  h?: number;
  seed?: number;
}) {
  return (
    <div className="drips deco" style={{ left: `${x}rem`, top: `${y}rem`, width: `${w}rem`, height: `${h}rem` }}>
      <DripSvg w={w} h={h} band={40} c={c} seed={seed} />
    </div>
  );
}

/**
 * Sharp shapes peeking out from behind a photo or chunk. `d` is an SVG path in section coordinates
 * (0..1728 across, 0..h down). Place it before the photo or chunk it sits behind.
 */
export function Shard({ h, paths }: { h: number; paths: [d: string, fill: string][] }) {
  return (
    <svg
      className="abs deco shard"
      viewBox={`0 0 1728 ${h}`}
      style={{ left: 0, top: 0, width: '1728rem', height: `${h}rem` }}
      aria-hidden
    >
      {paths.map(([d, f], i) => (
        <path key={i} d={d} fill={f} />
      ))}
    </svg>
  );
}

/** Yellow, orange and deep red stripes sweeping out of a corner (mirror: out of the bottom right). */
export function Stripes({ x, y, mirror }: { x: number; y: number; mirror?: boolean }) {
  const p = mirror
    ? ['M380 380 C 380 180 220 40 0 40', 'M300 380 C 300 230 180 120 0 120', 'M220 380 C 220 280 140 200 0 200']
    : ['M40 380 C 40 180 200 40 420 40', 'M120 380 C 120 230 240 120 420 120', 'M200 380 C 200 280 280 200 420 200'];
  const cols = ['#FFC21A', '#FF6A00', '#3A0806'];
  return (
    <svg
      className="abs deco stripes"
      viewBox="0 0 420 380"
      style={{ left: `${x}rem`, top: `${y}rem`, width: '420rem', height: '380rem' }}
      aria-hidden
    >
      {p.map((d, i) => (
        <path key={i} d={d} stroke={cols[i]} strokeWidth={44} fill="none" pathLength={1} />
      ))}
    </svg>
  );
}

/** Four dots in a square, or a 4 × 3 grid. */
export function Dots({ x, y, c, grid, s }: { x: number; y: number; c: string; grid?: boolean; s?: CSSProperties }) {
  const pts: [number, number][] = grid
    ? Array.from({ length: 12 }, (_, i) => [(i % 4) * 90 + 30, Math.floor(i / 4) * 90 + 30])
    : [
        [20, 20],
        [74, 20],
        [20, 74],
        [74, 74],
      ];
  const [w, h] = grid ? [330, 210] : [94, 94];
  return (
    <svg
      className="abs deco dots"
      viewBox={`0 0 ${w} ${h}`}
      style={{ left: `${x}rem`, top: `${y}rem`, width: `${w}rem`, height: `${h}rem`, ...s }}
      aria-hidden
    >
      {pts.map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r={grid ? 30 : 20} fill={c} />
      ))}
    </svg>
  );
}
