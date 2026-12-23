import { rem } from '@/lib/env';
/**
 * Shared pieces for the scroll and ambient motion.
 * Every effect receives a MotionCtx and finds its elements by class name inside the page.
 */
import gsap from 'gsap';

export type MotionCtx = {
  /** The page wrapper. Effects only look inside it. */
  page: HTMLElement;
  /** First match inside `root` (the page by default). */
  $: <T extends Element = HTMLElement>(selector: string, root?: ParentNode) => T;
  /** All matches inside `root` (the page by default), as an array. */
  $$: <T extends Element = HTMLElement>(selector: string, root?: ParentNode) => T[];
  /** One design pixel of the 1728px desktop frame, in screen pixels. */
  rem: () => number;
  /** Below the phone breakpoint: only the lighter effects run. */
  mobile: boolean;
  /** Seconds to hold intro animations while the first-visit loader is still playing. */
  introDelay: number;
  /** Register clean-up (event listeners etc.) to run when the motion is torn down or rebuilt. */
  onRevert: (fn: () => void) => void;
};

export function createCtx(page: HTMLElement, mobile: boolean, cleanups: (() => void)[]): MotionCtx {
  return {
    page,
    $: (s, r = page) => r.querySelector(s) as never,
    $$: (s, r = page) => [...r.querySelectorAll(s)] as never,
    rem,
    mobile,
    introDelay: window.__evoReady ? 0 : 4.3,
    onRevert: fn => {
      cleanups.push(fn);
    },
  };
}

/** The E outlines, as CSS clip paths: the E, flipped, bold, bold flipped, and two breathing states. */
export const E_SHAPES = {
  E: 'polygon(0% 10%,14% 0%,100% 0%,100% 30%,84% 30%,84% 42%,95% 42%,95% 60%,84% 60%,84% 72%,100% 72%,100% 100%,12% 100%,0% 88%)',
  Ef: 'polygon(100% 10%,86% 0%,0% 0%,0% 30%,16% 30%,16% 42%,5% 42%,5% 60%,16% 60%,16% 72%,0% 72%,0% 100%,88% 100%,100% 88%)',
  Eb: 'polygon(0% 16%,22% 0%,100% 0%,100% 32%,58% 32%,58% 44%,86% 44%,86% 58%,58% 58%,58% 70%,100% 70%,100% 100%,18% 100%,0% 84%)',
  Ebf: 'polygon(100% 16%,78% 0%,0% 0%,0% 32%,42% 32%,42% 44%,14% 44%,14% 58%,42% 58%,42% 70%,0% 70%,0% 100%,82% 100%,100% 84%)',
  E1: 'polygon(0% 16%,20% 0%,100% 0%,100% 32%,80% 32%,80% 44%,92% 44%,92% 58%,80% 58%,80% 70%,100% 70%,100% 100%,16% 100%,0% 84%)',
  E2: 'polygon(0% 6%,10% 0%,100% 0%,100% 26%,86% 26%,86% 40%,97% 40%,97% 62%,86% 62%,86% 76%,100% 76%,100% 100%,8% 100%,0% 92%)',
};

/** In a scrolling list, the line at position `p` (0..1) is sharp; the one above and below blur, the rest fade out. */
export function focusLine(items: HTMLElement[], p: number) {
  const n = items.length;
  items.forEach((item, i) => {
    const distance = Math.abs(i - p * (n - 1));
    item.style.filter = `blur(${Math.min(distance * 5, 14)}px)`;
    item.style.opacity = String(Math.max(0, 1 - distance * 0.55));
  });
}

/** Wipe a stack of photo layers to layer `index`: it reveals upwards when moving forward, downwards when going back. */
export function wipePhoto(layers: HTMLElement[], index: number, forward: boolean) {
  gsap.killTweensOf(layers);
  layers.forEach((l, j) => {
    l.style.zIndex = j === index ? '2' : '1';
    if (j !== index) gsap.to(l, { opacity: 0, duration: 0.35, delay: 0.15 });
  });
  gsap.fromTo(
    layers[index],
    { opacity: 1, clipPath: forward ? 'inset(100% 0 0 0)' : 'inset(0 0 100% 0)', scale: 1.18 },
    { clipPath: 'inset(0% 0 0% 0)', scale: 1, duration: 0.6, ease: 'power3.out' },
  );
}

/** Swap the text of some elements: the old text lifts out, the new text rises in. */
export function swapText(els: (HTMLElement | null)[], values: string[], rem: number, onSwap?: () => void) {
  const targets = els.filter(Boolean) as HTMLElement[];
  gsap
    .timeline()
    .to(targets, { y: -14 * rem, opacity: 0, duration: 0.15, stagger: 0.03 })
    .add(() => {
      targets.forEach((el, k) => {
        el.textContent = values[k];
      });
      onSwap?.();
    })
    .fromTo(
      targets,
      { y: 14 * rem, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.3, stagger: 0.05, ease: 'power3.out' },
    );
}

/** Selector for sections that run their own pinned scroll story (other effects leave them alone). */
export const PINNED = '.casePin,.typePin,.yearPin,.stackPin';
