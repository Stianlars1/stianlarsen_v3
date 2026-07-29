import { GraphicScene } from '@/components/graphics'
import { CMSLink } from '@/components/site/CMSLink'
import { resolveCMSLink } from '@/lib/cms/links'

import {
  resolveGraphicIntensity,
  resolveGraphicMotion,
  resolveGraphicTokens,
  resolveGraphicTone,
} from './graphicData'
import { RichTextContent } from './RichTextContent'
import { Section } from './Section'
import type { BlockOf } from './types'

export function HeroBlock({ block }: { block: BlockOf<'hero'> }) {
  const graphic = block.graphic
  const graphicVariant = graphic.variant
  const hasGraphic = graphicVariant !== 'none'

  return (
    <Section
      className={`hero-block ${hasGraphic ? 'hero-block-with-graphic' : ''}`}
      settings={block.settings}
    >
      <div className="hero-layout">
        <header className="hero-copy">
          <h1>{block.headline}</h1>
          <RichTextContent className="hero-body" data={block.body} />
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
                    showExternalIndicator
                  >
                    {link.label}
                  </CMSLink>
                ) : null
              })}
            </div>
          ) : null}
        </header>
        {graphicVariant !== 'none' ? (
          <GraphicScene
            className="hero-graphic"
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
