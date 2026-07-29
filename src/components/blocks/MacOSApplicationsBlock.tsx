import Image from 'next/image'

import { CMSLink } from '@/components/site/CMSLink'
import { resolveCMSLink } from '@/lib/cms/links'
import { resolveMedia, resolveMediaSource } from '@/lib/cms/media'

import { RichTextContent } from './RichTextContent'
import { Section } from './Section'
import type { BlockOf } from './types'

export function MacOSApplicationsBlock({ block }: { block: BlockOf<'macOSApplications'> }) {
  return (
    <Section settings={block.settings}>
      <h2>{block.heading}</h2>
      <RichTextContent data={block.introduction} />
      <ul className="app-list">
        {block.items?.map((item) => {
          const link = resolveCMSLink(item.link)
          const icon = resolveMedia(item.icon)
          const content = (
            <>
              {icon ? (
                <Image
                  alt={icon.alt}
                  className="app-icon"
                  height={64}
                  src={resolveMediaSource(icon)}
                  width={64}
                />
              ) : null}
              <span>
                <span className="row-title">{item.name}</span>
                {item.tagline ? <span className="row-description">{item.tagline}</span> : null}
              </span>
            </>
          )

          return (
            <li key={item.id ?? item.name}>
              {link ? (
                <CMSLink
                  className="app-card"
                  href={link.href}
                  newTab={link.newTab}
                  showExternalIndicator
                >
                  {content}
                </CMSLink>
              ) : (
                <div className="app-card">{content}</div>
              )}
            </li>
          )
        })}
      </ul>
    </Section>
  )
}
