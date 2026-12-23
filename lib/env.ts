/**
 * Small browser helpers shared by the layout and the motion code.
 */
import type Lenis from 'lenis';

declare global {
  interface Window {
    /** Set once the first-visit loader has finished (or was skipped). */
    __evoReady?: boolean;
    /** The smooth-scroll instance, so any component can stop, start or jump the page. */
    __lenis?: Lenis;
  }
}

/**
 * Phones (either way up), and tablets held upright, get the stacked one-column layout. Keep in step with the CSS media
 * queries (styles/*.css use this same query).
 */
export const COMPACT = '(max-width: 767px), (max-width: 1199px) and (orientation: portrait), (max-height: 520px)';

export const isPhone = () => matchMedia(COMPACT).matches;

/**
 * One design pixel in screen pixels: the root font size. Desktop is drawn on a 1728px-wide frame, capped
 * by the screen height on very wide screens; phones on a 700px-wide frame (see styles/base.css).
 */
export const rem = () => parseFloat(getComputedStyle(document.documentElement).fontSize) || innerWidth / 1728;

/** Left offset of the centred desktop layout on very wide screens (0 elsewhere). */
export const offsetX = () => (isPhone() ? 0 : Math.max(0, (innerWidth - 1728 * rem()) / 2));

export const prefersReducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Static preview builds (NEXT_PUBLIC_PREVIEW=1) use plain page links instead of client routing. */
export const IS_PREVIEW = !!process.env.NEXT_PUBLIC_PREVIEW;

/** Rows of the E-VOLUTION wallpaper text. */
export const wallRows = (n: number, rep = 6) =>
  Array.from({ length: n }, (_, i) => (i % 2 ? 'VOLUTIONE-' : 'E-VOLUTION').repeat(rep));
