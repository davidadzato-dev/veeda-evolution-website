'use client';
/** The official globe as a small seal you can spin: drag it round, or click for a full turn. */
import { useEffect, useRef } from 'react';

export function SpinSeal({ x, y, w = 240, glow }: { x: number; y: number; w?: number; glow?: string }) {
  const ref = useRef<HTMLImageElement>(null);
  useEffect(() => {
    const el = ref.current!;
    const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const S = { a: -160, w: 0, drag: false, last: 0, moved: 0, t: 0, s: 0, intro: 0 };
    const centre = () => {
      const r = el.getBoundingClientRect();
      return [r.left + r.width / 2, r.top + r.height / 2];
    };
    const down = (e: PointerEvent) => {
      e.preventDefault();
      el.setPointerCapture(e.pointerId);
      const [cx, cy] = centre();
      S.drag = true;
      document.documentElement.classList.add('nosel');
      S.moved = 0;
      S.last = Math.atan2(e.clientY - cy, e.clientX - cx);
      S.w = 0;
    };
    const move = (e: PointerEvent) => {
      if (!S.drag) return;
      const [cx, cy] = centre();
      const a = Math.atan2(e.clientY - cy, e.clientX - cx);
      let d = a - S.last;
      if (d > Math.PI) d -= 2 * Math.PI;
      if (d < -Math.PI) d += 2 * Math.PI;
      S.last = a;
      const deg = (d * 180) / Math.PI;
      S.a += deg;
      S.moved += Math.abs(deg);
      S.w = S.w * 0.5 + deg * 60 * 0.5;
    };
    const up = () => {
      if (!S.drag) return;
      S.drag = false;
      document.documentElement.classList.remove('nosel');
      if (S.moved < 6) S.w += 900;
    };
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        S.w += 900;
      }
    };
    el.addEventListener('pointerdown', down);
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerup', up);
    el.addEventListener('pointercancel', up);
    el.addEventListener('keydown', key);
    let raf = 0,
      prev = performance.now(),
      vis = true;
    const io = new IntersectionObserver(([e]) => {
      vis = e.isIntersecting;
    });
    io.observe(el);
    const loop = (n: number) => {
      const dt = Math.min(0.05, (n - prev) / 1000);
      prev = n;
      raf = requestAnimationFrame(loop);
      if (!vis) return;
      if (window.__evoReady) S.intro = Math.min(1, S.intro + dt / 1.2);
      S.t += dt;
      if (!S.drag) {
        S.a += S.w * dt;
        S.w *= Math.pow(0.2, dt);
        if (Math.abs(S.w) < 30) {
          const tgt = Math.round(S.a / 360) * 360;
          S.w += ((tgt - S.a) * 40 - S.w * 10) * dt;
        }
      }
      const e = 1 - Math.pow(1 - S.intro, 3);
      const fy = RM ? 0 : Math.sin(S.t * 1.4) * 10,
        fr = RM ? 0 : Math.sin(S.t * 1.4) * 4;
      el.style.transform = `translateY(${fy}rem) rotate(${S.a * (S.intro < 1 ? 1 : 1) + fr - (1 - e) * 0}deg) scale(${e})`;
      if (S.intro < 1 && !S.drag) S.a += (0 - S.a) * Math.min(1, dt * 3);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      el.removeEventListener('pointerdown', down);
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerup', up);
      el.removeEventListener('pointercancel', up);
      el.removeEventListener('keydown', key);
    };
  }, []);
  return (
    <>
      {glow && (
        <div
          className="glow"
          aria-hidden
          style={{
            left: `${x - 90}rem`,
            top: `${y - 106}rem`,
            width: '420rem',
            height: '420rem',
            background: `radial-gradient(closest-side, ${glow}, transparent)`,
            opacity: 0.7,
          }}
        />
      )}
      <img
        ref={ref}
        className="abs seal"
        src="/assets/globe.png"
        alt="E-volution globe. Drag to spin it."
        tabIndex={0}
        draggable={false}
        style={{ left: `${x}rem`, top: `${y}rem`, width: `${w}rem`, ['--o' as string]: -1 }}
      />
    </>
  );
}
