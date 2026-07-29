import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { BlockRenderer } from '@/components/blocks/BlockRenderer'
import { SiteFrame } from '@/components/site/SiteFrame'
import { getPublishedSiteData } from '@/lib/cms/data'
import { resolveMedia } from '@/lib/cms/media'

export const dynamic = 'force-dynamic'

type PageProps = {
  params: Promise<{
    segments?: string[]
  }>
}

const resolveSlug = async (params: PageProps['params']) => {
  const { segments } = await params
  return segments?.filter(Boolean).join('/')
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const data = await getPublishedSiteData(await resolveSlug(params))

  if (!data) {
    return {
      title: 'Page not found',
    }
  }

  const image = resolveMedia(data.page.meta?.image)

  return {
    description: data.page.meta?.description,
    openGraph: image?.url
      ? {
          images: [{ alt: image.alt, url: image.url }],
        }
      : undefined,
    robots: data.page.meta?.noIndex ? { index: false, follow: false } : undefined,
    title: data.page.meta?.title || data.page.title,
  }
}

export default async function CMSPage({ params }: PageProps) {
  const data = await getPublishedSiteData(await resolveSlug(params))

  if (!data) {
    notFound()
  }

  const hero = data.page.layout.find((block) => block.blockType === 'hero')
  const showIdentity = hero?.blockType === 'hero' && hero.showIdentity !== false

  return (
    <SiteFrame
      footer={data.footer}
      navigation={data.navigation}
      settings={data.settings}
      showIdentity={showIdentity}
    >
      <BlockRenderer blocks={data.page.layout} />
    </SiteFrame>
  )
}
