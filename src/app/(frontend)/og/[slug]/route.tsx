import { readFile } from 'node:fs/promises'
import { join } from 'node:path'

import { ImageResponse } from 'next/og'

import { getPublishedPages, getPublishedSiteData } from '@/lib/cms/data'
import { SHARE_CARD_SIZE, shareCardContent } from '@/lib/cms/seo'
import { siteURL } from '@/lib/site-url'

/* Share cards are prerendered next to the pages they belong to. The CMS reads
   behind them carry the cms tag, so a publish regenerates a card together with
   its page. */
export async function generateStaticParams() {
  const pages = await getPublishedPages()

  return pages.map((page) => ({ slug: page.slug }))
}

/* The site's own Geist, pinned to the two weights it uses (the renderer reads
   neither WOFF2 nor variable fonts). Literal paths, so the build traces them
   into the function that re-renders cards after a publish. */
const loadFonts = () =>
  Promise.all([
    readFile(join(process.cwd(), 'src/assets/fonts/geist-sans-400.ttf')),
    readFile(join(process.cwd(), 'src/assets/fonts/geist-sans-500.ttf')),
  ])

/* Fetched here rather than by the renderer, so a slow or failing Blob request
   costs the card its photo instead of failing the build. */
const loadPortrait = async (url: string | null) => {
  if (!url) {
    return null
  }

  try {
    const response = await fetch(url, { signal: AbortSignal.timeout(5000) })
    return response.ok ? await response.arrayBuffer() : null
  } catch {
    return null
  }
}

/* The site's tokens: one canvas, ink and muted text, one size throughout.
   Hierarchy comes from colour and weight, as on the pages themselves. */
const CANVAS = '#fcfcfc'
const INK = '#1c1c1c'
const MUTED = '#6b6b6b'
const EDGE = 'rgba(0, 0, 0, 0.1)'

export async function GET(_request: Request, { params }: RouteContext<'/og/[slug]'>) {
  const { slug } = await params
  const data = await getPublishedSiteData(slug)

  if (!data) {
    return new Response(null, { status: 404 })
  }

  const card = shareCardContent(data.page, data.settings)
  const [[regular, medium], portrait] = await Promise.all([
    loadFonts(),
    loadPortrait(card.portrait),
  ])

  return new ImageResponse(
    <div
      style={{
        background: CANVAS,
        color: INK,
        display: 'flex',
        flexDirection: 'column',
        fontFamily: 'Geist',
        fontSize: 40,
        height: '100%',
        justifyContent: 'space-between',
        lineHeight: 1.4,
        padding: '80px 96px',
        width: '100%',
      }}
    >
      <div style={{ alignItems: 'center', display: 'flex', gap: 32 }}>
        {portrait ? (
          <div
            style={{
              border: `2px solid ${EDGE}`,
              borderRadius: 9999,
              display: 'flex',
              overflow: 'hidden',
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element -- rendered to PNG, not the DOM */}
            <img
              alt=""
              height={112}
              // The renderer accepts raw image bytes; the DOM typings only know strings.
              src={portrait as unknown as string}
              style={{ objectFit: 'cover' }}
              width={112}
            />
          </div>
        ) : null}
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <span style={{ fontWeight: 500 }}>{card.name}</span>
          {card.role ? <span style={{ color: MUTED }}>{card.role}</span> : null}
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 40 }}>
        {/* Clamped so the longest heading and description the CMS allows still
            leave room for the identity row: one line of heading, then three of
            description, or four on the home page, which has no heading. */}
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {card.heading ? (
            <span style={{ display: 'block', fontWeight: 500, lineClamp: 1 }}>{card.heading}</span>
          ) : null}
          {card.description ? (
            <span style={{ color: MUTED, display: 'block', lineClamp: card.heading ? 3 : 4 }}>
              {card.description}
            </span>
          ) : null}
        </div>
        <span style={{ color: MUTED }}>{siteURL.hostname.replace(/^www\./, '')}</span>
      </div>
    </div>,
    {
      ...SHARE_CARD_SIZE,
      fonts: [
        { data: regular, name: 'Geist', style: 'normal', weight: 400 },
        { data: medium, name: 'Geist', style: 'normal', weight: 500 },
      ],
    },
  )
}
