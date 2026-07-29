import { CMSLink } from '@/components/site/CMSLink'
import { resolveCMSLink } from '@/lib/cms/links'

import { RichTextContent } from './RichTextContent'
import { Section } from './Section'
import type { BlockOf } from './types'

export function SelectedWorkBlock({ block }: { block: BlockOf<'selectedWork'> }) {
  return (
    <Section settings={block.settings}>
      <h2>{block.heading}</h2>
      <RichTextContent data={block.introduction} />
      <ol className="work-index">
        {block.items?.map((item, index) => {
          const link = resolveCMSLink(item.link)
          const content = (
            <>
              <span className="row-number">{String(index + 1).padStart(2, '0')}</span>
              <span className="row-title">{item.title}</span>
              {item.meta ? <span className="row-meta">{item.meta}</span> : null}
              {item.summary ? <span className="row-description">{item.summary}</span> : null}
            </>
          )

          return (
            <li key={item.id ?? item.title}>
              {link ? (
                <CMSLink
                  className="work-row"
                  href={link.href}
                  newTab={link.newTab}
                  showExternalIndicator
                >
                  {content}
                </CMSLink>
              ) : (
                <div className="work-row">{content}</div>
              )}
            </li>
          )
        })}
      </ol>
    </Section>
  )
}
