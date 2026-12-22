'use client';
/**
 * Page transitions.
 * - Links (TLink) fire `evo:go`: a yellow E swipes across, the route changes underneath, then it swipes off.
 * - Work cards fire `evo:zoom`: the card photo grows to fill the screen before the case study opens.
 */
import { useEffect, useRef } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import gsap from 'gsap';
import { previewHref } from '@/components/ui/TLink';
import { IS_PREVIEW } from '@/lib/env';

export function usePageTransitions(closeMenu: () => void) {
  const router = useRouter();
  const path = usePathname();
  const pending = useRef<string | null>(null);

  const open = (href: string) => (IS_PREVIEW ? location.assign(previewHref(href)) : router.push(href));

  // start a transition
  useEffect(() => {
    const go = (e: Event) => {
      const href = (e as CustomEvent<string>).detail;
      if (!IS_PREVIEW && href === path) {
        closeMenu();
        window.__lenis?.scrollTo(0);
        return;
      }
      pending.current = href;
      gsap
        .timeline()
        .set('#swipe', { x: 0 })
        .to('#swipe', { x: -1.25 * innerWidth, duration: 0.55, ease: 'power3.in' })
        .call(() => {
          closeMenu();
          open(href);
        });
    };

    const zoom = (e: Event) => {
      const { el, href } = (e as CustomEvent<{ el: HTMLElement; href: string }>).detail;
      const src = (el.querySelector('.ph') as HTMLElement) || el;
      const r = src.getBoundingClientRect();
      const z = document.createElement('div');
      z.id = 'zoom';
      z.style.backgroundImage = getComputedStyle(src).backgroundImage;
      Object.assign(z.style, {
        left: r.left + 'px',
        top: r.top + 'px',
        width: r.width + 'px',
        height: r.height + 'px',
      });
      document.body.appendChild(z);
      pending.current = 'zoom:' + href;
      gsap.to(z, {
        left: 0,
        top: 0,
        width: innerWidth,
        height: innerHeight,
        duration: 0.9,
        ease: 'power3.inOut',
        onComplete: () => open(href),
      });
    };

    window.addEventListener('evo:go', go);
    window.addEventListener('evo:zoom', zoom);
    return () => {
      window.removeEventListener('evo:go', go);
      window.removeEventListener('evo:zoom', zoom);
    };
  }, [path, router]); // eslint-disable-line react-hooks/exhaustive-deps

  // finish it once the new route has rendered: reset the scroll and uncover the page
  useEffect(() => {
    if (window.__lenis) window.__lenis.scrollTo(0, { immediate: true, force: true });
    else window.scrollTo(0, 0);
    const p = pending.current;
    pending.current = null;
    if (!p) return;
    if (p.startsWith('zoom:')) {
      const z = document.getElementById('zoom');
      if (z) gsap.to(z, { opacity: 0, duration: 0.6, delay: 0.3, onComplete: () => z.remove() });
      return;
    }
    gsap
      .timeline()
      .to('#swipe', { x: -2.6 * innerWidth, duration: 0.6, ease: 'power3.out', delay: 0.05 })
      .set('#swipe', { x: 0 });
  }, [path]);

  return path;
}
