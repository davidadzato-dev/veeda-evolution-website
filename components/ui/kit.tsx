/**
 * Layout kit.
 *
 * Desktop (768px and wider) is laid out exactly like the Figma frames: every element sits at its
 * design position, in design pixels, where 1rem = 1 design pixel of the 1728px-wide frame.
 *
 * Phones (below 768px) ignore those positions: each <Abs> drops into a single column in source
 * order (or `m.o` order), photos keep their proportions, and type is rescaled from its design size.
 * Use `m` to fine-tune an element on phones.
 */
import type { CSSProperties, ReactNode } from 'react';
import { TLink } from '@/components/ui/TLink';
import { wallRows } from '@/lib/env';

export const C = {
  red: '#3A0806',
  redW: '#4A0B08',
  night: '#120E0E',
  nightW: '#221A12',
  forest: '#0B2214',
  forW: '#11331F',
  orange: '#FF6A00',
  yellow: '#FFC21A',
  green: '#4CCB6E',
  cream: '#FFF3DC',
  creamW: '#F3E4C6',
  footW: '#3A2A12',
} as const;

/** Accent colour that the header, counter and tag take on over each ground. */
export const accentFor = (bg: string) =>
  bg === C.red ? C.orange : bg === C.forest ? C.green : bg === C.cream ? C.orange : C.yellow;

type M = {
  /** hide on phones */ hide?: boolean;
  /** order in the phone column */ o?: number;
  /** font size on phones, in px (default: rescaled from the design size) */ fs?: number;
  /** text alignment on phones */ al?: 'left' | 'center' | 'right';
  /** extra space above on phones, px */ mt?: number;
  /** width on phones (CSS value), default 100% for photos and auto for text */ w?: string;
};

type AbsProps = {
  x?: number;
  y?: number;
  r?: number;
  b?: number;
  w?: number;
  h?: number;
  rot?: number;
  fs?: number;
  c?: string;
  cls?: string;
  s?: CSSProperties;
  m?: M;
  ph?: string;
  dim?: boolean;
  children?: ReactNode;
  as?: 'div' | 'p' | 'h1' | 'h2' | 'h3';
};

const u = (n?: number) => (n === undefined ? undefined : `${n}rem`);

export function mStyle(m?: M): Record<string, string | number> {
  const s: Record<string, string | number> = {};
  if (!m) return s;
  if (m.o !== undefined) s['--o'] = m.o;
  if (m.fs !== undefined) s['--mfs'] = `${m.fs}px`;
  if (m.al) s['--mal'] = m.al;
  if (m.mt !== undefined) s['--mmt'] = `${m.mt}px`;
  if (m.w) s['--mw'] = m.w;
  return s;
}

/** An element placed at its design position. */
export function Abs({ x, y, r, b, w, h, rot, fs, c, cls = '', s, m, ph, dim, children, as = 'div' }: AbsProps) {
  const Tag = as;
  const style: CSSProperties & Record<string, string | number | undefined> = {
    left: u(x),
    top: u(y),
    right: u(r),
    bottom: u(b),
    width: u(w),
    height: u(h),
    fontSize: u(fs),
    color: c,
    ...(rot ? { transform: `rotate(${rot}deg)` } : {}),
    ...(fs ? { '--fs': fs } : {}),
    ...(ph && w && h ? { '--ar': `${w} / ${h}`, overflow: 'hidden' } : {}),
    ...mStyle(m),
    ...s,
  };
  const k = ['abs', cls, fs ? 'fs' : '', ph ? 'isPh' : '', m?.hide ? 'mh' : ''].filter(Boolean).join(' ');
  return (
    <Tag className={k} style={style}>
      {ph && <Ph img={ph} dim={dim} />}
      {children}
    </Tag>
  );
}

/** Text with a design font size, rescaled on phones. Use inside Abs for mixed sizes. */
export function T({
  fs,
  c,
  s,
  cls = '',
  children,
  m,
  as = 'div',
}: {
  fs: number;
  c?: string;
  s?: CSSProperties;
  cls?: string;
  children: ReactNode;
  m?: M;
  as?: 'div' | 'span' | 'p';
}) {
  const Tag = as;
  return (
    <Tag className={`fs ${cls}`} style={{ fontSize: `${fs}rem`, color: c, ['--fs' as string]: fs, ...mStyle(m), ...s }}>
      {children}
    </Tag>
  );
}

/** A photo filling its parent. */
export function Ph({ img, dim, cls = '', s }: { img: string; dim?: boolean; cls?: string; s?: CSSProperties }) {
  return (
    <div className={`ph ${dim ? 'dim' : ''} ${cls}`} style={{ backgroundImage: `url(/assets/${img}.jpg)`, ...s }} />
  );
}

export function Sec({
  bg,
  ch,
  h,
  cls = '',
  children,
  id,
  a,
}: {
  bg: string;
  ch: string;
  h: number;
  cls?: string;
  children: ReactNode;
  id?: string;
  a?: string;
}) {
  return (
    <section
      id={id}
      className={`sec ${cls}`}
      data-cream={bg === C.cream ? 1 : undefined}
      data-ch={ch}
      data-a={a ?? accentFor(bg)}
      style={{ background: bg, ['--h' as string]: `${h}rem` }}
    >
      {children}
    </section>
  );
}

/** The E-VOLUTION type wallpaper. */
export function Wall({ c, n = 14, size, cls = '' }: { c: string; n?: number; size?: number; cls?: string }) {
  return (
    <div className={`wall ${cls}`} style={{ color: c, ...(size ? { fontSize: `${size}rem` } : {}) }} aria-hidden>
      {wallRows(n).map((r, i) => (
        <div key={i}>{r}</div>
      ))}
    </div>
  );
}

export function Glow({
  x,
  y,
  w,
  h,
  c,
  o = 0.45,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  c: string;
  o?: number;
}) {
  return (
    <div
      className="glow"
      aria-hidden
      style={{
        left: `${x}rem`,
        top: `${y}rem`,
        width: `${w}rem`,
        height: `${h}rem`,
        background: `radial-gradient(closest-side, ${c}, transparent)`,
        opacity: o,
      }}
    />
  );
}

/** Viewfinder corners around a frame (desktop only). */
export function VF({ x, y, w, h, c }: { x: number; y: number; w: number; h: number; c: string }) {
  const p: [string, number, number][] = [
    ['tl', x, y],
    ['tr', x + w - 60, y],
    ['bl', x, y + h - 60],
    ['br', x + w - 60, y + h - 60],
  ];
  return (
    <>
      {p.map(([k, l, t]) => (
        <i key={k} className={`vf ${k} deco`} style={{ left: `${l}rem`, top: `${t}rem`, borderColor: c }} />
      ))}
    </>
  );
}

export function Btn({
  href,
  children,
  bg,
  c,
  x,
  y,
  cls = '',
  m,
}: {
  href: string;
  children: ReactNode;
  bg?: string;
  c?: string;
  x?: number;
  y?: number;
  cls?: string;
  m?: M;
}) {
  const pos = x !== undefined ? { position: 'absolute' as const, left: `${x}rem`, top: `${y}rem` } : {};
  return (
    <TLink
      href={href}
      className={`btn ${x !== undefined ? 'abs' : ''} ${cls}`}
      style={{ background: bg, color: c, ...pos, ...mStyle(m) }}
    >
      {children}
    </TLink>
  );
}

/** Eyebrow / label rows used on hairlines. */
export function Hair({ x, y, w, c }: { x: number; y: number; w: number; c: string }) {
  return <div className="hair" style={{ left: `${x}rem`, top: `${y}rem`, width: `${w}rem`, color: c }} />;
}

/** Oval ring drawn behind riders (desktop only). */
export function Orbit({ x, y, w, h, rot, c }: { x: number; y: number; w: number; h: number; rot: number; c: string }) {
  return (
    <svg
      className="abs deco"
      aria-hidden
      style={{
        left: `${x}rem`,
        top: `${y}rem`,
        width: `${w}rem`,
        height: `${h}rem`,
        transform: `rotate(${rot}deg)`,
        overflow: 'visible',
      }}
      viewBox={`0 0 ${w} ${h}`}
    >
      <ellipse
        cx={w / 2}
        cy={h / 2}
        rx={w / 2 - 1}
        ry={h / 2 - 1}
        fill="none"
        stroke={c}
        strokeOpacity=".8"
        strokeWidth="1.5"
      />
    </svg>
  );
}
