'use client';
/**
 * Wraps a page and runs its motion. Effects find their elements by class name, so a page only
 * needs the right classes on its sections (see the comment at the top of each effect).
 *
 * Desktop gets the full set: pinned stories, the section transition, parallax and depth.
 * Phones get the lighter set: reveals, fills, tickers, the photo cycle.
 *
 * The ORDER below matters: ScrollTrigger measures positions in creation order, so pinned sections
 * are created before the effects further down the page, and the section transition comes last.
 */
import { useEffect, useRef, type ReactNode } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { isPhone, prefersReducedMotion, PHONE_MAX } from '@/lib/env';
import { createCtx } from './utils';
import { setChapter, trackChapters } from './effects/chapters';
import { headingsRise, manifesto, outlineFill, speedLean, waves } from './effects/text';
import { heroes, heroMouseDepth } from './effects/heroes';
import { eventsPin, reelPin, servicesPin, typesPin, yearsPin } from './effects/pins';
import {
  cardsParallax,
  depthFloat,
  footerReveal,
  photoDrift,
  servicesScroll,
  wallpaperDrift,
} from './effects/parallax';
import { desktopFloats, desktopFloatsLate, sharedEntrances, sharedLoops } from './effects/ambient';
import { sectionTransitions } from './effects/sectionTransition';
import { edgeDrips, patterns, wallSlogans } from './effects/patterns';

gsap.registerPlugin(ScrollTrigger);

export function PageMotion({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const page = ref.current!;
    const reduced = prefersReducedMotion();
    let gsapCtx: gsap.Context | null = null;
    let cleanups: (() => void)[] = [];
    let cancelled = false;

    const init = () => {
      if (cancelled) return;
      cleanups = [];
      const c = createCtx(page, isPhone(), cleanups);

      gsapCtx = gsap.context(() => {
        setChapter(c, c.$('.sec'));
        waves(c, reduced);
        if (reduced) {
          // reduced motion: show every outline line filled and stop here
          c.$$('.ol .f').forEach(f => gsap.set(f, { clipPath: 'inset(0 0% 0 0)' }));
          return;
        }
        heroes(c);
        manifesto(c);

        if (!c.mobile) {
          reelPin(c);
          servicesPin(c);
          cardsParallax(c);
          footerReveal(c);
          desktopFloats(c);
          eventsPin(c);
          yearsPin(c);
          typesPin(c);
          photoDrift(c);
          headingsRise(c);
          servicesScroll(c);
          desktopFloatsLate(c);
          patterns(c);

          sectionTransitions(c); // after every pin
          wallpaperDrift(c);
          depthFloat(c);
          speedLean(c);
          heroMouseDepth(c);
        }

        sharedLoops(c);
        edgeDrips(c);
        wallSlogans(c);
        outlineFill(c);
        sharedEntrances(c);
        trackChapters(c);
      }, page);
      ScrollTrigger.refresh();
    };

    const teardown = () => {
      gsapCtx?.revert();
      gsapCtx = null;
      cleanups.forEach(fn => fn());
    };

    // work cards open their case study with a shared-element zoom (handled in the layout)
    const onClick = (e: MouseEvent) => {
      const card = (e.target as HTMLElement).closest('[data-case]') as HTMLElement | null;
      if (!card) return;
      e.preventDefault();
      window.dispatchEvent(new CustomEvent('evo:zoom', { detail: { el: card, href: card.dataset.case } }));
    };
    page.addEventListener('click', onClick);

    // start once the fonts are in, so text is measured at its real size
    document.fonts.ready.then(() => requestAnimationFrame(init));

    // crossing the phone breakpoint reloads; any other width change rebuilds the motion at the new size
    let width = innerWidth;
    let timer = 0;
    const onResize = () => {
      if (innerWidth < PHONE_MAX !== width < PHONE_MAX) {
        location.reload();
        return;
      }
      if (innerWidth === width) return;
      width = innerWidth;
      clearTimeout(timer);
      timer = window.setTimeout(() => {
        const y = scrollY;
        teardown();
        init();
        window.__lenis?.scrollTo(y, { immediate: true, force: true });
      }, 250);
    };
    addEventListener('resize', onResize);

    return () => {
      cancelled = true;
      clearTimeout(timer);
      teardown();
      page.removeEventListener('click', onClick);
      removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <div ref={ref} className="page">
      {children}
    </div>
  );
}
