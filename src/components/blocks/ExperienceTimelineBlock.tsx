import { CMSLink } from '@/components/site/CMSLink'
import { resolveCMSLink } from '@/lib/cms/links'

import { RichTextContent } from './RichTextContent'
import { Section } from './Section'
import type { BlockOf } from './types'

export function ExperienceTimelineBlock({ block }: { block: BlockOf<'experienceTimeline'> }) {
  return (
    <Section settings={block.settings}>
      <h2>{block.heading}</h2>
      <ol className="timeline-list">
        {block.items?.map((item) => {
          const link = resolveCMSLink(item.companyLink)

          return (
            <li
              className={`experience-card ${item.period ? '' : 'without-period'}`}
              key={item.id ?? `${item.role}-${item.company}`}
            >
              {item.period ? <p className="experience-period">{item.period}</p> : null}
              <div className="experience-copy">
                <h3>{item.role}</h3>
                {link ? (
                  <CMSLink
                    className="experience-company"
                    href={link.href}
                    newTab={link.newTab}
                    showExternalIndicator
                  >
                    {item.company}
                  </CMSLink>
                ) : (
                  <p className="experience-company">{item.company}</p>
                )}
                <RichTextContent data={item.summary} />
              </div>
            </li>
          )
        })}
      </ol>
    </Section>
  )
}
