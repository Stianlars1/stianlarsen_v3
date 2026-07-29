import { CMSLink } from '@/components/site/CMSLink'
import { resolveCMSLink } from '@/lib/cms/links'

import { Section } from './Section'
import type { BlockOf } from './types'

export function ProjectListBlock({ block }: { block: BlockOf<'projectList'> }) {
  return (
    <Section settings={block.settings}>
      <h2>{block.heading}</h2>
      <ul className="index-list">
        {block.items?.map((item) => {
          const link = resolveCMSLink(item.link)
          const content = (
            <>
              <span className="row-title">{item.title}</span>
              {item.type ? <span className="row-meta">{item.type}</span> : null}
              {item.summary ? <span className="row-description">{item.summary}</span> : null}
            </>
          )

          return (
            <li key={item.id ?? item.title}>
              {link ? (
                <CMSLink
                  className="index-row"
                  href={link.href}
                  newTab={link.newTab}
                  showExternalIndicator
                >
                  {content}
                </CMSLink>
              ) : (
                <div className="index-row">{content}</div>
              )}
            </li>
          )
        })}
      </ul>
    </Section>
  )
}
