import { notFound } from 'next/navigation'

import { BlockRenderer } from '@/components/blocks/BlockRenderer'
import { SiteFrame } from '@/components/site/SiteFrame'
import {
  previewFooter,
  previewNavigation,
  previewPage,
  previewSettings,
} from '@/content/editorial-preview'

export const metadata = {
  robots: {
    follow: false,
    index: false,
  },
  title: 'Design preview',
}

export default function DesignPreviewPage() {
  if (process.env.NODE_ENV === 'production') {
    notFound()
  }

  return (
    <SiteFrame
      footer={previewFooter}
      navigation={previewNavigation}
      settings={previewSettings}
      showIdentity
    >
      <BlockRenderer blocks={previewPage.layout} />
    </SiteFrame>
  )
}
