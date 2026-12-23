'use client';
/**
 * Custom cursor (mouse and trackpad only): the official globe follows the pointer and spins with the
 * movement. It grows with a VIEW or PLAY tag over things that open, shrinks over links,
 * and hides over the playable logo, which has its own cursor.
 */
import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export function Cursor() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    document.body.classList.add('cur-on');
    const cur = ref.current!;
    const img = cur.querySelector('img')!;
    const tag = cur.querySelector('span')!;
    const xTo = gsap.quickTo(cur, 'x', { duration: 0.22, ease: 'power3.out' });
    const yTo = gsap.quickTo(cur, 'y', { duration: 0.22, ease: 'power3.out' });
    let lastX = 0;
    let rotation = 0;

    const move = (e: MouseEvent) => {
      xTo(e.clientX);
      yTo(e.clientY);
      rotation += (e.clientX - lastX) * 0.6;
      lastX = e.clientX;
      gsap.to(img, { rotation, duration: 0.5, ease: 'power3.out', overwrite: 'auto' });

      const t = e.target as HTMLElement;
      const view = t.closest('.card,.cardlink,.heroE,.reelTile,.reelFull,.playb');
      const link = !view && t.closest('a,button,.seal');
      cur.classList.toggle('big', !!view);
      cur.classList.toggle('lnk', !!link);
      tag.textContent = t.closest('.playb,[data-reel]') ? 'PLAY' : view ? 'VIEW' : '';
      cur.classList.toggle('hide', !!t.closest('.lp .lpLogo,.lp .lpCard'));
    };
    const down = () => gsap.to(img, { scale: 0.8, duration: 0.15 });
    const up = () => gsap.to(img, { scale: 1, duration: 0.3, ease: 'back.out(3)' });

    window.addEventListener('mousemove', move);
    window.addEventListener('mousedown', down);
    window.addEventListener('mouseup', up);
    return () => {
      window.removeEventListener('mousemove', move);
      window.removeEventListener('mousedown', down);
      window.removeEventListener('mouseup', up);
      document.body.classList.remove('cur-on');
    };
  }, []);

  return (
    <div id="cur" ref={ref} aria-hidden>
      <img src="/assets/globe.png" alt="" />
      <span />
    </div>
  );
}
