import config from '@payload-config'
import { getPayload } from 'payload'
import { cache } from 'react'

import type { Navigation as NavigationData, Page, SiteSetting } from '@/payload-types'

export type SiteData = {
  navigation: NavigationData
  page: Page
  settings: SiteSetting
}

/* Every published page, for the sitemap. Pages marked "no index" are excluded
   so the sitemap never advertises something the page itself asks to hide. */
export const getPublishedPages = cache(async (): Promise<Page[]> => {
  const payload = await getPayload({ config })

  const pages = await payload.find({
    collection: 'pages',
    depth: 0,
    draft: false,
    pagination: false,
    where: { _status: { equals: 'published' } },
  })

  return pages.docs.filter((page) => !page.meta?.noIndex)
})

export const getPublishedSiteData = cache(async (slug?: string): Promise<SiteData | null> => {
  const payload = await getPayload({ config })

  const [pages, settings, navigation] = await Promise.all([
    payload.find({
      collection: 'pages',
      depth: 2,
      draft: false,
      limit: 1,
      pagination: false,
      where: slug
        ? {
            and: [{ slug: { equals: slug } }, { _status: { equals: 'published' } }],
          }
        : {
            and: [{ isHome: { equals: true } }, { _status: { equals: 'published' } }],
          },
    }),
    payload.findGlobal({
      slug: 'site-settings',
      depth: 2,
    }),
    payload.findGlobal({
      slug: 'navigation',
      depth: 2,
    }),
  ])

  const page = pages.docs[0]

  if (!page) {
    return null
  }

  return {
    navigation,
    page,
    settings,
  }
})
