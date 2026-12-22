/** Scroll-linked depth (desktop): things move at their own speeds as the page scrolls. */
import gsap from 'gsap';
import { PINNED, type MotionCtx } from '../utils';

/** Work cards drift at three different speeds. */
export function cardsParallax({ $$, rem }: MotionCtx) {
  $$('.card').forEach((card, i) => {
    const d = (40 + (i % 3) * 40) * rem();
    gsap.fromTo(
      card,
      { y: d },
      { y: -d, ease: 'none', scrollTrigger: { trigger: card, start: 'top bottom', end: 'bottom top', scrub: true } },
    );
  });
}

/** The footer content slides up from slightly above as the footer arrives. */
export function footerReveal({ $$, rem }: MotionCtx) {
  $$('.fin').forEach(f =>
    gsap.fromTo(
      f,
      { y: -120 * rem() },
      {
        y: 0,
        ease: 'none',
        scrollTrigger: { trigger: f.parentNode as Element, start: 'top bottom', end: 'top top', scrub: true },
      },
    ),
  );
}

/** Photos drift inside their frames (not the ones that swap or cycle). */
export function photoDrift({ $$ }: MotionCtx) {
  $$('.isPh:not(.tSwap):not(.ySwap):not(.swap):not(.heroE):not(.player) > .ph, .cimg > .ph, .city > .ph').forEach(
    ph => {
      gsap.set(ph, { scale: 1.16 });
      gsap.fromTo(
        ph,
        { yPercent: -7 },
        {
          yPercent: 7,
          ease: 'none',
          scrollTrigger: { trigger: ph.parentElement!, start: 'top bottom', end: 'bottom top', scrub: true },
        },
      );
    },
  );
}

/** Services page: each photo slides in from its side, the E behind it follows, the outline number drifts. */
export function servicesScroll({ $, $$, rem }: MotionCtx) {
  $$('.svc').forEach(sec => {
    const photo = $('.svPh', sec),
      number = $('.deco.unb', sec),
      backE = $('.deco.E, .deco.Ef', sec);
    const side = (el: HTMLElement) => (el.classList.contains('Ef') ? 1 : -1);
    if (photo)
      gsap.fromTo(
        photo,
        { x: side(photo) * 260 * rem(), rotation: side(photo) * 4 },
        {
          x: 0,
          rotation: 0,
          ease: 'none',
          scrollTrigger: { trigger: sec, start: 'top bottom', end: 'top 20%', scrub: 0.6 },
        },
      );
    if (backE)
      gsap.fromTo(
        backE,
        { x: side(backE) * 400 * rem() },
        { x: 0, ease: 'none', scrollTrigger: { trigger: sec, start: 'top bottom', end: 'top 10%', scrub: 0.6 } },
      );
    if (number)
      gsap.fromTo(
        number,
        { yPercent: 30 },
        {
          yPercent: -20,
          ease: 'none',
          scrollTrigger: { trigger: sec, start: 'top bottom', end: 'bottom top', scrub: true },
        },
      );
  });
}

/** The E-VOLUTION wallpaper rows slide sideways in opposite directions. */
export function wallpaperDrift({ $$, rem }: MotionCtx) {
  $$('.sec:not(.lp) > .wall, .sec:not(.lp) .wall').forEach(w => {
    [...w.children].forEach((row, k) =>
      gsap.fromTo(
        row,
        { x: (k % 2 ? -1 : 1) * 160 * rem() },
        {
          x: (k % 2 ? 1 : -1) * 160 * rem(),
          ease: 'none',
          scrollTrigger: { trigger: w.closest('.sec')!, start: 'top bottom', end: 'bottom top', scrub: 0.4 },
        },
      ),
    );
  });
}

/** Blocks, badges and cards float at their own speeds (yPercent, so it never fights their other motion). */
export function depthFloat({ $$ }: MotionCtx) {
  const speeds = [14, -10, 22, -16, 8, 18];
  $$('.chunk, .city, .prom, .glance, .office, .rider, .circ, .num').forEach((el, k) => {
    if (el.closest(`.lp,.hero,${PINNED}`)) return;
    // a headline chunk above drifting cards stays put, so the cards never slide over its words
    if (el.matches('.chunk') && el.closest('.sec')?.querySelector('.card')) return;
    const d = speeds[k % speeds.length];
    gsap.fromTo(
      el,
      { yPercent: d },
      {
        yPercent: -d,
        ease: 'none',
        scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: 0.5 },
      },
    );
  });
}
