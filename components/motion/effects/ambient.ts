/** Loops and one-off entrances that are not tied to scroll position. */
import gsap from 'gsap';
import type { MotionCtx } from '../utils';

/** Desktop: the floating play button, photo riders, badges and the About "We are" words sliding in. */
export function desktopFloats({ $$, rem, onRevert }: MotionCtx) {
  // The play button stays where it is and breathes; when the mouse comes near it leans towards it,
  // so it meets you instead of running away (the whole reel picture plays the reel too).
  $$('.playb').forEach(b => {
    gsap.to(b, { scale: 1.06, duration: 1.2, yoyo: true, repeat: -1, ease: 'sine.inOut' });
    const sec = b.closest<HTMLElement>('.sec');
    if (!sec || !matchMedia('(pointer: fine)').matches) return;
    const toX = gsap.quickTo(b, 'x', { duration: 0.6, ease: 'power3.out' }),
      toY = gsap.quickTo(b, 'y', { duration: 0.6, ease: 'power3.out' });
    const onMove = (e: MouseEvent) => {
      const r = b.getBoundingClientRect();
      const cx = r.left + r.width / 2 - +gsap.getProperty(b, 'x'),
        cy = r.top + r.height / 2 - +gsap.getProperty(b, 'y');
      const dx = e.clientX - cx,
        dy = e.clientY - cy,
        pull = Math.max(0, 1 - Math.hypot(dx, dy) / (380 * rem()));
      toX(dx * pull * 0.45);
      toY(dy * pull * 0.45);
    };
    const onLeave = () => {
      toX(0);
      toY(0);
    };
    sec.addEventListener('mousemove', onMove);
    sec.addEventListener('mouseleave', onLeave);
    onRevert(() => {
      sec.removeEventListener('mousemove', onMove);
      sec.removeEventListener('mouseleave', onLeave);
    });
  });
  $$('.rider').forEach((r, i) =>
    gsap.to(r, { y: (i % 2 ? -24 : 24) * rem(), duration: 1.6 + i * 0.3, yoyo: true, repeat: -1, ease: 'sine.inOut' }),
  );
  $$('.ride').forEach(r => {
    const vertical = !!r.closest('[data-ch="Offices"]');
    gsap.to(r, {
      x: vertical ? 0 : -1300 * rem(),
      y: vertical ? 520 * rem() : 0,
      duration: 3.5,
      yoyo: true,
      repeat: -1,
      ease: 'sine.inOut',
    });
  });
}

export function desktopFloatsLate({ $, $$, rem }: MotionCtx) {
  $$('.weL').forEach(e =>
    gsap.from(e, { x: -500 * rem(), duration: 1, ease: 'power3.out', scrollTrigger: { trigger: e, start: 'top 85%' } }),
  );
  $$('.weR').forEach(e =>
    gsap.from(e, { x: 500 * rem(), duration: 1, ease: 'power3.out', scrollTrigger: { trigger: e, start: 'top 85%' } }),
  );
  $$('.flo').forEach((f, i) =>
    gsap.to(f, { y: (i % 2 ? -26 : 26) * rem(), duration: 1.6 + i * 0.2, yoyo: true, repeat: -1, ease: 'sine.inOut' }),
  );
  $$('.badge').forEach((b, i) =>
    gsap.to(b, { y: (i ? -24 : 24) * rem(), duration: 1.5, yoyo: true, repeat: -1, ease: 'sine.inOut' }),
  );
  // a marker steps down a list of rows, highlighting each in turn
  $$('.follow').forEach(f => {
    const rows = $$('.row', f.closest('.sec')!);
    const tl = gsap.timeline({ repeat: -1 });
    rows.forEach((_, i) => {
      tl.to(f, { y: i * 118 * rem(), duration: 0.5, ease: 'power3.inOut' })
        .add(() =>
          rows.forEach((x, j) => {
            x.style.opacity = j === i ? '1' : '.55';
            $('.rn', x).style.fontFamily = j === i ? 'Unb' : '';
          }),
        )
        .to({}, { duration: 1 });
    });
  });
}

/** Desktop and phones: tickers, marquees, entrances and the little auto-playing player. */
export function sharedLoops({ $$, rem }: MotionCtx) {
  // What we do: the service list ticks up one line at a time
  $$('.svlist .in').forEach(l =>
    gsap.fromTo(
      l,
      { y: 0 },
      { y: () => -(l.firstElementChild as HTMLElement).offsetHeight * 4, duration: 6, ease: 'steps(4)', repeat: -1 },
    ),
  );
  // photo strip and client marquee run sideways
  $$('.strip').forEach(s =>
    gsap.to(s, {
      x: () => -((s.firstElementChild as HTMLElement).offsetWidth + 12 * rem()) * 4,
      duration: 10,
      ease: 'none',
      repeat: -1,
    }),
  );
  $$('.circ').forEach(c =>
    gsap.from(c, { scaleX: 0.34, duration: 1, ease: 'back.out(1.5)', scrollTrigger: { trigger: c, start: 'top 80%' } }),
  );
}

export function sharedEntrances({ $, $$, rem, mobile }: MotionCtx) {
  $$('.mq').forEach(m => gsap.to(m, { xPercent: -50, duration: 16, ease: 'none', repeat: -1 }));
  $$('.fwm').forEach(w =>
    gsap.from(w, {
      y: 140 * rem(),
      opacity: 0,
      duration: 1,
      ease: 'power3.out',
      scrollTrigger: { trigger: w, start: 'top 95%' },
    }),
  );
  $$('.fglo').forEach(g =>
    gsap.from(g, {
      rotation: -180,
      scale: 0,
      duration: 1.2,
      ease: 'back.out(1.6)',
      scrollTrigger: { trigger: g, start: 'top 95%' },
    }),
  );
  $$('.talk').forEach(t =>
    gsap.from(t, {
      rotation: -8,
      scale: 0.7,
      duration: 1,
      ease: 'back.out(1.6)',
      scrollTrigger: { trigger: t, start: 'top 85%' },
    }),
  );
  $$('.city,.prom,.flo,.glance,.typeChunk,.weP').forEach((e, i) =>
    gsap.from(e, {
      y: mobile ? 40 : 120 * rem(),
      opacity: 0,
      duration: 0.9,
      ease: 'power3.out',
      delay: (i % 4) * 0.08,
      scrollTrigger: { trigger: e, start: 'top 92%' },
    }),
  );
  // a small player that steps through three chapters with a progress bar
  $$('.player').forEach(p => {
    const shots = $$('.pl', p),
      chapters = $$('.chap', p.parentNode!),
      bar = $('.prog', p.parentNode!);
    const tl = gsap.timeline({ repeat: -1 });
    shots.forEach((_, i) => {
      tl.add(() => {
        shots.forEach((x, j) => gsap.to(x, { opacity: j === i ? 1 : 0, duration: 0.4 }));
        chapters.forEach((c, j) => {
          c.style.opacity = j === i ? '1' : '.6';
        });
      }).fromTo(bar, { width: `${i * 33.3}%` }, { width: `${(i + 1) * 33.3}%`, duration: 2.4, ease: 'none' });
    });
  });
}
