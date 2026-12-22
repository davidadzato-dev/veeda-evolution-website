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

/** Phones get their own layout below this width (px). Keep in step with the CSS media queries. */
export const PHONE_MAX = 768;

export const isPhone = () => window.innerWidth < PHONE_MAX;

/**
 * One design pixel in screen pixels.
 * Desktop is drawn on a 1728px-wide frame, phones on a 700px-wide one (see styles/base.css).
 */
export const rem = () => window.innerWidth / (isPhone() ? 700 : 1728);

export const prefersReducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Static preview builds (NEXT_PUBLIC_PREVIEW=1) use plain page links instead of client routing. */
export const IS_PREVIEW = !!process.env.NEXT_PUBLIC_PREVIEW;

/** Rows of the E-VOLUTION wallpaper text. */
export const wallRows = (n: number, rep = 6) =>
  Array.from({ length: n }, (_, i) => (i % 2 ? 'VOLUTIONE-' : 'E-VOLUTION').repeat(rep));
