import type { Metadata, Viewport } from 'next';
import { Geist, JetBrains_Mono } from 'next/font/google';

import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { profile } from '@/data/profile';

import './globals.css';

const sans = Geist({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-geist',
});

const mono = JetBrains_Mono({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-jetbrains',
});

const siteUrl = 'https://ibnukasyful.dev'; // TODO: ganti ke domain final

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${profile.name} · ${profile.title}`,
    template: `%s · ${profile.name}`,
  },
  description: profile.headline,
  authors: [{ name: profile.name, url: siteUrl }],
  openGraph: {
    type: 'website',
    url: siteUrl,
    siteName: profile.name,
    title: `${profile.name} · ${profile.title}`,
    description: profile.headline,
  },
  twitter: {
    card: 'summary_large_image',
    title: `${profile.name} · ${profile.title}`,
    description: profile.headline,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#fbfbf9' },
    { media: '(prefers-color-scheme: dark)', color: '#0c0d0f' },
  ],
};

// Menerapkan tema tersimpan sebelum paint agar tidak ada flash.
// try/catch wajib: localStorage bisa melempar di private window.
const themeScript = `
(function(){try{var t=localStorage.getItem('theme');if(t==='dark'||t==='light'){document.documentElement.setAttribute('data-theme',t)}}catch(e){}})();
`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <style>{`:root{--font-sans-stack:var(--font-geist),ui-sans-serif,system-ui,-apple-system,"Segoe UI",sans-serif;--font-mono-stack:var(--font-jetbrains),ui-monospace,"SFMono-Regular",Menlo,monospace}`}</style>
      </head>
      <body className={`${sans.variable} ${mono.variable}`}>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-surface focus:px-3 focus:py-2 focus:t-mono"
        >
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
