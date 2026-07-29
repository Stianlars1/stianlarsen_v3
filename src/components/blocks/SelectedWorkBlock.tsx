import Image from 'next/image'

import { CMSLink } from '@/components/site/CMSLink'
import { resolveCMSLink } from '@/lib/cms/links'
import { resolveMedia, resolveMediaSource } from '@/lib/cms/media'

import { RichTextContent } from './RichTextContent'
import { Section } from './Section'
import type { BlockOf } from './types'

export function SelectedWorkBlock({ block }: { block: BlockOf<'selectedWork'> }) {
  return (
    <Section settings={block.settings}>
      <h2>{block.heading}</h2>
      <RichTextContent data={block.introduction} />
      <ol className="work-index">
        {block.items?.map((item) => {
          const link = resolveCMSLink(item.link)
          const media = resolveMedia(item.media)
          const content = (
            <>
              <span className="work-logo-frame">
                {media ? (
                  <Image
                    alt=""
                    className="work-logo"
                    height={64}
                    src={resolveMediaSource(media)}
                    width={64}
                  />
                ) : (
                  <span aria-hidden="true" className="work-logo-fallback">
                    {item.title.slice(0, 1)}
                  </span>
                )}
              </span>
              <span className="work-card-copy">
                <span className="row-title">{item.title}</span>
                {item.meta ? <span className="row-meta">{item.meta}</span> : null}
                {item.summary ? <span className="row-description">{item.summary}</span> : null}
              </span>
            </>
          )

          return (
            <li key={item.id ?? item.title}>
              {link ? (
                <CMSLink
                  className="work-card"
                  href={link.href}
                  newTab={link.newTab}
                  showExternalIndicator
                >
                  {content}
                </CMSLink>
              ) : (
                <div className="work-card">{content}</div>
              )}
            </li>
          )
        })}
      </ol>
    </Section>
  )
}
