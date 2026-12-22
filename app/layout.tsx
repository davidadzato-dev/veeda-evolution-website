import type { Metadata, Viewport } from 'next';
// styles, in cascade order (later files can override earlier ones)
import '@/styles/base.css';
import '@/styles/layout.css';
import '@/styles/header.css';
import '@/styles/cursor.css';
import '@/styles/loader.css';
import '@/styles/menu.css';
import '@/styles/transitions.css';
import '@/styles/sections.css';
import '@/styles/logo-play.css';
import '@/styles/reel-player.css';
import '@/styles/patterns.css';
import { Shell } from '@/components/layout/Shell';

export const metadata: Metadata = {
  title: { default: 'E-volution International · From concept to show day', template: '%s · E-volution International' },
  description:
    'E-volution International is a marketing communications and events firm in Accra and Abu Dhabi. Event management, audio-visual, brand activations and advertising, since 2010.',
  icons: { icon: '/assets/globe.png' },
};
export const viewport: Viewport = { themeColor: '#3A0806', width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preload" href="/fonts/unbounded-latin-900-normal.woff2" as="font" type="font/woff2" crossOrigin="" />
        <link rel="preload" href="/fonts/archivo-latin-700-normal.woff2" as="font" type="font/woff2" crossOrigin="" />
        <link
          rel="preload"
          href="/fonts/bebas-neue-latin-400-normal.woff2"
          as="font"
          type="font/woff2"
          crossOrigin=""
        />
      </head>
      <body>
        <Shell>{children}</Shell>
      </body>
    </html>
  );
}
