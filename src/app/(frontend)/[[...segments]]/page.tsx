import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { BlockRenderer } from '@/components/blocks/BlockRenderer'
import { SiteShell } from '@/components/site/SiteShell'
import { StructuredData } from '@/components/site/StructuredData'
import { getPublishedPages, getPublishedSiteData } from '@/lib/cms/data'
import { resolveMedia, resolveMediaSource } from '@/lib/cms/media'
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
  const image = resolveMedia(page.meta?.image)
  const title = page.meta?.title || page.title
  const description = page.meta?.description ?? undefined
  const canonical = absoluteURL(page.isHome ? '/' : `/${page.slug}`)
  const images = image?.url
    ? [{ alt: image.alt, url: absoluteURL(resolveMediaSource(image)) }]
    : undefined

  return {
    alternates: { canonical },
    description,
    openGraph: {
      description,
      images,
      locale: 'en',
      siteName: settings.siteName,
      title,
      type: 'website',
      url: canonical,
    },
    robots: page.meta?.noIndex ? { follow: false, index: false } : undefined,
    title,
    twitter: {
      card: images ? 'summary_large_image' : 'summary',
      description,
      images,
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
