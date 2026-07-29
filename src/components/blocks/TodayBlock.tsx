import { CMSLink } from '@/components/site/CMSLink'
import { resolveCMSLink } from '@/lib/cms/links'

import { RichTextContent } from './RichTextContent'
import { Section } from './Section'
import type { BlockOf } from './types'

export function TodayBlock({ block }: { block: BlockOf<'today'> }) {
  const moreLink = resolveCMSLink(block.moreLink)

  return (
    <Section settings={block.settings}>
      <h2>{block.heading}</h2>
      <RichTextContent data={block.content} />
      {moreLink ? (
        <CMSLink className="text-action" href={moreLink.href} newTab={moreLink.newTab}>
          {moreLink.label}
        </CMSLink>
      ) : null}
    </Section>
  )
}

