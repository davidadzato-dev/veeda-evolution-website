/**
 * Motion for the office patterns (components/patterns/Patterns.tsx).
 *   edge drips   once the section has opened out of the E, the paint from above runs down over it
 *   chunk drips  drips drop out from under a chunk once, each at its own pace, with a bounce
 *   paint life   the longest drip keeps creeping, and every few seconds a drop falls off its tip
 *   shards       drift at their own depth and straighten as you scroll past (desktop)
 *   stripes      draw themselves out of their corner (desktop)
 *   dots         pop in one after another (desktop)
 *   wall lines   slide in sideways as the section arrives; the hard shadow lands as it settles
 */
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { MotionCtx } from '../utils';

/** A pseudo-random 0..1 from an index, so every drip gets its own (but repeatable) timing. */
const jitter = (i: number, k: number) => ((i * k) % 10) / 10;

/** Drips drop down once: each one at its own pace, with a little overshoot like real paint. */
function pour(el: HTMLElement, $$: MotionCtx['$$'], start: string, slow = 1) {
  const drips = $$('.d', el);
  gsap.set(drips, { scaleY: 0 });
  const tl = gsap.timeline({ paused: true });
  drips.forEach((d, i) =>
    tl.to(
      d,
      { scaleY: 1, duration: (0.7 + jitter(i, 37) * 0.8) * slow, ease: 'back.out(1.5)' },
      jitter(i, 53) * 0.45 * slow,
    ),
  );
  ScrollTrigger.create({
    trigger: el,
    start,
    onEnter: () => tl.play(),
    onLeaveBack: () => tl.reverse(),
  });
  return tl;
}

/** The longest drip creeps on, and now and then a drop forms at its tip and falls. Runs only while in view. */
function paintLife(el: HTMLElement, $: MotionCtx['$'], rem: number) {
  const long = $('.long', el),
    drop = $('.drop', el);
  if (!long || !drop) return;
  const creep = gsap.to(long, {
    scaleY: 1.12,
    duration: 2.6,
    ease: 'sine.inOut',
    yoyo: true,
    repeat: -1,
    paused: true,
  });
  const fall = gsap
    .timeline({ repeat: -1, repeatDelay: 2.2, paused: true })
    .set(drop, { y: 0, opacity: 1, scale: 0, transformOrigin: '50% 0%' })
    .to(drop, { scale: 1, duration: 0.7, ease: 'power1.out' })
    .to(drop, { y: 170 * rem, duration: 0.55, ease: 'power2.in' })
    .to(drop, { opacity: 0, duration: 0.15 }, '-=.15');
  ScrollTrigger.create({
    trigger: el,
    start: 'top bottom',
    end: 'bottom top',
    onToggle: st => [creep, fall].forEach(t => (st.isActive ? t.play() : t.pause())),
  });
}

/**
 * Paint from the section above runs down over the top of this one.
 * On desktop it waits until the section has finished opening out of the E (top near the top of the screen),
 * so the whole pour is seen; on phones (no E) it starts as the section comes into view.
 */
export function edgeDrips({ $, $$, rem, mobile }: MotionCtx) {
  $$('.edgeDrips').forEach(el => {
    pour(el, $$, mobile ? 'top 80%' : 'top 12%', mobile ? 0.8 : 1);
    paintLife(el, $, rem());
  });
}

/**
 * The wall slogans.
 *   drift    each line slides in sideways as the section arrives (scrubbed with the scroll)
 *   stamp    once the wall is in place, the letters are stamped on one by one, each landing a little crooked
 *            and settling, then the hard shadow lands under them
 *   lift     on desktop the letters near the mouse rise off the wall, like loose stencils
 */
export function wallSlogans({ $$, mobile, rem, onRevert }: MotionCtx) {
  $$('.wallSec').forEach(sec => {
    const lines = $$('.wallLine', sec);
    const letters = $$('.wl', sec).filter(l => l.textContent!.trim());

    lines.forEach(l => {
      const dir = +(l.dataset.dir || 1);
      gsap.fromTo(
        l,
        { xPercent: dir * (mobile ? 30 : 22) },
        {
          xPercent: 0,
          ease: 'none',
          scrollTrigger: { trigger: sec, start: 'top bottom', end: mobile ? 'top 20%' : 'top top', scrub: 0.6 },
        },
      );
    });

    gsap.set(lines, { '--sh': 0 });
    gsap.set(letters, {
      yPercent: -70,
      opacity: 0,
      scale: 1.25,
      rotation: (i: number) => (i % 2 ? 1 : -1) * (5 + jitter(i, 7) * 7),
    });
    gsap
      .timeline({
        scrollTrigger: { trigger: sec, start: mobile ? 'top 70%' : 'top 8%', toggleActions: 'play none none reverse' },
      })
      .to(letters, {
        yPercent: 0,
        opacity: 1,
        scale: 1,
        duration: 0.5,
        ease: 'back.out(2.2)',
        stagger: 0.05,
      })
      .to(letters, { rotation: 0, duration: 0.6, ease: 'elastic.out(1, 0.5)', stagger: 0.03 }, 0.25)
      .to(lines, { '--sh': 1, duration: 0.45, ease: 'back.out(3)', stagger: 0.1 }, '-=0.55');

    if (mobile || !matchMedia('(pointer: fine)').matches) return;
    const lift = letters.map(l => gsap.quickTo(l, 'y', { duration: 0.45, ease: 'power3.out' }));
    const reach = 300 * rem();
    const onMove = (e: MouseEvent) =>
      letters.forEach((l, i) => {
        const b = l.getBoundingClientRect();
        const d = Math.hypot(e.clientX - (b.left + b.width / 2), e.clientY - (b.top + b.height / 2));
        lift[i](-Math.max(0, 1 - d / reach) * 34 * rem());
      });
    const onLeave = () => lift.forEach(q => q(0));
    sec.addEventListener('mousemove', onMove);
    sec.addEventListener('mouseleave', onLeave);
    onRevert(() => {
      sec.removeEventListener('mousemove', onMove);
      sec.removeEventListener('mouseleave', onLeave);
    });
  });
}

/** Desktop: drips off chunks, shards, stripes and dots. */
export function patterns({ $, $$, rem }: MotionCtx) {
  $$('.drips:not(.edgeDrips)').forEach(el => {
    pour(el, $$, 'top 75%');
    paintLife(el, $, rem());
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
}
