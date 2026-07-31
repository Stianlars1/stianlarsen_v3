import type { MetadataRoute } from 'next'

import { getPublishedPages } from '@/lib/cms/data'
import { absoluteURL } from '@/lib/site-url'

/* Built from the CMS rather than a hardcoded list, so a page added in /admin
   appears here without a deploy. */
export const dynamic = 'force-dynamic'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages = await getPublishedPages()

  return pages.map((page) => ({
    changeFrequency: page.isHome ? 'weekly' : 'monthly',
    lastModified: page.updatedAt,
    priority: page.isHome ? 1 : 0.8,
    url: absoluteURL(page.isHome ? '/' : `/${page.slug}`),
  }))
}
