import { Section } from './Section'
import type { BlockOf } from './types'

export function ResourceHeroBlock({ block }: { block: BlockOf<'resourceHero'> }) {
  return (
    <Section className="resource-hero" settings={block.settings}>
      <header className="resource-hero-header">
        {block.eyebrow ? <p className="resource-eyebrow">{block.eyebrow}</p> : null}
        <h1 className="resource-hero-title">{block.title}</h1>
        {block.description ? (
          <p className="resource-hero-description">{block.description}</p>
        ) : null}
      </header>
    </Section>
  )
}
