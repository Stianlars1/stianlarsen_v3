import { products, productPath } from '@/lib/products'
import type { MetadataRoute } from 'next'

import { getPublishedPages } from '@/lib/cms/data'
import { absoluteURL } from '@/lib/site-url'

/* Built from the CMS rather than a hardcoded list, so a page added in /admin
   appears here without a deploy — the read is cached and expires with every
   publish. Pages marked "no index" are left out so the sitemap never advertises
   something the page itself asks to hide. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages = await getPublishedPages()

  const cms: MetadataRoute.Sitemap = pages
    .filter((page) => !page.meta?.noIndex)
    .map((page) => ({
      changeFrequency: page.isHome ? 'weekly' : 'monthly',
      lastModified: page.updatedAt,
      priority: page.isHome ? 1 : 0.8,
      url: absoluteURL(page.isHome ? '/' : `/${page.slug}`),
    }))
  return [
    ...cms,
    { url: absoluteURL('/products') },
    ...products.map(({ slug }) => ({ url: absoluteURL(productPath(slug)) })),
  ]
}
