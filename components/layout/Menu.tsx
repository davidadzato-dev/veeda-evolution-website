'use client';
/**
 * Full-screen menu. It bursts open as a circle from the menu button and the links stagger in.
 * Hovering a link slides the highlight to it in that page's colour and wipes the photo to that page.
 */
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { TLink } from '@/components/ui/TLink';
import { CONTACT, LINKS, MENU } from '@/content/site';
import { rem, wallRows } from '@/lib/env';

/** Where the circle opens from: the centre of the menu button. */
const ORIGIN = 'at calc(100% - 87rem) 69rem';

export function Menu({ open, onClose, path }: { open: boolean; onClose: () => void; path: string }) {
  const pageIndex = Math.max(
    0,
    LINKS.findIndex(([h]) => h === path || (h !== '/' && path?.startsWith(h))),
  );
  const [hov, setHov] = useState(0);
  const prevHov = useRef(0);

  // open / close
  useEffect(() => {
    const m = '#menu';
    if (open) {
      setHov(pageIndex);
      gsap.set(m, { visibility: 'visible', x: 0 });
      gsap
        .timeline()
        .fromTo(
          m,
          { clipPath: `circle(0% ${ORIGIN})` },
          { clipPath: `circle(150% ${ORIGIN})`, duration: 0.8, ease: 'power3.inOut' },
        )
        .from('#menu .ml', { yPercent: 110, opacity: 0, stagger: 0.06, duration: 0.6, ease: 'power3.out' }, 0.25)
        .from(
          '#menu .mPrev, #menu .mCap, #menu .mFoot, #menu .mTop',
          { y: 40 * rem(), opacity: 0, stagger: 0.06, duration: 0.6, ease: 'power3.out' },
          0.35,
        );
      window.__lenis?.stop();
    } else if (document.querySelector(m)?.getAttribute('data-open')) {
      gsap.to(m, {
        clipPath: `circle(0% ${ORIGIN})`,
        duration: 0.55,
        ease: 'power3.in',
        onComplete: () => {
          gsap.set(m, { visibility: 'hidden' });
        },
      });
      if (window.__evoReady) window.__lenis?.start();
    }
    document.querySelector(m)?.setAttribute('data-open', open ? '1' : '');
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', esc);
    return () => window.removeEventListener('keydown', esc);
  }, [open]); // eslint-disable-line react-hooks/exhaustive-deps

  // hovered link: move the highlight, wipe the photo, refresh the caption
  useEffect(() => {
    if (!open) return;
    const link = document.querySelectorAll<HTMLElement>('#menu .ml')[hov];
    const hl = document.querySelector('#menu .hl') as HTMLElement;
    if (link && hl) {
      const textWidth = link.querySelector('.mt')!.getBoundingClientRect().width;
      gsap.to(hl, {
        top: link.offsetTop - 6 * rem(),
        width: textWidth + 200 * rem(),
        backgroundColor: MENU[hov].col,
        duration: 0.45,
        ease: 'power3.out',
      });
    }
    const photos = document.querySelectorAll<HTMLElement>('#menu .mPrev .ph');
    const forward = hov >= prevHov.current;
    gsap.killTweensOf(photos);
    photos.forEach((p, j) => {
      p.style.zIndex = j === hov ? '2' : '1';
      if (j !== hov) gsap.to(p, { opacity: 0, duration: 0.3, delay: 0.2 });
    });
    if (photos[hov]) {
      gsap.fromTo(
        photos[hov],
        { opacity: 1, clipPath: forward ? 'inset(100% 0 0 0)' : 'inset(0 0 100% 0)', scale: 1.15 },
        { clipPath: 'inset(0% 0 0% 0)', scale: 1, duration: 0.6, ease: 'power3.out' },
      );
    }
    gsap.fromTo('#menu .mCap', { y: 16 * rem(), opacity: 0 }, { y: 0, opacity: 1, duration: 0.4, ease: 'power3.out' });
    prevHov.current = hov;
  }, [hov, open]);

  return (
    <nav id="menu" aria-label="Main" aria-hidden={!open}>
      <div className="wall" style={{ color: '#1d1714', top: '-10rem' }} aria-hidden>
        {wallRows(14).map((r, i) => (
          <div key={i}>{r}</div>
        ))}
      </div>
      <div className="mTop">
        <img src="/assets/globe.png" alt="" />
        <img src="/assets/wordmark.png" alt="E-volution International" />
      </div>
      <button className="close" aria-label="Close menu" onClick={onClose}>
        <i />
        <i />
      </button>
      <div className="hl Ew" />
      <div className="links">
        {LINKS.map(([href, label], i) => (
          <TLink
            key={href}
            href={href}
            className={`ml ${hov === i ? 'act' : ''} ${pageIndex === i ? 'here' : ''}`}
            style={{ top: `calc(var(--mu) * ${190 + i * 148})` }}
          >
            <span className="mn" onMouseEnter={() => setHov(i)}>{`0${i + 1}`}</span>
            <span className="mt" onMouseEnter={() => setHov(i)} onFocus={() => setHov(i)}>
              {label}
            </span>
          </TLink>
        ))}
      </div>
      <div className="mPrev Ef">
        {MENU.map(m => (
          <div key={m.img} className="ph" style={{ backgroundImage: `url(/assets/${m.img}.jpg)` }} />
        ))}
      </div>
      <div className="mCap" style={{ color: MENU[hov].col }}>
        <b>{`0${hov + 1} / 05`}</b>
        {MENU[hov].line}
      </div>
      <div className="mFoot">
        <div className="info">
          {CONTACT.offices[0]}
          <br />
          <a href={CONTACT.tel}>{CONTACT.phone}</a>
        </div>
        <div className="info">
          {CONTACT.offices[1]}
          <br />
          {CONTACT.mena}
        </div>
        <div className="info">{CONTACT.socials.join('\u00a0 ')}</div>
        <TLink href="/contact/" className="btn mTalk">
          Let’s talk →
        </TLink>
      </div>
    </nav>
  );
}
