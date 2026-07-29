import { CMSLink } from '@/components/site/CMSLink'

import { RichTextContent } from './RichTextContent'
import { Section } from './Section'
import type { BlockOf } from './types'

export function ResourcesBlock({ block }: { block: BlockOf<'resources'> }) {
  return (
    <Section settings={block.settings}>
      <h2>{block.heading}</h2>
      <RichTextContent data={block.introduction} />
      <ul className="resource-list">
        {block.items?.map((item, index) => (
          <li key={item.id ?? item.name}>
            <span aria-hidden="true" className="resource-mark">
              {String(index + 1).padStart(2, '0')}
            </span>
            <div className="resource-copy">
              <h3>{item.name}</h3>
              {item.description ? <p>{item.description}</p> : null}
              {item.links?.length ? (
                <div className="action-list">
                  {item.links.map((link) => (
                    <CMSLink
                      className="text-action"
                      href={link.url}
                      key={link.id ?? link.url}
                      newTab={Boolean(link.newTab)}
                      showExternalIndicator
                    >
                      {link.label}
                    </CMSLink>
                  ))}
                </div>
              ) : null}
            </div>
          </li>
        ))}
      </ul>
    </Section>
  )
}
