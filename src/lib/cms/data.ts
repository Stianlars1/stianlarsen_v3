import config from '@payload-config'
import { unstable_cache } from 'next/cache'
import { getPayload } from 'payload'
import { cache } from 'react'

import { CMS_TAG } from '@/lib/cms/tags'
import type { Navigation as NavigationData, Page, SiteSetting } from '@/payload-types'

export type SiteData = {
  navigation: NavigationData
  page: Page
  settings: SiteSetting
}

/* Every read is cached until a publish expires CMS_TAG (cms/hooks/revalidate.ts),
   so the database is only touched at build time and when content changes.

   The data cache outlives deployments, so the deployment id is part of every
   key: a new build never serves data shaped by the previous one — after a
   Payload upgrade, say, when stored URLs or fields change. */
const deployment = process.env.VERCEL_DEPLOYMENT_ID ?? 'local'
const cacheOptions = { tags: [CMS_TAG] }

/* Every published page, noIndex ones included: they are still prerendered, and
   the sitemap filters them out itself. */
export const getPublishedPages = unstable_cache(
  async () => {
    const payload = await getPayload({ config })

    const pages = await payload.find({
      collection: 'pages',
      depth: 0,
      draft: false,
      pagination: false,
      select: {
        isHome: true,
        meta: { noIndex: true },
        slug: true,
        updatedAt: true,
      },
      where: { _status: { equals: 'published' } },
    })

    return pages.docs
  },
  ['published-pages', deployment],
  cacheOptions,
)

const getPage = unstable_cache(
  async (slug: string | null): Promise<Page | null> => {
    const payload = await getPayload({ config })

    const pages = await payload.find({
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
    })

    return pages.docs[0] ?? null
  },
  ['page', deployment],
  cacheOptions,
)

const getSiteSettings = unstable_cache(
  async () => {
    const payload = await getPayload({ config })
    return payload.findGlobal({ slug: 'site-settings', depth: 2 })
  },
  ['site-settings', deployment],
  cacheOptions,
)

const getNavigation = unstable_cache(
  async () => {
    const payload = await getPayload({ config })
    return payload.findGlobal({ slug: 'navigation', depth: 2 })
  },
  ['navigation', deployment],
  cacheOptions,
)

/* React's cache on top dedupes the metadata and page renders of one request,
   which would otherwise race each other to fill an empty data cache. */
export const getPublishedSiteData = cache(async (slug?: string): Promise<SiteData | null> => {
  const [page, settings, navigation] = await Promise.all([
    getPage(slug || null),
    getSiteSettings(),
    getNavigation(),
  ])

  if (!page) {
    return null
  }

  return {
    navigation,
    page,
    settings,
  }
})

export const getCatalog = cache(
  unstable_cache(
    async () => {
      const payload = await getPayload({ config })
      const options = {
        overrideAccess: false,
        depth: 1,
        draft: false,
        pagination: false,
        where: { _status: { equals: 'published' } },
        sort: ['position', 'id'],
      }
      const [projects, resources] = await Promise.all([
        payload.find({ ...options, collection: 'projects' }),
        payload.find({
          ...options,
          collection: 'resources',
          populate: { projects: { slug: true } },
        }),
      ])
      return { projects: projects.docs, resources: resources.docs }
    },
    ['catalog', deployment],
    cacheOptions,
  ),
)
