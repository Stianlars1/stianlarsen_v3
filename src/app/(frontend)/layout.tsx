import type { Metadata, Viewport } from 'next'
import localFont from 'next/font/local'
import type { ReactNode } from 'react'

import './styles.css'
import './resources.css'

const geistSans = localFont({
  display: 'swap',
  src: '../../../public/fonts/geist-sans.woff2',
  variable: '--font-sans',
  weight: '100 900',
})

const geistMono = localFont({
  display: 'swap',
  src: '../../../public/fonts/geist-mono.woff2',
  variable: '--font-mono',
  weight: '100 900',
})

const publicURL =
  process.env.NEXT_PUBLIC_SERVER_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : 'http://localhost:3000')

export const metadata: Metadata = {
  metadataBase: new URL(publicURL),
  description: 'The portfolio of Stian Larsen, a full stack developer and product maker in Norway.',
  title: {
    default: 'Stian Larsen',
    template: '%s - Stian Larsen',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light dark',
  themeColor: [
    { color: '#ffffff', media: '(prefers-color-scheme: light)' },
    { color: '#000000', media: '(prefers-color-scheme: dark)' },
  ],
}

export default function FrontendLayout({ children }: { children: ReactNode }) {
  return (
    <html
      className={`${geistSans.variable} ${geistMono.variable}`}
      lang="en"
      suppressHydrationWarning
    >
      <body>{children}</body>
    </html>
  )
}
