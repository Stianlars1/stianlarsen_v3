import { CMSLink } from '@/components/site/CMSLink'
import { resolveCMSLink } from '@/lib/cms/links'

import { RichTextContent } from './RichTextContent'
import { Section } from './Section'
import type { BlockOf } from './types'

export function LinkListBlock({ block }: { block: BlockOf<'linkList'> }) {
  return (
    <Section settings={block.settings}>
      <h2>{block.heading}</h2>
      <RichTextContent data={block.introduction} />
      <ul className={`index-list columns-${block.columns ?? 'one'}`}>
        {block.items?.map((item) => {
          const link = resolveCMSLink(item.link)

          return link ? (
            <li key={item.id ?? link.href}>
              <CMSLink
                className="index-row"
                href={link.href}
                newTab={link.newTab}
                showExternalIndicator
              >
                <span>{link.label}</span>
                {item.description ? (
                  <span className="row-description">{item.description}</span>
                ) : null}
              </CMSLink>
            </li>
          ) : null
        })}
      </ul>
    </Section>
  )
}
