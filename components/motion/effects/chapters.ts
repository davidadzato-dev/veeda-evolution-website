/**
 * Header colour and chapter counter follow the section in view.
 * Each section carries data-ch (chapter name), data-a (accent colour) and data-cream (light ground).
 */
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { MotionCtx } from '../utils';

export function setChapter({ $$ }: MotionCtx, sec: HTMLElement) {
  document.documentElement.style.setProperty('--a', sec.dataset.a || '#FF6A00');
  document.body.classList.toggle('on-cream', !!sec.dataset.cream);
  // the logo heroes end their headline in the bottom-right corner, so the corner tagline steps aside there
  document.body.classList.toggle('tag-off', sec.classList.contains('lp'));

  const chapters: string[] = [];
  $$('.sec').forEach(s => {
    const name = s.dataset.ch!;
    if (!chapters.includes(name)) chapters.push(name);
  });
  const counter = document.getElementById('counter');
  if (counter) {
    const n = String(chapters.indexOf(sec.dataset.ch!) + 1).padStart(2, '0');
    counter.textContent = `(${n})  ${sec.dataset.ch!.toUpperCase()}`;
  }
}

export function trackChapters(c: MotionCtx) {
  c.$$('.sec').forEach(s =>
    ScrollTrigger.create({
      trigger: s,
      start: 'top 50%',
      end: 'bottom 50%',
      onToggle: e => e.isActive && setChapter(c, s),
    }),
  );
}
