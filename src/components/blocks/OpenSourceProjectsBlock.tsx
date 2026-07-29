import { CMSLink } from '@/components/site/CMSLink'

import { Section } from './Section'
import type { BlockOf } from './types'

export function OpenSourceProjectsBlock({ block }: { block: BlockOf<'openSourceProjects'> }) {
  return (
    <Section settings={block.settings}>
      <h2>{block.heading}</h2>
      <ul className="index-list">
        {block.items?.map((item) => (
          <li className="open-source-row" key={item.id ?? item.name}>
            <div>
              <h3>{item.name}</h3>
              {item.summary ? <p>{item.summary}</p> : null}
            </div>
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
          </li>
        ))}
      </ul>
    </Section>
  )
}
