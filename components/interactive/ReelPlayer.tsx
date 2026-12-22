'use client';
/**
 * Full-screen showreel player, opened by any element with `data-reel` (the PLAY REEL buttons).
 *
 * The real showreel video isn't supplied yet. Put it at public/assets/showreel.mp4 and set
 * SHOWREEL_SRC below to '/assets/showreel.mp4': the player then plays the video.
 * Until then it plays a photo reel of E-volution's own events.
 */
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { SHOTS } from '@/content/site';

// The current file is a placeholder reel made from E-volution's photos. Replace it with the real showreel.
const SHOWREEL_SRC = '/assets/showreel.mp4';
const PLACEHOLDER = true; // set to false once the real showreel is in place

const SHOT = 2.6; // seconds per photo

export function ReelPlayer() {
  const [open, setOpen] = useState(false);
  const [paused, setPaused] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const tl = useRef<gsap.core.Timeline | null>(null);
  const origin = useRef('50% 50%');

  useEffect(() => {
    const click = (e: MouseEvent) => {
      const b = (e.target as HTMLElement).closest('[data-reel]') as HTMLElement | null;
      if (!b) return;
      e.preventDefault();
      const r = b.getBoundingClientRect();
      origin.current = `${r.left + r.width / 2}px ${r.top + r.height / 2}px`;
      setOpen(true);
    };
    document.addEventListener('click', click);
    return () => document.removeEventListener('click', click);
  }, []);

  useEffect(() => {
    const el = root.current!;
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
      if (e.key === ' ' && open) {
        e.preventDefault();
        setPaused(p => !p);
      }
    };
    if (open) {
      window.__lenis?.stop();
      gsap.set(el, { visibility: 'visible' });
      gsap.fromTo(
        el,
        { clipPath: `circle(0% at ${origin.current})` },
        { clipPath: `circle(150% at ${origin.current})`, duration: 0.8, ease: 'power3.inOut' },
      );
      setPaused(false);
      const vid = el.querySelector('video');
      if (vid) {
        vid.currentTime = 0;
        vid.play().catch(() => {});
        const bar = el.querySelector('.rpBar i') as HTMLElement,
          tc = el.querySelector('.rpTc') as HTMLElement;
        vid.ontimeupdate = () => {
          const s = vid.currentTime;
          bar.style.width = `${(s / (vid.duration || 1)) * 100}%`;
          tc.textContent = `00:${String(Math.floor(s)).padStart(2, '0')}:${String(Math.floor((s % 1) * 25)).padStart(2, '0')}`;
        };
      } else {
        // photo reel: each shot wipes in out of an E, then slowly pushes in
        const shots = [...el.querySelectorAll<HTMLElement>('.rpShot')],
          cap = el.querySelector('.rpCap') as HTMLElement,
          bar = el.querySelector('.rpBar i') as HTMLElement,
          tc = el.querySelector('.rpTc') as HTMLElement;
        gsap.set(shots, { opacity: 0, zIndex: 1 });
        const t = gsap.timeline({
          repeat: -1,
          onUpdate: () => {
            const s = t.time();
            tc.textContent = `00:${String(Math.floor(s)).padStart(2, '0')}:${String(Math.floor((s % 1) * 25)).padStart(2, '0')}`;
            bar.style.width = `${(s / t.duration()) * 100}%`;
          },
        });
        shots.forEach((sh, i) => {
          const at = i * SHOT;
          t.set(sh, { zIndex: 3, opacity: 1 }, at)
            .fromTo(
              sh,
              {
                clipPath:
                  i % 2 ? 'polygon(0% 0%,0% 0%,0% 100%,0% 100%)' : 'polygon(100% 0%,100% 0%,100% 100%,100% 100%)',
              },
              { clipPath: 'polygon(0% 0%,100% 0%,100% 100%,0% 100%)', duration: 0.55, ease: 'power3.inOut' },
              at,
            )
            .fromTo(
              sh.firstElementChild,
              { scale: 1.22, xPercent: i % 2 ? -3 : 3 },
              { scale: 1.02, xPercent: 0, duration: SHOT + 0.6, ease: 'none' },
              at,
            )
            .call(
              () => {
                cap.innerHTML = `<b>${SHOTS[i].name}</b><span>${SHOTS[i].where}</span>`;
                gsap.fromTo(
                  cap.children,
                  { y: 20, opacity: 0 },
                  { y: 0, opacity: 1, stagger: 0.08, duration: 0.5, ease: 'power3.out' },
                );
              },
              [],
              at + 0.15,
            )
            .set(
              shots.filter(x => x !== sh),
              { zIndex: 1 },
              at + 0.56,
            )
            .set(sh, { zIndex: 2 }, at + 0.56);
        });
        t.to({}, { duration: 0.01 }, shots.length * SHOT);
        tl.current = t;
      }
      window.addEventListener('keydown', key);
    } else if (el.dataset.was) {
      gsap.to(el, {
        clipPath: `circle(0% at ${origin.current})`,
        duration: 0.55,
        ease: 'power3.in',
        onComplete: () => {
          gsap.set(el, { visibility: 'hidden' });
          tl.current?.kill();
          tl.current = null;
        },
      });
      el.querySelector('video')?.pause();
      if (window.__evoReady) window.__lenis?.start();
    }
    el.dataset.was = open ? '1' : '';
    return () => window.removeEventListener('keydown', key);
  }, [open]);

  useEffect(() => {
    const vid = root.current?.querySelector('video');
    if (vid) {
      if (paused) vid.pause();
      else if (open) vid.play().catch(() => {});
    } else if (tl.current) tl.current.paused(paused);
  }, [paused, open]);

  return (
    <div ref={root} className="rp" role="dialog" aria-modal="true" aria-label="E-volution showreel" aria-hidden={!open}>
      <div className="rpFrame">
        {SHOWREEL_SRC ? (
          <video src={SHOWREEL_SRC} playsInline muted controls={false} loop preload="none" />
        ) : (
          SHOTS.map(s => (
            <div key={s.img + s.name} className="rpShot">
              <div className="ph" style={{ backgroundImage: `url(/assets/${s.img}.jpg)` }} />
            </div>
          ))
        )}
        <i className="vf tl" />
        <i className="vf tr" />
        <i className="vf bl" />
        <i className="vf br" />
        <div className="rpRec">
          <span className="rpDot" /> REC <span className="rpTc">00:00:00</span>
        </div>
        <div className="rpCap" />
      </div>
      <div className="rpBar">
        <i />
      </div>
      <div className="rpRow">
        <div className="rpTitle">E-volution® Showreel</div>
        {(PLACEHOLDER || !SHOWREEL_SRC) && (
          <div className="rpNote">
            Placeholder reel made from E-volution’s event photos. The final showreel is still to come.
          </div>
        )}
        <button className="btn rpBtn" onClick={() => setPaused(p => !p)}>
          {paused ? 'Play  ▶' : 'Pause  ❚❚'}
        </button>
        <button className="rpClose" aria-label="Close the showreel" onClick={() => setOpen(false)}>
          <i />
          <i />
        </button>
      </div>
    </div>
  );
}
