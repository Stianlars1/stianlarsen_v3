import { GraphicScene } from '@/components/graphics'

import {
  resolveGraphicIntensity,
  resolveGraphicMotion,
  resolveGraphicTokens,
  resolveGraphicTone,
} from './graphicData'
import { Section } from './Section'
import type { BlockOf } from './types'

export function ResourceHeroBlock({ block }: { block: BlockOf<'resourceHero'> }) {
  const graphic = block.graphic
  const graphicVariant = graphic.variant
  const hasGraphic = graphicVariant !== 'none'

  return (
    <Section
      className={`resource-hero ${hasGraphic ? 'resource-hero-with-graphic' : ''}`}
      settings={block.settings}
    >
      <div className="resource-hero-layout">
        <header className="resource-hero-header">
          {block.eyebrow ? <p className="resource-eyebrow">{block.eyebrow}</p> : null}
          <h1 className="resource-hero-title">{block.title}</h1>
          {block.description ? (
            <p className="resource-hero-description">{block.description}</p>
          ) : null}
        </header>
        {graphicVariant !== 'none' ? (
          <GraphicScene
            className="resource-hero-graphic"
            intensity={resolveGraphicIntensity(graphic.intensity)}
            motion={resolveGraphicMotion(graphic.motion)}
            scene={graphicVariant}
            tokens={resolveGraphicTokens(graphic.tokens)}
            tone={resolveGraphicTone(graphic.tone)}
          />
        ) : null}
      </div>
    </Section>
  )
}
