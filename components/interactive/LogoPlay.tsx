'use client';
/**
 * The playable logo hero.
 * Drag the official globe to spin it, click it to spill the photos, grab and throw the photos,
 * click again to tuck them back. The logo artwork is never recoloured or stretched: it only moves.
 */
import { useEffect, useRef } from 'react';
import { mStyle } from '@/components/ui/kit';
import { isPhone, offsetX, rem, wallRows } from '@/lib/env';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export type LPPhoto = { img: string; label: string };
type Props = {
  ch: string;
  bg: string;
  wall: string;
  col: string;
  words: [string, string, string];
  eyebrow?: string;
  capL: string;
  capR: string;
  photos: LPPhoto[];
  a?: string;
};

// Layout in design units. Desktop is the 1728 × 1117 Figma frame, phones a 430 × 880 frame.
const D = {
  W: 1728,
  H: 1117,
  CX: 864,
  CY: 560,
  LW: 600,
  LH: 522,
  CW: 400,
  CH: 280,
  rest: 0.86,
  out: 0.62,
  R: 290,
  home: [
    [700, 560, -14],
    [1030, 500, 6],
    [880, 640, 16],
    [864, 560, -4],
    [864, 560, 3],
    [864, 560, -8],
  ],
  spill: [
    [280, 560, -8],
    [820, 170, 5],
    [1420, 290, -6],
    [330, 830, 7],
    [780, 895, -4],
    [1530, 740, 8],
  ],
  bounds: [140, 100, 1588, 990],
};
const P = {
  W: 430,
  H: 880,
  CX: 215,
  CY: 500,
  LW: 250,
  LH: 218,
  CW: 200,
  CH: 140,
  rest: 0.84,
  out: 0.62,
  R: 140,
  home: [
    [150, 500, -14],
    [285, 470, 6],
    [230, 540, 16],
    [215, 500, -4],
    [215, 500, 3],
    [215, 500, -8],
  ],
  spill: [
    [92, 352, -8],
    [338, 336, 6],
    [80, 660, 7],
    [350, 646, -6],
    [140, 770, 4],
    [300, 780, -5],
  ],
  bounds: [70, 320, 360, 790],
};

export function LogoPlay({ ch, bg, wall, col, words, eyebrow, capL, capR, photos, a }: Props) {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const sec = root.current!;
    const $ = <T extends HTMLElement>(s: string) => sec.querySelector(s) as T;
    const logo = $('.lpLogo'),
      ring = $('.lpRing'),
      pulse = $('.lpPulse'),
      hint = $('.lpHint'),
      capr = $('.lpCapR'),
      wallEl = $('.wall');
    const cardEls = [...sec.querySelectorAll<HTMLElement>('.lpCard')];
    const cur = document.createElement('div');
    cur.className = 'lpCur';
    cur.innerHTML = '<b><span></span></b>';
    document.body.appendChild(cur);
    const curB = cur.firstElementChild as HTMLElement,
      curT = curB.firstElementChild as HTMLElement;
    const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
    let L = isPhone() ? P : D,
      k = 1,
      hx = 0;
    const cards = cardEls.map((e, i) => ({
      e,
      out: [...L.spill[i]],
      vx: 0,
      vy: 0,
      held: false,
      p: 0,
      v: 0,
      lift: 0,
      lv: 0,
      top: 0,
      delay: i * 0.06,
    }));
    const S = {
      zoom: 0,
      t: 0,
      intro: 0,
      started: false,
      drag: false,
      ang: 0,
      w: 0,
      dragAng: 0,
      moved: 0,
      tx: 0,
      ty: 0,
      s: 0,
      sv: 0,
      pop: false,
      spill: 0,
      spillT: 0,
      rip: -9,
      lastIn: 0,
      played: false,
      hover: -1,
      cd: -1,
      cdx: 0,
      cdy: 0,
      cmov: 0,
      cs: 0,
      csv: 0,
      hv: 0,
      wall: 0,
      z: 30,
      inside: false,
    };
    const ptr = { x: L.CX, y: L.CY + 400 };

    const layout = () => {
      L = isPhone() ? P : D;
      // one design pixel: on desktop the same unit as the rest of the page (centred on very wide screens);
      // on phones and tablets the phone frame fits the section both ways and is centred across it
      k = isPhone() ? Math.min(sec.clientWidth / L.W, sec.clientHeight / L.H) : rem();
      hx = isPhone() ? (sec.clientWidth - L.W * k) / 2 : 0;
      [logo, ring, pulse, ...cardEls].forEach(e => (e.style.marginLeft = hx ? hx + 'px' : ''));
      // centre the phone frame vertically in the section
      Object.assign(logo.style, { width: L.LW * k + 'px', height: L.LH * k + 'px' });
      cardEls.forEach(e => Object.assign(e.style, { width: L.CW * k + 'px', height: L.CH * k + 'px' }));
      Object.assign(ring.style, { width: L.R * 2.4 * k + 'px', height: L.R * 2.4 * k + 'px' });
      Object.assign(pulse.style, { width: L.R * 2.2 * k + 'px', height: L.R * 2.2 * k + 'px' });
      cards.forEach((c, i) => {
        c.out = [...L.spill[i]];
      });
    };
    const oy = () => (L === P ? Math.max(0, (sec.clientHeight / k - L.H) / 2) : 0);
    const toDesign = (e: PointerEvent | MouseEvent) => {
      const r = sec.getBoundingClientRect();
      return [(e.clientX - r.left - offsetX() - hx) / k, (e.clientY - r.top) / k - oy()];
    };
    const onLogo = (x: number, y: number) => Math.hypot(x - L.CX, y - L.CY) < L.R;

    const toggle = () => {
      S.spill = S.spill ? 0 : 1;
      S.spillT = S.t;
      S.pop = true;
      S.rip = S.t;
      S.played = true;
      cards.forEach((c, i) => {
        if (S.spill) {
          c.out = [...L.spill[i]];
          c.vx = c.vy = 0;
        }
        c.e.querySelector('i')!.style.opacity = S.spill ? '.85' : '0';
      });
      capr.textContent = S.spill ? `0${photos.length} photos · 2010 to 2026` : capR;
    };
    const press = (x: number, y: number, target: EventTarget | null) => {
      ptr.x = x;
      ptr.y = y;
      S.lastIn = S.t;
      const ci = cardEls.indexOf((target as HTMLElement)?.closest?.('.lpCard') as HTMLElement);
      if (S.spill && ci >= 0) {
        const c = cards[ci];
        S.cd = ci;
        S.cdx = c.out[0] - x;
        S.cdy = c.out[1] - y;
        S.cmov = 0;
        c.vx = c.vy = 0;
        c.held = true;
        return true;
      }
      if (onLogo(x, y)) {
        S.drag = true;
        S.dragAng = Math.atan2(y - L.CY, x - L.CX);
        S.moved = 0;
        S.w = 0;
        return true;
      }
      return false;
    };
    const release = () => {
      if (S.cd >= 0) {
        const c = cards[S.cd];
        c.held = false;
        S.cd = -1;
        if (S.cmov < 8) toggle();
        return;
      }
      if (S.drag) {
        S.drag = false;
        S.played = true;
        if (S.moved < 14) toggle();
      }
    };
    const pd = (e: PointerEvent) => {
      const [x, y] = toDesign(e);
      if (press(x, y, e.target)) {
        e.preventDefault();
        document.documentElement.classList.add('nosel');
        (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
      }
    };
    const pm = (e: PointerEvent) => {
      const [x, y] = toDesign(e);
      ptr.x = x;
      ptr.y = y;
      S.lastIn = S.t;
    };
    const pu = () => {
      document.documentElement.classList.remove('nosel');
      release();
    };
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggle();
      }
      if (e.key === 'ArrowRight') S.w += 600;
      if (e.key === 'ArrowLeft') S.w -= 600;
    };
    [logo, ...cardEls].forEach(el => el.addEventListener('pointerdown', pd));
    window.addEventListener('pointermove', pm);
    window.addEventListener('pointerup', pu);
    window.addEventListener('pointercancel', pu);
    logo.addEventListener('keydown', key);
    const enter = () => {
        S.inside = true;
      },
      leave = () => {
        S.inside = false;
      };
    sec.addEventListener('mouseenter', enter);
    sec.addEventListener('mouseleave', leave);
    layout();
    addEventListener('resize', layout);
    // scroll: fly into the globe (desktop only)
    const zoomST =
      !isPhone() && !RM
        ? ScrollTrigger.create({
            trigger: sec,
            start: 'top top',
            end: () => '+=' + innerHeight,
            scrub: true,
            onUpdate: st => {
              S.zoom = st.progress;
            },
          })
        : null;
    const words = [...sec.querySelectorAll<HTMLElement>('.lpW')],
      caps = [...sec.querySelectorAll<HTMLElement>('.lpCap')];

    const sp = (x: number, v: number, t: number, kk: number, d: number, dt: number) => {
      v += ((t - x) * kk - v * d) * dt;
      return [x + v * dt, v];
    };
    const ease = (t: number) => (t < 0 ? 0 : t > 1 ? 1 : 1 - Math.pow(1 - t, 3));
    const px = (n: number) => n * k;

    const step = (dt: number) => {
      S.t += dt;
      const t = S.t;
      if (!S.started) {
        if (window.__evoReady) {
          S.started = true;
          S.intro = 0;
        }
      } else S.intro = Math.min(1, S.intro + dt / 1.1);
      const intro = RM ? 1 : ease(S.intro),
        Y = oy();
      // wallpaper drifts, faster when the logo spins
      S.wall += dt * (14 + Math.min(900, Math.abs(S.w)) * 0.5) * (S.w < 0 ? -1 : 1);
      wallEl.querySelectorAll<HTMLElement>('div').forEach((r, i) => {
        r.style.transform = `translateX(${((((((i % 2 ? -1 : 1) * S.wall) % 1200) + 1200) % 1200) - 1200) * k}px)`;
      });
      // spin
      if (S.drag) {
        const an = Math.atan2(ptr.y - L.CY, ptr.x - L.CX);
        let d = an - S.dragAng;
        if (d > Math.PI) d -= 2 * Math.PI;
        if (d < -Math.PI) d += 2 * Math.PI;
        S.dragAng = an;
        const deg = (d * 180) / Math.PI;
        S.ang += deg;
        S.moved += Math.abs(deg);
        S.w = S.w * 0.6 + (deg / dt) * 0.4;
      } else {
        S.ang += S.w * dt;
        S.w *= Math.pow(0.18, dt);
        if (Math.abs(S.w) < 40) {
          [S.ang, S.w] = sp(S.ang, S.w, Math.round(S.ang / 360) * 360, 30, 9, dt);
        }
      }
      if (!RM && S.started && !S.drag && !S.spill && t - S.lastIn > 3.5) {
        S.w += 260;
        S.lastIn = t;
      }
      // tilt toward the pointer
      const nx = (ptr.x - L.CX) / (L.W / 2),
        ny = (ptr.y - L.CY) / (L.H / 2);
      const tgtX = S.inside || !fine ? -ny * 18 : 0,
        tgtY = S.inside || !fine ? nx * 24 : 0;
      S.tx += (tgtX - S.tx) * Math.min(1, dt * 6);
      S.ty += (tgtY - S.ty) * Math.min(1, dt * 6);
      [S.s, S.sv] = sp(
        S.s,
        S.sv,
        (S.drag ? -0.06 : 0) + (onLogo(ptr.x, ptr.y) && !S.drag && S.inside ? 0.03 : 0),
        260,
        14,
        dt,
      );
      if (S.pop) {
        S.sv += 2.6;
        S.pop = false;
      }
      const z = S.zoom,
        ze = z * z * (3 - 2 * z);
      const sc = (RM ? 1 : 0.6 + 0.4 * intro) * (1 + S.s) * (1 + Math.sin(t * 1.6) * 0.008) * (1 + ze * 7);
      logo.style.transform = `translate(${px(L.CX - L.LW / 2)}px,${px(L.CY + Y - L.LH / 2)}px) perspective(${px(1400)}px) rotateX(${S.tx}deg) rotateY(${S.ty}deg) rotate(${S.ang - (1 - intro) * 40}deg) scale(${sc})`;
      logo.style.opacity = String(intro * (1 - Math.max(0, (z - 0.7) / 0.3)));
      words.forEach((w, i) => {
        w.style.transform = `translateX(${(i === 1 ? 1 : -1) * ze * 900 * k}px)`;
        w.style.opacity = String(1 - ze);
      });
      caps.forEach(c => {
        c.style.opacity = String(1 - ze * 1.5);
      });
      ring.style.transform = `translate(${px(L.CX - L.R * 1.2)}px,${px(L.CY + Y - L.R * 1.2)}px)`;
      ring.style.opacity = S.drag ? '.35' : '0';
      {
        const u2 = (t - S.rip) / 0.9;
        if (u2 >= 0 && u2 <= 1) {
          pulse.style.opacity = String((1 - u2) * 0.8);
          pulse.style.transform = `translate(${px(L.CX - L.R * 1.1)}px,${px(L.CY + Y - L.R * 1.1)}px) scale(${0.7 + u2 * 1.5})`;
        } else pulse.style.opacity = '0';
      }
      // photos
      S.hover = -1;
      const B = L.bounds;
      cards.forEach((c, i) => {
        if (c.held) {
          const x2 = ptr.x + S.cdx,
            y2 = ptr.y + S.cdy;
          c.vx = c.vx * 0.5 + ((x2 - c.out[0]) / dt) * 0.5;
          c.vy = c.vy * 0.5 + ((y2 - c.out[1]) / dt) * 0.5;
          S.cmov += Math.hypot(x2 - c.out[0], y2 - c.out[1]);
          c.out[0] = x2;
          c.out[1] = y2;
        } else if (S.spill && (c.vx || c.vy)) {
          c.out[0] += c.vx * dt;
          c.out[1] += c.vy * dt;
          const f = Math.pow(0.08, dt);
          c.vx *= f;
          c.vy *= f;
          if (c.out[0] < B[0]) {
            c.out[0] = B[0];
            c.vx = Math.abs(c.vx) * 0.6;
          }
          if (c.out[0] > B[2]) {
            c.out[0] = B[2];
            c.vx = -Math.abs(c.vx) * 0.6;
          }
          if (c.out[1] < B[1]) {
            c.out[1] = B[1];
            c.vy = Math.abs(c.vy) * 0.6;
          }
          if (c.out[1] > B[3]) {
            c.out[1] = B[3];
            c.vy = -Math.abs(c.vy) * 0.6;
          }
          if (Math.hypot(c.vx, c.vy) < 4) c.vx = c.vy = 0;
        }
        const el = t - S.spillT - (S.spill ? c.delay : (cards.length - 1 - i) * 0.04);
        if (el > 0 || t < 0.1) [c.p, c.v] = sp(c.p, c.v, S.spill, 95, 13, dt);
        const p = c.p,
          h = L.home[i],
          o = c.out;
        const orbit = (1 - Math.min(1, Math.abs(p))) * ((((S.ang % 360) + 540) % 360) - 180) * 0.12,
          oa = (orbit * Math.PI) / 180;
        const hx = L.CX + (h[0] - L.CX) * Math.cos(oa) - (h[1] - L.CY) * Math.sin(oa),
          hy = L.CY + (h[0] - L.CX) * Math.sin(oa) + (h[1] - L.CY) * Math.cos(oa);
        const x = hx + (o[0] - hx) * p,
          y = hy + (o[1] - hy) * p,
          arc = Math.sin(Math.min(1, Math.max(0, p)) * Math.PI) * -120 * (L === P ? 0.4 : 1);
        const r =
          h[2] +
          orbit +
          (o[2] - h[2]) * p +
          Math.sin(p * Math.PI) * (i % 2 ? 24 : -24) +
          Math.max(-25, Math.min(25, c.vx * 0.012));
        const hw = (L.CW * L.out) / 2,
          hh = (L.CH * L.out) / 2;
        const isH =
          S.spill === 1 && p > 0.8 && (S.cd < 0 || S.cd === i) && Math.abs(ptr.x - x) < hw && Math.abs(ptr.y - y) < hh;
        if (isH) S.hover = i;
        [c.lift, c.lv] = sp(c.lift, c.lv, isH && fine ? 1 : 0, 200, 16, dt);
        const fly = ze * (1.4 + i * 0.25),
          fa = (i / cards.length) * Math.PI * 2 + 1;
        const s =
          (L.rest - (L.rest - L.out) * Math.min(1, Math.max(0, p))) * (1 + c.lift * 0.12) * intro * (1 + fly * 0.8);
        const pk = c.held ? 0 : (0.015 + i * 0.004) * p;
        if (c.held) c.top = ++S.z;
        c.e.style.opacity = String(1 - Math.max(0, ze * 1.3 - 0.3));
        c.e.style.transform = `translate(${px(x - L.CW / 2 + (ptr.x - L.CX) * pk + Math.cos(fa) * fly * 700)}px,${px(y + Y - L.CH / 2 + arc + (ptr.y - L.CY) * pk - c.lift * 16 + Math.sin(fa) * fly * 500)}px) rotate(${r * (1 - c.lift * 0.6)}deg) scale(${s})`;
        c.e.style.zIndex = String(p > 0.5 ? (c.held ? 60 : isH ? 59 : c.top || 22 + i) : 10);
      });
      S.hv += ((S.played || S.spill ? 0 : intro) - S.hv) * Math.min(1, dt * 5);
      hint.style.opacity = String(S.hv);
      // the logo's own cursor
      const over = onLogo(ptr.x, ptr.y) && S.inside;
      [S.cs, S.csv] = sp(S.cs, S.csv, fine && (over || S.drag || S.hover >= 0 || S.cd >= 0) ? 1 : 0, 220, 20, dt);
      cur.classList.toggle('on', fine && S.cs > 0.02);
      const r = sec.getBoundingClientRect();
      cur.style.transform = `translate(${r.left + offsetX() + hx + ptr.x * k}px,${r.top + (ptr.y + Y) * k}px)`;
      const cz = Math.max(0, 26 + 92 * S.cs) * rem();
      curB.style.width = curB.style.height = cz + 'px';
      curB.style.fontSize = 15 * rem() + 'px';
      curB.style.background = S.drag || S.cd >= 0 ? 'var(--green)' : 'var(--yellow)';
      curT.style.opacity = S.cs > 0.75 ? '1' : '0';
      curT.textContent = S.drag
        ? 'SPIN'
        : S.cd >= 0
          ? S.cmov > 8
            ? 'THROW'
            : 'TUCK'
          : S.hover >= 0
            ? 'GRAB'
            : over
              ? S.spill
                ? 'TUCK · DRAG'
                : 'DRAG · CLICK'
              : '';
    };

    let raf = 0,
      last = performance.now(),
      vis = true;
    const io = new IntersectionObserver(
      ([e]) => {
        vis = e.isIntersecting;
      },
      { threshold: 0 },
    );
    io.observe(sec);
    const loop = (n: number) => {
      const dt = Math.min(0.05, (n - last) / 1000);
      last = n;
      if (vis || S.t < 0.2) step(dt);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      zoomST?.kill();
      removeEventListener('resize', layout);
      cur.remove();
      [logo, ...cardEls].forEach(el => el.removeEventListener('pointerdown', pd));
      window.removeEventListener('pointermove', pm);
      window.removeEventListener('pointerup', pu);
      window.removeEventListener('pointercancel', pu);
      sec.removeEventListener('mouseenter', enter);
      sec.removeEventListener('mouseleave', leave);
    };
  }, [photos, capR]);

  return (
    <section
      ref={root}
      className="sec hero lp"
      data-ch={ch}
      data-a={a ?? col}
      style={{ background: bg, ['--h' as string]: '1117rem' }}
    >
      <div
        className="wall"
        style={{ color: wall, fontSize: '150rem', lineHeight: 0.88, left: '-40rem', top: '-30rem' }}
        aria-hidden
      >
        {wallRows(14, 5).map((r, i) => (
          <div key={i}>{r}</div>
        ))}
      </div>
      <div
        className="glow"
        aria-hidden
        style={{
          left: '50%',
          top: '50%',
          width: '1100rem',
          height: '900rem',
          margin: '-450rem 0 0 -550rem',
          background: `radial-gradient(closest-side, ${col}55, transparent)`,
          filter: 'none',
        }}
      />
      <div className="lpRing" />
      <div className="lpPulse" />
      {photos.map(p => (
        <div
          key={p.img}
          className="lpCard"
          style={{ backgroundImage: `url(/assets/${p.img}.jpg)` }}
          role="img"
          aria-label={p.label}
        >
          <i>{p.label}</i>
        </div>
      ))}
      <div
        className="lpLogo"
        tabIndex={0}
        role="button"
        aria-label="E-volution logo. Press Enter to spill the photos, arrow keys to spin it."
      >
        <img src="/assets/globe.png" alt="" draggable={false} />
      </div>
      {eyebrow && (
        <div className="lpCap lpEy" style={{ color: col }}>
          {eyebrow}
        </div>
      )}
      <h1 className="sr">{words.join(' ')}</h1>
      <div className="lpW lpW1" style={{ color: col }} aria-hidden>
        {words[0]}
      </div>
      <div className="lpW lpW2" style={{ color: col }} aria-hidden>
        {words[1]}
      </div>
      <div className="lpW lpW3" style={{ color: col }} aria-hidden>
        {words[2]}
      </div>
      <div className="lpHint" style={{ color: col }}>
        ( drag the logo · click to spill the photos )
      </div>
      <div className="lpCap lpCapL" style={{ color: col }}>
        {capL}
      </div>
      <div className="lpCap lpCapR" style={{ color: col, ...mStyle() }}>
        {capR}
      </div>
    </section>
  );
}
