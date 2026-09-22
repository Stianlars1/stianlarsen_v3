import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { BlockRenderer } from '@/components/blocks/BlockRenderer'
import { SiteShell } from '@/components/site/SiteShell'
import { StructuredData } from '@/components/site/StructuredData'
import { getPublishedPages, getPublishedSiteData } from '@/lib/cms/data'
import { pagePath } from '@/lib/cms/links'
import { resolveMedia, resolveMediaSource } from '@/lib/cms/media'
import { pageTitle, SHARE_CARD_SIZE, shareCardPath, xHandle } from '@/lib/cms/seo'
import { absoluteURL } from '@/lib/site-url'

type PageProps = {
  params: Promise<{
    segments?: string[]
  }>
}

const resolveSlug = async (params: PageProps['params']) => {
  const { segments } = await params
  return segments?.filter(Boolean).join('/')
}

/* Every published page is rendered at build and served from the CDN, which is
   also what lets <Link> prefetch it whole. A page published later renders on
   its first visit and is kept from then on; publishing in /admin expires them
   all (cms/hooks/revalidate.ts). */
export async function generateStaticParams() {
  const pages = await getPublishedPages()

  return pages.map((page) => ({ segments: page.isHome ? [''] : [page.slug] }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const data = await getPublishedSiteData(await resolveSlug(params))

  if (!data) {
    return {
      robots: { follow: false, index: false },
      title: 'Page not found',
    }
  }

  const { page, settings } = data
  const title = pageTitle(page, settings)
  const description = page.meta?.description ?? undefined
  const canonical = absoluteURL(pagePath(page))
  const handle = xHandle(settings)

  /* An image chosen in the CMS wins; otherwise the page gets its generated
     share card (og/[slug]/route.tsx). */
  const image = resolveMedia(page.meta?.image)
  const images = image
    ? [
        {
          alt: image.alt,
          height: image.height ?? undefined,
          url: absoluteURL(resolveMediaSource(image)),
          width: image.width ?? undefined,
        },
      ]
    : [
        {
          alt: title,
          type: 'image/png',
          url: absoluteURL(shareCardPath(page, settings)),
          ...SHARE_CARD_SIZE,
        },
      ]

  return {
    alternates: { canonical },
    description,
    openGraph: {
      description,
      images,
      locale: 'en_US',
      siteName: settings.siteName,
      title,
      type: 'website',
      url: canonical,
    },
    robots: page.meta?.noIndex ? { follow: false, index: false } : undefined,
    title: { absolute: title },
    twitter: {
      card: 'summary_large_image',
      creator: handle,
      description,
      images,
      site: handle,
      title,
    },
  }
}

export default async function CMSPage({ params }: PageProps) {
  const data = await getPublishedSiteData(await resolveSlug(params))

  if (!data) {
    notFound()
  }

  return (
    <>
      <StructuredData page={data.page} settings={data.settings} />
      <SiteShell
        isHome={Boolean(data.page.isHome)}
        navigation={data.navigation}
        settings={data.settings}
      >
        <BlockRenderer blocks={data.page.layout} settings={data.settings} />
      </SiteShell>
    </>
  )
}
