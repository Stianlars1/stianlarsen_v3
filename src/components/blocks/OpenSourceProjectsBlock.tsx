import { CMSLink } from '@/components/site/CMSLink'

import { Section } from './Section'
import type { BlockOf } from './types'

export function OpenSourceProjectsBlock({ block }: { block: BlockOf<'openSourceProjects'> }) {
  return (
    <Section settings={block.settings}>
      <h2>{block.heading}</h2>
      <ul className="open-source-list">
        {block.items?.map((item) => (
          <li className="open-source-row" key={item.id ?? item.name}>
            <span aria-hidden="true" className="package-icon">
              <svg fill="none" viewBox="0 0 20 20">
                <path d="m7 6-4 4 4 4M13 6l4 4-4 4M11.5 3.5l-3 13" />
              </svg>
            </span>
            <div className="open-source-copy">
              <div className="open-source-heading">
                <h3>{item.name}</h3>
                {item.links?.length ? (
                  <div className="row-actions">
                    {item.links.map((link) => (
                      <CMSLink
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
              {item.summary ? <p>{item.summary}</p> : null}
            </div>
          </li>
        ))}
      </ul>
    </Section>
  )
}
