/**
 * The signature transition between sections (desktop).
 * Each section holds and sinks back as it ends; the next one rises over it, opening out of an E
 * that grows from the middle of the screen to fill it. Sections with their own pinned story skip it.
 * Must be created after the pinned sections, so their pin spacing is already measured.
 */
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PINNED, type MotionCtx } from '../utils';

// The E outline (14 points, 0..1 of its box) and the same points pushed out to the full rectangle.
const E_POINTS = [
  [0, 0.1],
  [0.14, 0],
  [1, 0],
  [1, 0.3],
  [0.84, 0.3],
  [0.84, 0.42],
  [0.95, 0.42],
  [0.95, 0.6],
  [0.84, 0.6],
  [0.84, 0.72],
  [1, 0.72],
  [1, 1],
  [0.12, 1],
  [0, 0.88],
];
const RECT_POINTS = [
  [0, 0],
  [0, 0],
  [1, 0],
  [1, 0.3],
  [1, 0.3],
  [1, 0.42],
  [1, 0.42],
  [1, 0.6],
  [1, 0.6],
  [1, 0.72],
  [1, 0.72],
  [1, 1],
  [0, 1],
  [0, 1],
];

const hasOwnPin = (s: HTMLElement) => s.matches(PINNED) || !!s.querySelector('.reelFull');

export function sectionTransitions({ $$, onRevert }: MotionCtx) {
  const sections = $$<HTMLElement>(':scope > .sec, :scope > .pin-spacer > .sec');

  // later sections stack above earlier ones. A pinned section sits in a pin-spacer, so the spacer is layered too.
  // ScrollTrigger puts back a pinned section's original inline styles whenever it refreshes, so this runs after each refresh.
  const layer = () =>
    sections.forEach((sec, i) => {
      sec.style.zIndex = String(i + 1);
      const wrap = sec.parentElement;
      if (wrap?.classList.contains('pin-spacer')) {
        wrap.style.position = 'relative';
        wrap.style.zIndex = String(i + 1);
        // the spacer itself must not catch clicks meant for the section sinking behind it; the section still does
        wrap.style.pointerEvents = 'none';
        sec.style.pointerEvents = 'auto';
      }
    });
  ScrollTrigger.addEventListener('refresh', layer);
  onRevert(() => ScrollTrigger.removeEventListener('refresh', layer));

  sections.forEach((sec, i) => {
    // outgoing: hold for one screen, step back and dim
    const next = sections[i + 1];
    if (next && !hasOwnPin(sec)) {
      const shade = document.createElement('div');
      shade.className = 'secShade';
      sec.appendChild(shade);
      ScrollTrigger.create({
        trigger: sec,
        start: 'bottom bottom',
        end: () => '+=' + innerHeight,
        pin: true,
        pinSpacing: false,
      });
      gsap
        .timeline({
          scrollTrigger: { trigger: sec, start: 'bottom bottom', end: () => '+=' + innerHeight, scrub: true },
        })
        // a quieter step back: it dims early (so the eye goes to the E opening over it), with a gentler tilt
        .to(
          sec,
          { scale: 0.92, rotationX: 4, transformPerspective: 1800, transformOrigin: '50% 100%', ease: 'none' },
          0,
        )
        .to(shade, { opacity: 0.88, ease: 'power2.out' }, 0);
    }

    // incoming: clip to an E centred on the screen, then morph the E out to the full rectangle
    if (i > 0 && !hasOwnPin(sections[i - 1])) {
      const o = { p: 0 };
      const draw = () => {
        const W = sec.offsetWidth,
          H = sec.offsetHeight,
          t = o.p;
        if (t >= 0.999) {
          sec.style.clipPath = '';
          return;
        }
        const top = sec.getBoundingClientRect().top;
        const ew = W * (0.3 + 0.2 * Math.min(1, t * 2)),
          eh = ew * 0.86,
          ex = (W - ew) / 2;
        const ey = Math.max(0, innerHeight / 2 - top - eh / 2);
        sec.style.clipPath =
          'polygon(' +
          E_POINTS.map((e, k) => {
            const x = ex + e[0] * ew,
              y = ey + e[1] * eh,
              X = RECT_POINTS[k][0] * W,
              Y = RECT_POINTS[k][1] * H;
            return `${(x + (X - x) * t).toFixed(1)}px ${(y + (Y - y) * t).toFixed(1)}px`;
          }).join(',') +
          ')';
      };
      draw();
      gsap.to(o, {
        p: 1,
        ease: 'power2.in',
        onUpdate: draw,
        scrollTrigger: { trigger: sec, start: 'top bottom', end: 'top top', scrub: true, onRefresh: draw },
      });
    }
  });
  layer();
}
