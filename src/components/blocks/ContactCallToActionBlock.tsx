import { CMSLink } from '@/components/site/CMSLink'
import { resolveCMSLink } from '@/lib/cms/links'

import { RichTextContent } from './RichTextContent'
import { Section } from './Section'
import type { BlockOf } from './types'

export function ContactCallToActionBlock({ block }: { block: BlockOf<'contactCallToAction'> }) {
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
                className="contact-action"
                href={link.href}
                key={action.id ?? link.href}
                newTab={link.newTab}
              >
                {link.href.startsWith('mailto:') ? (
                  <svg
                    aria-hidden="true"
                    className="contact-action-icon"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <path d="m3.5 6.5 8.5 6 8.5-6M5 19h14a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2Z" />
                  </svg>
                ) : null}
                {link.label}
              </CMSLink>
            ) : null
          })}
        </div>
      ) : null}
    </Section>
  )
}
