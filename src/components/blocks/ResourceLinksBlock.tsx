import { CMSLink } from '@/components/site/CMSLink'

import { CopyCommandButton } from './CopyCommandButton'
import { ResourceActionArrow } from './ResourceActionArrow'
import { Section } from './Section'
import { ThemeMedia } from './ThemeMedia'
import type { BlockOf } from './types'

export function ResourceLinksBlock({ block }: { block: BlockOf<'resourceLinks'> }) {
  const hasHeaderIcon = Boolean(block.headerIconOnLight || block.headerIconOnDark)
  const iconAtStart = hasHeaderIcon && block.headerIconPlacement !== 'end'
  const iconAtEnd = hasHeaderIcon && block.headerIconPlacement === 'end'
  const headerIcon = (
    <ThemeMedia
      className="resource-links-header-icon"
      onDark={block.headerIconOnDark}
      onLight={block.headerIconOnLight}
    />
  )

  return (
    <Section
      className={`resource-links resource-links-${block.contentWidth ?? 'wide'}`}
      settings={block.settings}
    >
      <header
        className={`resource-links-header ${
          hasHeaderIcon
            ? `resource-links-header-${iconAtStart ? 'start' : 'end'}`
            : 'resource-links-header-without-icon'
        }`}
      >
        {iconAtStart ? headerIcon : null}
        <div className="resource-links-heading">
          {block.eyebrow ? <p className="resource-eyebrow">{block.eyebrow}</p> : null}
          <h2 className="resource-links-title">{block.title}</h2>
          {block.description ? (
            <p className="resource-links-description">{block.description}</p>
          ) : null}
        </div>
        {iconAtEnd ? headerIcon : null}
      </header>

      <ol className="resource-links-list">
        {block.links?.map((link, index) => (
          <li className="resource-links-item" key={link.id ?? link.url}>
            <CMSLink className="resource-links-row" href={link.url} newTab={Boolean(link.newTab)}>
              <span
                aria-hidden="true"
                className={`resource-links-index ${
                  block.showNumbers === false ? 'resource-links-index-hidden' : ''
                }`}
              >
                {String(index + 1).padStart(2, '0')}
              </span>
              <span
                className={`resource-links-identity ${
                  link.iconOnLight || link.iconOnDark
                    ? 'resource-links-identity-with-icon'
                    : 'resource-links-identity-without-icon'
                }`}
              >
                <ThemeMedia
                  className="resource-links-item-icon"
                  onDark={link.iconOnDark}
                  onLight={link.iconOnLight}
                />
                <span className="resource-links-copy">
                  <strong>{link.title}</strong>
                  <span>{link.description}</span>
                </span>
              </span>
              <span className="resource-links-category">{link.category}</span>
              <ResourceActionArrow href={link.url} newTab={link.newTab} />
            </CMSLink>

            {link.command ? (
              <div className="resource-command resource-links-command">
                <code>{link.command}</code>
                <CopyCommandButton command={link.command} label={link.title} />
              </div>
            ) : null}
          </li>
        ))}
      </ol>

      {block.footer?.textBefore ||
      block.footer?.textAfter ||
      (block.footer?.label && block.footer.url) ? (
        <p className="resource-links-footer">
          {block.footer.textBefore ? <span>{block.footer.textBefore}</span> : null}
          {block.footer.label && block.footer.url ? (
            <CMSLink
              className="resource-links-footer-link"
              href={block.footer.url}
              newTab={Boolean(block.footer.newTab)}
            >
              {block.footer.label}
              <ResourceActionArrow href={block.footer.url} newTab={block.footer.newTab} />
            </CMSLink>
          ) : null}
          {block.footer.textAfter ? <span>{block.footer.textAfter}</span> : null}
        </p>
      ) : null}
    </Section>
  )
}
