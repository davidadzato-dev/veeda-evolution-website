'use client';
/**
 * Site chrome that stays on screen across pages: header, menu, tagline badge, chapter counter,
 * custom cursor, grain, the loader on first visit, smooth scrolling and the page transitions.
 */
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { TLink, previewHref } from './TLink';

gsap.registerPlugin(ScrollTrigger);

const LINKS: [string, string][] = [['/', 'Home'], ['/about/', 'About us'], ['/services/', 'Services'], ['/work/', 'Work'], ['/contact/', 'Contact']];
const rows = (n: number, rep = 6) => Array.from({ length: n }, (_, i) => (i % 2 ? 'VOLUTIONE-' : 'E-VOLUTION').repeat(rep));
const rem = () => (window.innerWidth < 768 ? window.innerWidth / 700 : window.innerWidth / 1728);

declare global { interface Window { __evoReady?: boolean; __lenis?: Lenis } }

export function Shell({ children }: { children: ReactNode }) {
  const router = useRouter();
  const path = usePathname();
  const [menu, setMenu] = useState(false);
  const [loading, setLoading] = useState(true);
  const pending = useRef<string | null>(null);
  const curRef = useRef<HTMLDivElement>(null);

  // smooth scroll
  useEffect(() => {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) { window.__evoReady = true; return; }
    const lenis = new Lenis({ lerp: 0.09 });
    window.__lenis = lenis;
    lenis.on('scroll', ScrollTrigger.update);
    const tick = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(tick); gsap.ticker.lagSmoothing(0);
    return () => { gsap.ticker.remove(tick); lenis.destroy(); window.__lenis = undefined; };
  }, []);

  // header: the logo slides away while scrolling down and comes back on any scroll up (the menu button stays)
  useEffect(() => {
    const home = document.querySelector('#hdr .home') as HTMLElement; let last = scrollY;
    const on = () => {
      const y = scrollY, d = y - last; last = y;
      if (y < 140) home.classList.remove('away');
      else if (d > 4) home.classList.add('away');
      else if (d < -4) home.classList.remove('away');
    };
    addEventListener('scroll', on, { passive: true });
    return () => removeEventListener('scroll', on);
  }, []);

  // loader: once per browser session
  useEffect(() => {
    const seen = sessionStorage.getItem('evo-loaded');
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (seen || reduce) { setLoading(false); ready(); return; }
    sessionStorage.setItem('evo-loaded', '1');
    window.__lenis?.stop();
    const L = '#loader', c = { v: 0 };
    const cnt = document.querySelector(`${L} .cnt`) as HTMLElement;
    const tl = gsap.timeline({ onComplete: () => setLoading(false) });
    tl.to(`${L} .lglow`, { opacity: .7, scale: 1.12, duration: 1.1, yoyo: true, repeat: 3, ease: 'sine.inOut' }, 0)
      .to(`${L} .lrows`, { x: -160 * rem(), duration: 4.2, ease: 'none' }, 0)
      .to(`${L} .lframe path`, { strokeDashoffset: 0, duration: .9, ease: 'power2.inOut' }, .1)
      .from(`${L} .lg`, { scale: .2, rotation: -140, opacity: 0, duration: 1, ease: 'back.out(1.5)' }, .6)
      .from([`${L} .lw`, `${L} .lsub`], { y: 24 * rem(), opacity: 0, stagger: .12, duration: .6, ease: 'power3.out' }, 1.2)
      .from(`${L} .cnt`, { opacity: 0, duration: .4 }, .2)
      .to(c, { v: 100, duration: 2.5, ease: 'power1.inOut', onUpdate: () => { cnt.textContent = String(Math.round(c.v)).padStart(3, '0'); } }, .3)
      .to(`${L} .lg`, { scale: 1.12, duration: .25, yoyo: true, repeat: 1 }, 2.8)
      .to(`${L} .blinds i`, { scaleY: 1, stagger: .05, duration: .4, ease: 'power3.in' }, 3.0)
      .set([`${L} .lrows`, `${L} .lbg`, `${L} .lglow`, `${L} .lframe`, `${L} .lg`, `${L} .lw`, `${L} .lsub`, `${L} .cnt`], { autoAlpha: 0 }, 3.65)
      .call(ready, [], 3.65)
      .set(`${L} .blinds i`, { transformOrigin: '50% 100%' }, 3.65)
      .to(`${L} .blinds i`, { scaleY: 0, stagger: .05, duration: .45, ease: 'power3.out' }, 3.7);
    return () => { tl.kill(); };
  }, []);
  function ready() { window.__evoReady = true; window.__lenis?.start(); window.dispatchEvent(new Event('evo:ready')); }

  // page transitions: yellow E swipes across, route changes underneath
  useEffect(() => {
    const go = (e: Event) => {
      const href = (e as CustomEvent<string>).detail;
      if (!process.env.NEXT_PUBLIC_PREVIEW && href === path) { setMenu(false); window.__lenis?.scrollTo(0); return; }
      pending.current = href;
      gsap.timeline()
        .set('#swipe', { x: 0 })
        .to('#swipe', { x: -1.25 * innerWidth, duration: .55, ease: 'power3.in' })
        .call(() => { setMenu(false); if (process.env.NEXT_PUBLIC_PREVIEW) location.assign(previewHref(href)); else router.push(href); });
    };
    const zoom = (e: Event) => {
      const { el, href } = (e as CustomEvent<{ el: HTMLElement; href: string }>).detail;
      const src = (el.querySelector('.ph') as HTMLElement) || el; const r = src.getBoundingClientRect();
      const z = document.createElement('div'); z.id = 'zoom'; z.style.backgroundImage = getComputedStyle(src).backgroundImage;
      Object.assign(z.style, { left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', height: r.height + 'px' });
      document.body.appendChild(z); pending.current = 'zoom:' + href;
      gsap.to(z, { left: 0, top: 0, width: innerWidth, height: innerHeight, duration: .9, ease: 'power3.inOut', onComplete: () => { if (process.env.NEXT_PUBLIC_PREVIEW) location.assign(previewHref(href)); else router.push(href); } });
    };
    window.addEventListener('evo:go', go); window.addEventListener('evo:zoom', zoom);
    return () => { window.removeEventListener('evo:go', go); window.removeEventListener('evo:zoom', zoom); };
  }, [path, router]);

  // when the new route has rendered, reset scroll and uncover it
  useEffect(() => {
    window.__lenis ? window.__lenis.scrollTo(0, { immediate: true, force: true }) : window.scrollTo(0, 0);
    const p = pending.current; pending.current = null;
    if (!p) return;
    if (p.startsWith('zoom:')) { const z = document.getElementById('zoom'); if (z) gsap.to(z, { opacity: 0, duration: .6, delay: .3, onComplete: () => z.remove() }); return; }
    gsap.timeline().to('#swipe', { x: -2.6 * innerWidth, duration: .6, ease: 'power3.out', delay: .05 }).set('#swipe', { x: 0 });
  }, [path]);

  // menu open / close
  useEffect(() => {
    const m = '#menu';
    if (menu) {
      gsap.set(m, { visibility: 'visible' });
      gsap.timeline().to(m, { x: 0, duration: .55, ease: 'power3.out' }).from('#menu .ml', { x: -500 * rem(), stagger: .07, duration: .55, ease: 'power3.out' }, '-=.3');
      window.__lenis?.stop();
    } else {
      gsap.to(m, { x: '100%', duration: .5, ease: 'power3.in', onComplete: () => { gsap.set(m, { visibility: 'hidden' }); } });
      gsap.set('#menu .hl', { scaleX: 0 });
      if (window.__evoReady) window.__lenis?.start();
    }
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setMenu(false);
    window.addEventListener('keydown', esc); return () => window.removeEventListener('keydown', esc);
  }, [menu]);
  const hover = (e: React.MouseEvent<HTMLElement>) => {
    const a = e.currentTarget; document.querySelectorAll('#menu .ml').forEach(x => x.classList.toggle('act', x === a));
    const hl = document.querySelector('#menu .hl') as HTMLElement;
    gsap.set(hl, { top: a.offsetTop - 8 * rem() }); gsap.fromTo(hl, { scaleX: 0 }, { scaleX: 1, duration: .35, ease: 'power3.out' });
  };

  // custom cursor (mouse only)
  useEffect(() => {
    if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    document.body.classList.add('cur-on');
    const cur = curRef.current!; const xTo = gsap.quickTo(cur, 'x', { duration: .25, ease: 'power3.out' }), yTo = gsap.quickTo(cur, 'y', { duration: .25, ease: 'power3.out' });
    const mv = (e: MouseEvent) => {
      xTo(e.clientX); yTo(e.clientY);
      const t = e.target as HTMLElement;
      cur.classList.toggle('big', !!t.closest('.card,.cardlink,.heroE,.reelTile'));
      cur.classList.toggle('hide', !!t.closest('.lp .lpLogo,.lp .lpCard'));
      cur.classList.toggle('dk', !!t.closest('.talk,.btn,.pill,.svM,[data-cream],#tabBtn,.prom,.badge,.glance,.office,.chunk'));
    };
    window.addEventListener('mousemove', mv);
    return () => { window.removeEventListener('mousemove', mv); document.body.classList.remove('cur-on'); };
  }, []);

  return (
    <>
      <div id="grain" aria-hidden />
      {loading && (
        <div id="loader" aria-label="Loading">
          <div className="lbg" />
          <div className="lrows" aria-hidden>{rows(10, 4).map((r, i) => <div key={i}>{r}</div>)}</div>
          <div className="lglow" />
          <svg className="lframe" viewBox="0 0 300 262" preserveAspectRatio="none" aria-hidden><path d="M0 26.2 L42 0 L300 0 L300 78.6 L252 78.6 L252 110 L285 110 L285 157.2 L252 157.2 L252 188.6 L300 188.6 L300 262 L36 262 L0 230.6 Z" fill="none" stroke="#FFF3DC" strokeOpacity=".75" strokeWidth="1.5" pathLength={1} /></svg>
          <img className="lg" src="/assets/globe.png" alt="" />
          <img className="lw" src="/assets/wordmark.png" alt="E-volution International" />
          <div className="lsub">ACCRA · ABU DHABI · SINCE 2010</div>
          <div className="cnt">000</div>
          <div className="blinds"><i /><i /><i /><i /><i /><i /></div>
        </div>
      )}
      <header id="hdr">
        <TLink href="/" className="home" aria-label="E-volution International, home">
          <img className="glo" src="/assets/globe.png" alt="" />
          <img className="wm" src="/assets/wordmark.png" alt="E-volution International" />
        </TLink>
        <button id="tabBtn" aria-label="Open menu" aria-expanded={menu} onClick={() => setMenu(true)}><i style={{ top: '22rem' }} /><i style={{ top: '32rem' }} /><i style={{ top: '42rem' }} /></button>
      </header>
      <div id="tag" aria-hidden><span>From concept<br />to show day.</span><span className="bd Eb" /></div>
      <div id="counter" aria-hidden>(01)  E-VOLUTION</div>

      <nav id="menu" aria-label="Main" aria-hidden={!menu}>
        <div className="wall" style={{ color: '#1d1714', top: '-10rem' }} aria-hidden>{rows(14).map((r, i) => <div key={i}>{r}</div>)}</div>
        <button className="close" aria-label="Close menu" onClick={() => setMenu(false)}><i /><i /></button>
        <div className="hl" />
        <div className="links">
          {LINKS.map(([href, label], i) => (
            <TLink key={href} href={href} className="ml" style={{ top: `calc(${150 + i * 150}rem)` }}>
              <span onMouseEnter={e => hover({ currentTarget: e.currentTarget.parentElement } as React.MouseEvent<HTMLElement>)}>{label}</span>
            </TLink>
          ))}
        </div>
        <div className="abs Ef mprev dOnly" style={{ left: '1120rem', top: '200rem', width: '520rem', height: '560rem', overflow: 'hidden' }}><div className="ph" style={{ backgroundImage: 'url(/assets/crew.jpg)' }} /></div>
        <div className="mInfo">
          <div className="info" style={{ left: '1120rem', top: '840rem' }}>Accra, Ghana<br /><a href="tel:+233544357800">+233 54 435 7800</a></div>
          <div className="info" style={{ left: '1380rem', top: '840rem' }}>Abu Dhabi, UAE<br />E-volution International MENA</div>
          <div className="info" style={{ left: '1120rem', top: '960rem' }}>Facebook &nbsp; X</div>
        </div>
      </nav>

      <div id="swipe" className="E" aria-hidden />
      <div id="cur" className="Eb" ref={curRef} aria-hidden><span>View</span></div>
      <main id="app">{children}</main>
    </>
  );
}
