import { pagePath } from '@/lib/cms/links'
import { resolveMedia, resolveMediaSource } from '@/lib/cms/media'
import { absoluteURL, siteURL } from '@/lib/site-url'
import type { Page, SiteSetting } from '@/payload-types'

/* JSON-LD has to reach the browser as raw JSON, and React escapes text children
   of a script element. Escaping "<" instead means the payload can never close
   the script tag early, which is the only injection route that matters here. */
const serialise = (data: unknown) => JSON.stringify(data).replace(/</g, '\\u003c')

const PERSON_ID = `${siteURL.origin}/#person`
const SITE_ID = `${siteURL.origin}/#website`

/* The page about the person is a ProfilePage with the Person as its main
   entity: the markup Google uses for profile results. */
const PROFILE_SLUG = 'about'

export function StructuredData({ page, settings }: { page: Page; settings: SiteSetting }) {
  const identity = settings.identity
  const portrait = resolveMedia(identity?.portrait)

  /* Only real profile URLs belong in sameAs — a mailto: link or the local CV
     file is not another profile of the same person. */
  const sameAs = (identity?.links ?? [])
    .map((link) => link.url)
    .filter((url): url is string => Boolean(url?.startsWith('http')))

  const pageURL = absoluteURL(pagePath(page))
  const description = page.meta?.description ?? undefined
  const isProfile = page.slug === PROFILE_SLUG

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
      '@id': `${pageURL}#webpage`,
      '@type': isProfile ? 'ProfilePage' : 'WebPage',
      ...(isProfile
        ? { dateCreated: page.createdAt, mainEntity: { '@id': PERSON_ID } }
        : { about: { '@id': PERSON_ID } }),
      ...(page.isHome ? {} : { breadcrumb: { '@id': `${pageURL}#breadcrumb` } }),
      dateModified: page.updatedAt,
      description,
      inLanguage: 'en',
      isPartOf: { '@id': SITE_ID },
      name: page.meta?.title || page.title,
      url: pageURL,
    },
    /* Home › Page. Search results show this trail in place of the bare URL. */
    ...(page.isHome
      ? []
      : [
          {
            '@id': `${pageURL}#breadcrumb`,
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', item: absoluteURL('/'), name: settings.siteName, position: 1 },
              { '@type': 'ListItem', item: pageURL, name: page.title, position: 2 },
            ],
          },
        ]),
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
