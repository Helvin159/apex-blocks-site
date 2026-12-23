import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import '@fontsource-variable/inter/index.css';
import '@fontsource/barlow-condensed/latin-700-italic.css';
import '@fontsource/barlow-condensed/latin-800-italic.css';
import './globals.css';
import { Footer, Header } from '@/components/Chrome';
import { site } from '@/lib/site';

const description =
  'An endless block puzzle with a night-race look. Fit the blocks, clear lines and chain combos to take Pole. Free for iPhone.';

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: 'Apex Blocks: endless block puzzle', template: '%s | Apex Blocks' },
  description,
  openGraph: {
    title: 'Apex Blocks',
    description,
    siteName: site.name,
    type: 'website',
    images: [{ url: '/og.png', width: 1200, height: 630 }],
  },
  twitter: { card: 'summary_large_image' },
  ...(site.appStoreId ? { itunes: { appId: site.appStoreId } } : {}),
};

export const viewport: Viewport = { themeColor: '#0A0C10', colorScheme: 'dark' };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
