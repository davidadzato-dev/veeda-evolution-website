'use client';
import Link from 'next/link';
import type { CSSProperties, ReactNode, MouseEvent } from 'react';

/** In a preview build every page sits at the top level: '/about/' becomes 'about.html', '/work/3i-africa-summit/' 'work-3i-africa-summit.html'. */
export const previewHref = (href: string) =>
  href === '/' ? 'index.html' : href.replace(/^\/|\/$/g, '').replace(/\//g, '-') + '.html';

/**
 * A link that plays the yellow E swipe between pages.
 * The Shell listens for `evo:go`, covers the screen, changes route, then uncovers it.
 */
export function TLink({
  href,
  children,
  className,
  style,
  onClick,
  ...rest
}: {
  href: string;
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  onClick?: () => void;
  'aria-label'?: string;
}) {
  const go = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.();
    if (
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      href.startsWith('http') ||
      href.startsWith('mailto') ||
      href.startsWith('tel')
    )
      return;
    e.preventDefault();
    window.dispatchEvent(new CustomEvent('evo:go', { detail: href }));
  };
  // Preview builds (NEXT_PUBLIC_PREVIEW=1) are hosted under an unknown sub-path: plain links, relative to the site root.
  if (process.env.NEXT_PUBLIC_PREVIEW)
    return (
      <a href={previewHref(href)} className={className} style={style} onClick={go} {...rest}>
        {children}
      </a>
    );
  return (
    <Link href={href} className={className} style={style} onClick={go} {...rest}>
      {children}
    </Link>
  );
}
