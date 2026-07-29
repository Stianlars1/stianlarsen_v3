import config from '@payload-config'
import { getPayload } from 'payload'
import { cache } from 'react'

import type {
  Footer as FooterData,
  Navigation as NavigationData,
  Page,
  SiteSetting,
} from '@/payload-types'

export type SiteData = {
  footer: FooterData
  navigation: NavigationData
  page: Page
  settings: SiteSetting
}

export const getPublishedSiteData = cache(async (slug?: string): Promise<SiteData | null> => {
  const payload = await getPayload({ config })

  const [pages, settings, navigation, footer] = await Promise.all([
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
    payload.findGlobal({
      slug: 'footer',
      depth: 2,
    }),
  ])

  const page = pages.docs[0]

  if (!page) {
    return null
  }

  return {
    footer,
    navigation,
    page,
    settings,
  }
})
