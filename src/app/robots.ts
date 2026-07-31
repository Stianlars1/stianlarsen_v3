import type { MetadataRoute } from 'next'

import { absoluteURL, siteURL } from '@/lib/site-url'

export default function robots(): MetadataRoute.Robots {
  return {
    host: siteURL.origin,
    rules: [
      {
        allow: '/',
        disallow: ['/admin/', '/api/', '/design-preview'],
        userAgent: '*',
      },
    ],
    sitemap: absoluteURL('/sitemap.xml'),
  }
}
