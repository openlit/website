import 'css/tailwind.css'

import localFont from 'next/font/local'
import siteMetadata from 'data/siteMetadata'
import { Metadata, Viewport } from 'next'
import Script from 'next/script'
import { siteGraphIn, softwareApplicationJsonLdIn } from '@/components/structuredData'
import JsonLd from '@/components/json-ld'
import { AgentBridge } from '@/components/ui/agent-bridge'
import { RevealOnScroll } from '@/components/ui/reveal-on-scroll'
import { PauseOffscreen } from '@/components/ui/pause-offscreen'
import { shareImages } from 'app/seo'
import { dirOf, LANG_TAG, type Locale } from 'lib/i18n/config'

// Inter (latin, variable 400-700) is bundled so the build never fetches from Google Fonts.
const inter = localFont({
  src: './fonts/inter-latin-var.woff2',
  display: 'swap',
  variable: '--font-inter',
  weight: '400 700',
})

// Geist (latin, variable), as in the OpenLIT app: bundled, no font request at build.
const geist = localFont({
  src: './fonts/geist-latin-var.woff2',
  display: 'swap',
  variable: '--font-geist',
  weight: '100 900',
})

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  // Paint under the notch; fixed bars pad themselves with env(safe-area-inset-*).
  viewportFit: 'cover',
  // Dark by default; components/theme-toggle.tsx updates it when someone switches.
  themeColor: '#0a0a0a',
}

export const metadata: Metadata = {
  metadataBase: new URL(siteMetadata.siteUrl),
  title: {
    default: siteMetadata.title,
    template: `%s | ${siteMetadata.title}`,
  },
  description: siteMetadata.description,
  authors: [{ name: 'OpenLIT', url: `${siteMetadata.siteUrl}/about-us` }],
  openGraph: {
    title: siteMetadata.title,
    description: siteMetadata.description,
    url: siteMetadata.siteUrl,
    siteName: siteMetadata.title,
    images: shareImages(siteMetadata.title),
    locale: 'en_US',
    type: 'website',
  },
  alternates: {
    canonical: siteMetadata.siteUrl,
    types: {
      'application/rss+xml': `${siteMetadata.siteUrl}/feed.xml`,
    },
  },
  robots: {
    index: true,
    follow: true,
    'max-image-preview': 'large',
    'max-snippet': -1,
    'max-video-preview': -1,
  },
  twitter: {
    title: siteMetadata.title,
    description: siteMetadata.description,
    card: 'summary_large_image',
    images: shareImages(siteMetadata.title),
  },
}

/**
 * The <html> both root layouts share: app/(en)/layout.tsx (English, bare
 * paths) and app/(intl)/[locale]/layout.tsx (every other language). Two root layouts
 * keep every page static with the right <html lang>.
 */
export function RootHtml({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  return (
    <html
      lang={LANG_TAG[locale]}
      dir={dirOf(locale)}
      className={`${inter.variable} ${geist.variable} dark scroll-smooth`}
      suppressHydrationWarning
    >
      <head>
        {/* Inline theme detection to prevent FOUC: dark unless the visitor picked light */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=document.cookie.match(/theme=([^;]+)/);if(t&&t[1]==='light'){document.documentElement.classList.remove('dark')}else{document.documentElement.classList.add('dark')}}catch(e){}})()`,
          }}
        />
        <link rel="apple-touch-icon" sizes="76x76" href="/static/favicons/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/static/favicons/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/static/favicons/favicon-16x16.png" />
        <link rel="manifest" href="/static/favicons/site.webmanifest" />
        <link rel="mask-icon" href="/static/favicons/safari-pinned-tab.svg" color="#FA7904" />
        <meta name="msapplication-TileColor" content="#F9F9F9" />
        <link rel="alternate" type="application/rss+xml" href="/feed.xml" />
        <link rel="alternate" type="text/plain" href="/llms.txt" title="llms.txt" />
        <link rel="alternate" type="text/plain" href="/llms-full.txt" title="llms-full.txt" />
        {/* Each page names its own Markdown copy (genPageMetadata markdownUrl). */}
        <JsonLd data={softwareApplicationJsonLdIn(locale)} />
        <JsonLd data={siteGraphIn(locale)} />
      </head>
      <body
        className={`${inter.className} bg-stone-50 text-black antialiased dark:bg-stone-950 dark:text-white`}
      >
        {children}
        {/* Lets AI agents read and use the page's components (UI SDK). */}
        <AgentBridge />
        <RevealOnScroll />
        {/* Looping motion ([data-loop]) holds still off screen. */}
        <PauseOffscreen />
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-5KRK16SZ87"
          // Analytics loads once the page has finished loading and the browser is
          // idle, so it never competes with the page for the network or main thread.
          strategy="lazyOnload"
          fetchPriority="low"
        />
        <Script id="gtag-init" strategy="lazyOnload">
          {`window.dataLayer = window.dataLayer || [];
          function gtag(){window.dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-5KRK16SZ87');`}
        </Script>
      </body>
    </html>
  )
}
