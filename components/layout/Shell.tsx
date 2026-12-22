'use client';
/**
 * Site frame that stays on screen across pages: header, menu, tagline badge, chapter counter,
 * cursor, grain, the first-visit loader, smooth scrolling, page transitions and the reel player.
 * Each part lives in its own file in this folder.
 */
import { useState, type ReactNode } from 'react';
import { TLink } from '@/components/ui/TLink';
import { ReelPlayer } from '@/components/interactive/ReelPlayer';
import { Loader } from './Loader';
import { Menu } from './Menu';
import { Cursor } from './Cursor';
import { useSmoothScroll } from './useSmoothScroll';
import { useHeaderHide } from './useHeaderHide';
import { usePageTransitions } from './usePageTransitions';

export function Shell({ children }: { children: ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  useSmoothScroll();
  useHeaderHide();
  const path = usePageTransitions(closeMenu);

  return (
    <>
      <div id="grain" aria-hidden />
      <Loader />

      <header id="hdr">
        <TLink href="/" className="home" aria-label="E-volution International, home">
          <img className="glo" src="/assets/globe.png" alt="" />
          <img className="wm" src="/assets/wordmark.png" alt="E-volution International" />
        </TLink>
        <button id="tabBtn" aria-label="Open menu" aria-expanded={menuOpen} onClick={() => setMenuOpen(true)}>
          <i style={{ top: '22rem' }} />
          <i style={{ top: '32rem' }} />
          <i style={{ top: '42rem' }} />
        </button>
      </header>
      {/* tagline badge and chapter counter: PageMotion updates their colour and text per section */}
      <div id="tag" aria-hidden>
        <span>
          From concept
          <br />
          to show day.
        </span>
        <span className="bd Eb" />
      </div>
      <div id="counter" aria-hidden>
        (01) E-VOLUTION
      </div>

      <Menu open={menuOpen} onClose={closeMenu} path={path} />

      <div id="swipe" className="E" aria-hidden />
      <Cursor />
      <ReelPlayer />
      <main id="app">{children}</main>
    </>
  );
}
