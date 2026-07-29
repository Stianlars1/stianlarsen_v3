import { CMSLink } from '@/components/site/CMSLink'
import { resolveCMSLink } from '@/lib/cms/links'

import { RichTextContent } from './RichTextContent'
import { Section } from './Section'
import type { BlockOf } from './types'

export function HeroBlock({ block }: { block: BlockOf<'hero'> }) {
  return (
    <Section className="hero-block" settings={block.settings}>
      <h1>{block.headline}</h1>
      <RichTextContent className="hero-body" data={block.body} />
      {block.actions?.length ? (
        <div className="action-list">
          {block.actions.map((action) => {
            const link = resolveCMSLink(action.link)

            return link ? (
              <CMSLink
                className="text-action"
                href={link.href}
                key={action.id ?? link.href}
                newTab={link.newTab}
              >
                {link.label}
              </CMSLink>
            ) : null
          })}
        </div>
      ) : null}
    </Section>
  )
}

