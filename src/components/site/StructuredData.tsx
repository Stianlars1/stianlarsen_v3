import { resolveMedia, resolveMediaSource } from '@/lib/cms/media'
import { absoluteURL, siteURL } from '@/lib/site-url'
import type { Page, SiteSetting } from '@/payload-types'

/* JSON-LD has to reach the browser as raw JSON, and React escapes text children
   of a script element. Escaping "<" instead means the payload can never close
   the script tag early, which is the only injection route that matters here. */
const serialise = (data: unknown) => JSON.stringify(data).replace(/</g, '\\u003c')

const PERSON_ID = `${siteURL.origin}/#person`
const SITE_ID = `${siteURL.origin}/#website`

export function StructuredData({ page, settings }: { page: Page; settings: SiteSetting }) {
  const identity = settings.identity
  const portrait = resolveMedia(identity?.portrait)

  /* Only real profile URLs belong in sameAs — a mailto: link or the local CV
     file is not another profile of the same person. */
  const sameAs = (identity?.links ?? [])
    .map((link) => link.url)
    .filter((url): url is string => Boolean(url?.startsWith('http')))

  const pageURL = absoluteURL(page.isHome ? '/' : `/${page.slug}`)
  const description = page.meta?.description ?? undefined

  const graph = [
    {
      '@id': PERSON_ID,
      '@type': 'Person',
      image: portrait ? absoluteURL(resolveMediaSource(portrait)) : undefined,
      jobTitle: identity?.workingTitle ?? undefined,
      name: identity?.name ?? settings.siteName,
      ...(identity?.location
        ? { address: { '@type': 'PostalAddress', addressCountry: identity.location } }
        : {}),
      ...(sameAs.length > 0 ? { sameAs } : {}),
      url: siteURL.origin,
    },
    {
      '@id': SITE_ID,
      '@type': 'WebSite',
      inLanguage: 'en',
      name: settings.siteName,
      publisher: { '@id': PERSON_ID },
      url: siteURL.origin,
    },
    {
      '@type': 'WebPage',
      about: { '@id': PERSON_ID },
      dateModified: page.updatedAt,
      description,
      isPartOf: { '@id': SITE_ID },
      name: page.meta?.title || page.title,
      url: pageURL,
    },
  ]

  return (
    <script
      dangerouslySetInnerHTML={{
        __html: serialise({ '@context': 'https://schema.org', '@graph': graph }),
      }}
      type="application/ld+json"
    />
  )
}
