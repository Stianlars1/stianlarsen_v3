import { withPayload } from '@payloadcms/next/withPayload'

/* Media is served straight from the Vercel Blob CDN (see payload.config.ts), so
   the image optimizer only needs this project's own store. The store id is the
   public part of the token — it appears in every file URL — so deriving it here
   keeps one source of truth without exposing the secret. A wildcard host would
   let any Blob store's files through the optimizer. */
const blobStoreId = process.env.BLOB_READ_WRITE_TOKEN?.match(
  /^vercel_blob_rw_([a-z\d]+)_[a-z\d]+$/i,
)?.[1]?.toLowerCase()
const blobHostname = blobStoreId ? `${blobStoreId}.public.blob.vercel-storage.com` : undefined

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: blobHostname
      ? [{ hostname: blobHostname, pathname: '/**', protocol: 'https' }]
      : [],
  },
  poweredByHeader: false,
  reactStrictMode: true,
  async redirects() {
    /* Files used to be proxied through Payload at /api/media/file/<name>.
       Crawlers and shared links still hold those URLs, so send them to the
       same file on the CDN. */
    const mediaRedirects = blobHostname
      ? [
          {
            destination: `https://${blobHostname}/:file`,
            permanent: true,
            source: '/api/media/file/:file',
          },
        ]
      : []
    return [
      { source: '/work', destination: '/products', permanent: true },
      { source: '/og/work', destination: '/og/products', permanent: true },
      { source: '/products/taskbuddy', destination: '/products/blumo', permanent: true },
      ...mediaRedirects,
    ]
  },
}

const payloadConfig = withPayload(nextConfig)

/* withPayload sends Accept-CH and Critical-CH (Sec-CH-Prefers-Color-Scheme) on
   every route so the admin can pick its theme on the server. On the public site
   Critical-CH makes Chromium discard the first response and retry it with the
   hint — a whole extra round trip on every first visit — so keep it on the admin.
   https://github.com/payloadcms/payload/issues/17906 */
const config = {
  ...payloadConfig,
  async headers() {
    const rules = await payloadConfig.headers()

    return rules.map((rule) =>
      rule.source === '/:path*' ? { ...rule, source: '/admin/:path*' } : rule,
    )
  },
}

export default config
