'use client';
/** The header logo slides away while scrolling down and comes back on any scroll up. The menu button stays. */
import { useEffect } from 'react';

export function useHeaderHide() {
  useEffect(() => {
    const home = document.querySelector('#hdr .home') as HTMLElement;
    let last = scrollY;
    const onScroll = () => {
      const y = scrollY;
      const delta = y - last;
      last = y;
      if (y < 140) home.classList.remove('away');
      else if (delta > 4) home.classList.add('away');
      else if (delta < -4) home.classList.remove('away');
    };
    addEventListener('scroll', onScroll, { passive: true });
    return () => removeEventListener('scroll', onScroll);
  }, []);
}
