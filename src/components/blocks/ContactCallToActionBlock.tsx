import { CMSLink } from '@/components/site/CMSLink'
import { resolveCMSLink } from '@/lib/cms/links'

import { RichTextContent } from './RichTextContent'
import { Section } from './Section'
import type { BlockOf } from './types'

export function ContactCallToActionBlock({
  block,
}: {
  block: BlockOf<'contactCallToAction'>
}) {
  return (
    <Section className="contact-block" settings={block.settings}>
      <h2>{block.heading}</h2>
      <RichTextContent data={block.content} />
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

