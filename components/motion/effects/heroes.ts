/** Photo and colour-block heroes (not the playable logo hero, which runs itself). */
import gsap from 'gsap';
import { E_SHAPES, type MotionCtx } from '../utils';

/** Photos cycle inside the E, the words rise, the E breathes; on desktop it all swings away in perspective as you scroll. */
export function heroes({ $, $$, rem, mobile, introDelay: D }: MotionCtx) {
  $$('.hero:not(.lp)').forEach(h => {
    const layers = $$('.cyc', h),
      caption = $('.capC', h),
      heroE = $('.heroE', h),
      chunk = $('.heroChunk', h);
    const words = $$('.hw', h);

    if (layers.length > 1) {
      const tl = gsap.timeline({ repeat: -1, delay: D });
      layers.forEach((l, i) => {
        const next = layers[(i + 1) % layers.length];
        tl.to({}, { duration: 1.8 })
          .add(() => {
            if (caption)
              caption.textContent = `0${((i + 1) % layers.length) + 1} / 0${layers.length}\u00a0\u00a0 ${next.dataset.cap}`;
          })
          .to(next, { opacity: 1, duration: 0.35 }, '>')
          .to(l, { opacity: 0, duration: 0.01 }, '>')
          .fromTo(
            heroE,
            { scaleX: 0.96, scaleY: 1.03 },
            { scaleX: 1, scaleY: 1, duration: 0.4, ease: 'back.out(3)' },
            '<-.3',
          );
      });
    }
    if (words.length)
      gsap.from(words, { yPercent: 80, opacity: 0, stagger: 0.22, duration: 0.8, ease: 'power3.out', delay: 0.3 + D });
    if (heroE || chunk) gsap.from(heroE || chunk, { scale: 0.3, duration: 1.1, ease: 'back.out(1.6)', delay: D });

    const wall = $('.wall', h);
    if (wall && !mobile) gsap.to(wall, { x: -220 * rem(), duration: 12, ease: 'none', repeat: -1, yoyo: true });
    const glow = $('.glow', h);
    if (glow) gsap.to(glow, { scale: 1.12, duration: 3, yoyo: true, repeat: -1, ease: 'sine.inOut' });
    if (heroE) {
      gsap.set(heroE, { clipPath: E_SHAPES.E });
      gsap
        .timeline({ repeat: -1, yoyo: true, delay: D })
        .to(heroE, { clipPath: E_SHAPES.E1, duration: 2.6, ease: 'sine.inOut' })
        .to(heroE, { clipPath: E_SHAPES.E2, duration: 2.6, ease: 'sine.inOut' });
    }

    if (mobile) return;
    const out = gsap.timeline({ scrollTrigger: { trigger: h, start: 'top top', end: 'bottom top', scrub: 0.6 } });
    if (heroE)
      out.to(heroE, { rotationY: -34, x: -420 * rem(), z: -200, transformPerspective: 1600, ease: 'power1.in' }, 0);
    if (words.length)
      out.to(
        words,
        { x: -700 * rem(), rotationY: -24, transformPerspective: 1600, stagger: 0.04, ease: 'power1.in' },
        0,
      );
    else if (chunk)
      out.to(chunk, { rotationY: -24, x: -300 * rem(), transformPerspective: 1600, ease: 'power1.in' }, 0);
  });
}

/** The hero layers shift with the mouse at different depths (desktop). */
export function heroMouseDepth({ $, $$, onRevert }: MotionCtx) {
  $$('.hero:not(.lp)').forEach(h => {
    const layers = (
      [
        [$('.wall', h), -0.6],
        [$('.heroE', h) || $('.heroChunk', h), 1],
        ...$$('.hw, .flo, .badge', h).map((e, k) => [e, 1.6 + (k % 3) * 0.5]),
      ] as [HTMLElement | null, number][]
    ).filter(l => l[0]) as [HTMLElement, number][];
    const movers = layers.map(([e]) => [
      gsap.quickTo(e, 'xPercent', { duration: 0.9, ease: 'power3.out' }),
      gsap.quickTo(e, 'yPercent', { duration: 0.9, ease: 'power3.out' }),
    ]);
    const move = (e: MouseEvent) => {
      const r = h.getBoundingClientRect();
      if (e.clientY > r.bottom) return;
      const nx = e.clientX / innerWidth - 0.5,
        ny = (e.clientY - r.top) / r.height - 0.5;
      layers.forEach(([, depth], k) => {
        movers[k][0](-nx * depth * 2.2);
        movers[k][1](-ny * depth * 2.2);
      });
    };
    h.addEventListener('mousemove', move);
    onRevert(() => h.removeEventListener('mousemove', move));
  });
}
