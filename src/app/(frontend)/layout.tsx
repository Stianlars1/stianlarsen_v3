import { SpeedInsights } from '@vercel/speed-insights/next'
import type { Metadata, Viewport } from 'next'
import localFont from 'next/font/local'
import type { ReactNode } from 'react'

import { siteURL } from '@/lib/site-url'

import './styles.css'

const geistSans = localFont({
  display: 'swap',
  src: '../../../public/fonts/geist-sans.woff2',
  variable: '--font-sans',
  weight: '100 900',
})

/* Mono is only used for code and command chips, which most pages never show
   above the fold. Preloading it on every page competed with the first requests;
   where a chip does appear early, `swap` shows the fallback until it lands. */
const geistMono = localFont({
  display: 'swap',
  preload: false,
  src: '../../../public/fonts/geist-mono.woff2',
  variable: '--font-mono',
  weight: '100 900',
})

export const metadata: Metadata = {
  metadataBase: siteURL,
  title: {
    default: 'Stian Larsen',
    template: '%s - Stian Larsen',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light dark',
  themeColor: [
    { color: '#fcfcfc', media: '(prefers-color-scheme: light)' },
    { color: '#0f0f0f', media: '(prefers-color-scheme: dark)' },
  ],
}

export default function FrontendLayout({ children }: { children: ReactNode }) {
  return (
    <html
      className={`${geistSans.variable} ${geistMono.variable}`}
      lang="en"
      suppressHydrationWarning
    >
      <body>
        {children}
        {/* Real-visitor Core Web Vitals, reported to the Vercel dashboard. */}
        <SpeedInsights />
      </body>
    </html>
  )
}
