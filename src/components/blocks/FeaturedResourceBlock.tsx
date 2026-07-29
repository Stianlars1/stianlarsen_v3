import { CMSLink } from '@/components/site/CMSLink'

import { CopyCommandButton } from './CopyCommandButton'
import { ResourceActionArrow } from './ResourceActionArrow'
import { Section } from './Section'
import { ThemeMedia } from './ThemeMedia'
import type { BlockOf } from './types'

export function FeaturedResourceBlock({ block }: { block: BlockOf<'featuredResource'> }) {
  return (
    <Section className="resource-featured" settings={block.settings}>
      <div className="resource-featured-layout">
        <ThemeMedia
          className="resource-featured-icon"
          onDark={block.iconOnDark}
          onLight={block.iconOnLight}
        />
        <div className="resource-featured-content">
          <h2 className="resource-featured-title">{block.title}</h2>
          <p className="resource-featured-description">{block.description}</p>

          {block.tags?.length ? (
            <ul aria-label="Topics" className="resource-featured-tags">
              {block.tags.map((tag) => (
                <li key={tag.id ?? tag.label}>{tag.label}</li>
              ))}
            </ul>
          ) : null}

          {block.command ? (
            <div className="resource-command">
              <code>{block.command}</code>
              <CopyCommandButton command={block.command} label={block.title} />
            </div>
          ) : null}

          {block.links?.length ? (
            <ul className="resource-featured-links">
              {block.links.map((link) => (
                <li key={link.id ?? link.url}>
                  <CMSLink
                    className="resource-featured-link"
                    href={link.url}
                    newTab={Boolean(link.newTab)}
                  >
                    {link.label}
                    <ResourceActionArrow href={link.url} newTab={link.newTab} />
                  </CMSLink>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </div>
    </Section>
  )
}
