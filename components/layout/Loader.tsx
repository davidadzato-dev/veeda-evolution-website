'use client';
/**
 * First-visit loader (once per browser session): wallpaper, the E outline draws, the globe spins in,
 * a counter runs to 100, then six blinds close and open onto the page.
 */
import { useEffect, useState } from 'react';
import gsap from 'gsap';
import { prefersReducedMotion, rem, wallRows } from '@/lib/env';

/** Tell the page the intro is over: motion can start and scrolling is unlocked. */
function markReady() {
  window.__evoReady = true;
  window.__lenis?.start();
  window.dispatchEvent(new Event('evo:ready'));
}

export function Loader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (sessionStorage.getItem('evo-loaded') || prefersReducedMotion()) {
      setVisible(false);
      markReady();
      return;
    }
    sessionStorage.setItem('evo-loaded', '1');
    window.__lenis?.stop();

    const L = '#loader';
    const counter = { v: 0 };
    const cnt = document.querySelector(`${L} .cnt`) as HTMLElement;
    const tl = gsap.timeline({ onComplete: () => setVisible(false) });
    tl.to(`${L} .lglow`, { opacity: 0.7, scale: 1.12, duration: 1.1, yoyo: true, repeat: 3, ease: 'sine.inOut' }, 0)
      .to(`${L} .lrows`, { x: -160 * rem(), duration: 4.2, ease: 'none' }, 0)
      .to(`${L} .lframe path`, { strokeDashoffset: 0, duration: 0.9, ease: 'power2.inOut' }, 0.1)
      .from(`${L} .lg`, { scale: 0.2, rotation: -140, opacity: 0, duration: 1, ease: 'back.out(1.5)' }, 0.6)
      .from(
        [`${L} .lw`, `${L} .lsub`],
        { y: 24 * rem(), opacity: 0, stagger: 0.12, duration: 0.6, ease: 'power3.out' },
        1.2,
      )
      .from(`${L} .cnt`, { opacity: 0, duration: 0.4 }, 0.2)
      .to(
        counter,
        {
          v: 100,
          duration: 2.5,
          ease: 'power1.inOut',
          onUpdate: () => {
            cnt.textContent = String(Math.round(counter.v)).padStart(3, '0');
          },
        },
        0.3,
      )
      .to(`${L} .lg`, { scale: 1.12, duration: 0.25, yoyo: true, repeat: 1 }, 2.8)
      // blinds close, everything behind them is hidden, then they open onto the page
      .to(`${L} .blinds i`, { scaleY: 1, stagger: 0.05, duration: 0.4, ease: 'power3.in' }, 3.0)
      .set(
        [`${L} .lrows`, `${L} .lbg`, `${L} .lglow`, `${L} .lframe`, `${L} .lg`, `${L} .lw`, `${L} .lsub`, `${L} .cnt`],
        { autoAlpha: 0 },
        3.65,
      )
      .call(markReady, [], 3.65)
      .set(`${L} .blinds i`, { transformOrigin: '50% 100%' }, 3.65)
      .to(`${L} .blinds i`, { scaleY: 0, stagger: 0.05, duration: 0.45, ease: 'power3.out' }, 3.7);
    return () => {
      tl.kill();
    };
  }, []);

  if (!visible) return null;
  return (
    <div id="loader" aria-label="Loading">
      <div className="lbg" />
      <div className="lrows" aria-hidden>
        {wallRows(10, 4).map((r, i) => (
          <div key={i}>{r}</div>
        ))}
      </div>
      <div className="lglow" />
      <svg className="lframe" viewBox="0 0 300 262" preserveAspectRatio="none" aria-hidden>
        <path
          d="M0 26.2 L42 0 L300 0 L300 78.6 L252 78.6 L252 110 L285 110 L285 157.2 L252 157.2 L252 188.6 L300 188.6 L300 262 L36 262 L0 230.6 Z"
          fill="none"
          stroke="#FFF3DC"
          strokeOpacity=".75"
          strokeWidth="1.5"
          pathLength={1}
        />
      </svg>
      <img className="lg" src="/assets/globe.png" alt="" />
      <img className="lw" src="/assets/wordmark.png" alt="E-volution International" />
      <div className="lsub">ACCRA · ABU DHABI · SINCE 2010</div>
      <div className="cnt">000</div>
      <div className="blinds">
        <i />
        <i />
        <i />
        <i />
        <i />
        <i />
      </div>
    </div>
  );
}
