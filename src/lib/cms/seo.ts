import { createHash } from 'node:crypto'

import { resolveMedia } from '@/lib/cms/media'
import type { Page, SiteSetting } from '@/payload-types'

/* Generated share cards are 1200×630: the size X, LinkedIn, Slack and iMessage
   all show without cropping or letterboxing. */
export const SHARE_CARD_SIZE = { height: 630, width: 1200 } as const

/* One title for <title>, og:title and twitter:title, so a shared link reads the
   same as the browser tab. Subpages carry the site name. The home page leads
   with the person rather than "Home", unless an editor gave it a meta title of
   its own. */
export const pageTitle = (page: Page, settings: SiteSetting) => {
  if (!page.isHome) {
    return `${page.meta?.title || page.title} - ${settings.siteName}`
  }

  if (page.meta?.title && page.meta.title !== page.title) {
    return page.meta.title
  }

  const { identity } = settings

  return [identity?.name || settings.siteName, identity?.workingTitle].filter(Boolean).join(' - ')
}

/* "@handle" for twitter:creator, taken from the X profile among the identity
   links so it follows the CMS rather than a constant. */
export const xHandle = (settings: SiteSetting) => {
  for (const link of settings.identity?.links ?? []) {
    let url: URL

    try {
      url = new URL(link.url)
    } catch {
      continue
    }

    const handle = url.pathname.split('/').find(Boolean)

    if (/^(www\.)?(x|twitter)\.com$/.test(url.hostname) && handle) {
      return `@${handle}`
    }
  }

  return undefined
}

export type ShareCardContent = {
  description: string | null
  /* The page title. Null on the home page, where the identity is the headline. */
  heading: string | null
  name: string
  /* Absolute URL of the portrait, when it is a format the card renderer reads. */
  portrait: string | null
  role: string | null
}

/* Everything a card shows, in one place: the route renders it and the metadata
   fingerprints it, so the two can never disagree about what changed. */
export const shareCardContent = (page: Page, settings: SiteSetting): ShareCardContent => {
  const { identity } = settings
  const portrait = resolveMedia(identity?.portrait)

  return {
    description: page.meta?.description || null,
    heading: page.isHome ? null : page.title,
    name: identity?.name || settings.siteName,
    portrait:
      portrait?.url && /^image\/(jpeg|png)$/.test(portrait.mimeType ?? '') ? portrait.url : null,
    role: [identity?.workingTitle, identity?.location].filter(Boolean).join(' · ') || null,
  }
}

/* Platforms cache a preview image by URL for days, so the card URL carries a
   fingerprint of its content: an edit yields a new URL and a fresh preview. The
   route ignores the query, and the CDN serves every fingerprint from the one
   prerendered card. */
export const shareCardPath = (page: Page, settings: SiteSetting) => {
  const fingerprint = createHash('sha1')
    .update(JSON.stringify(shareCardContent(page, settings)))
    .digest('hex')
    .slice(0, 8)

  return `/og/${page.slug}?v=${fingerprint}`
}
