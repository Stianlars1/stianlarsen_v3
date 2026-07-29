import { CMSLink } from '@/components/site/CMSLink'
import { resolveCMSLink } from '@/lib/cms/links'

import { RichTextContent } from './RichTextContent'
import { Section } from './Section'
import type { BlockOf } from './types'

export function ExperienceTimelineBlock({
  block,
}: {
  block: BlockOf<'experienceTimeline'>
}) {
  return (
    <Section settings={block.settings}>
      <h2>{block.heading}</h2>
      <ol className="timeline-list">
        {block.items?.map((item) => {
          const link = resolveCMSLink(item.companyLink)

          return (
            <li key={item.id ?? `${item.role}-${item.company}`}>
              <div className="timeline-heading">
                <h3>
                  {item.role} <span aria-hidden="true">-</span> {item.company}
                </h3>
                {item.period ? <p className="row-meta">{item.period}</p> : null}
              </div>
              <RichTextContent data={item.summary} />
              {link ? (
                <CMSLink className="text-action" href={link.href} newTab={link.newTab}>
                  {link.label}
                </CMSLink>
              ) : null}
            </li>
          )
        })}
      </ol>
    </Section>
  )
}

