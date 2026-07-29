import { CMSLink } from '@/components/site/CMSLink'
import { resolveCMSLink } from '@/lib/cms/links'

import { ProgressiveOpenSourceList } from './ProgressiveOpenSourceList'
import { RichTextContent } from './RichTextContent'
import { Section } from './Section'
import type { BlockOf } from './types'

export function OpenSourceProjectsBlock({ block }: { block: BlockOf<'openSourceProjects'> }) {
  const archiveLink = resolveCMSLink(block.archiveLink)
  const items = block.items ?? []

  return (
    <Section settings={block.settings}>
      <h2>{block.heading}</h2>
      <RichTextContent className="open-source-introduction" data={block.introduction} />
      <ProgressiveOpenSourceList
        initialVisible={block.initialVisible ?? 5}
        items={items}
        showAllLabel={block.showAllLabel ?? 'Show all packages'}
        showLessLabel={block.showLessLabel ?? 'Show fewer packages'}
      />
      {archiveLink ? (
        <CMSLink
          className="text-action open-source-archive-link"
          href={archiveLink.href}
          newTab={archiveLink.newTab}
          showExternalIndicator
        >
          {archiveLink.label}
        </CMSLink>
      ) : null}
    </Section>
  )
}
