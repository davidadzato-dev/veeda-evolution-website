/**
 * Motion for the office patterns (components/patterns/Patterns.tsx).
 *   edgeDrips   the paint runs down over the top of the section as it arrives (desktop and phones)
 *   chunkDrips  drips grow out from under a chunk, each at its own pace, with a small bounce
 *   shards      drift at their own depth and straighten as you scroll past
 *   stripes     draw themselves out of their corner
 *   dots        pop in one after another
 *   wall lines  slide in sideways with the scroll, cut by the screen edges; the hard shadow lands last
 */
import gsap from 'gsap';
import type { MotionCtx } from '../utils';

/** Drips running down over the top of a section, on every screen size. */
export function edgeDrips({ $$ }: MotionCtx) {
  $$('.edgeDrips').forEach(el => {
    const drips = $$('.d', el);
    const tl = gsap.timeline({
      scrollTrigger: { trigger: el.closest('.sec')!, start: 'top bottom', end: 'top 25%', scrub: 0.4 },
    });
    drips.forEach((d, i) =>
      tl.fromTo(
        d,
        { scaleY: 0 },
        { scaleY: 1, ease: 'power2.out', duration: 0.5 + ((i * 37) % 10) / 20 },
        ((i * 53) % 10) / 25,
      ),
    );
  });
}

/** Desktop: drips off chunks, shards, stripes, dots and the wall slogans. */
export function patterns({ $$, rem }: MotionCtx) {
  $$('.drips:not(.edgeDrips)').forEach(el => {
    const drips = $$('.d', el);
    const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 90%', end: 'top 40%', scrub: 0.5 } });
    drips.forEach((d, i) =>
      tl.fromTo(
        d,
        { scaleY: 0 },
        { scaleY: 1, ease: 'back.out(1.6)', duration: 0.6 + ((i * 41) % 10) / 15 },
        ((i * 29) % 10) / 20,
      ),
    );
  });

  $$('.shard').forEach(svg => {
    const sec = svg.closest('.sec')!;
    $$('path', svg).forEach((p, k) =>
      gsap.fromTo(
        p,
        { y: (70 + k * 30) * rem(), rotation: k % 2 ? 7 : -7 },
        {
          y: -40 * rem(),
          rotation: 0,
          ease: 'none',
          scrollTrigger: { trigger: sec, start: 'top bottom', end: 'bottom top', scrub: 0.6 },
        },
      ),
    );
  });

  $$('.stripes').forEach(svg => {
    const lines = $$('path', svg);
    gsap.set(lines, { strokeDasharray: 1, strokeDashoffset: 1 });
    gsap.to(lines, {
      strokeDashoffset: 0,
      stagger: 0.15,
      ease: 'none',
      scrollTrigger: { trigger: svg, start: 'top 95%', end: 'top 45%', scrub: 0.5 },
    });
  });

  $$('.dots').forEach(svg =>
    gsap.from($$('circle', svg), {
      scale: 0,
      transformOrigin: '50% 50%',
      stagger: 0.06,
      duration: 0.5,
      ease: 'back.out(2.4)',
      scrollTrigger: { trigger: svg, start: 'top 88%' },
    }),
  );

  $$('.wallSec').forEach(sec => {
    const lines = $$('.wallLine', sec);
    lines.forEach(l => {
      const dir = +(l.dataset.dir || 1);
      gsap.fromTo(
        l,
        { xPercent: dir * 22 },
        { xPercent: 0, ease: 'none', scrollTrigger: { trigger: sec, start: 'top bottom', end: 'top 15%', scrub: 0.6 } },
      );
      gsap.fromTo(
        l,
        { '--sh': 0 },
        {
          '--sh': 1,
          ease: 'back.out(3)',
          scrollTrigger: { trigger: sec, start: 'top 30%', end: 'top 5%', scrub: 0.4 },
        },
      );
    });
  });
}
