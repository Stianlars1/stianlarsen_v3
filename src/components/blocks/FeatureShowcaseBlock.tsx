import { GraphicScene } from '@/components/graphics'
import { CMSLink } from '@/components/site/CMSLink'
import { resolveCMSLink } from '@/lib/cms/links'

import {
  resolveFeatureScene,
  resolveGraphicIntensity,
  resolveGraphicMotion,
  resolveGraphicTokens,
  resolveGraphicTone,
} from './graphicData'
import { RichTextContent } from './RichTextContent'
import { Section } from './Section'
import type { BlockOf } from './types'

export function FeatureShowcaseBlock({ block }: { block: BlockOf<'featureShowcase'> }) {
  const blockLink = resolveCMSLink(block.link)
  const motion = resolveGraphicMotion(block.graphic.motion)

  return (
    <Section className="feature-showcase" settings={block.settings}>
      {block.heading || block.introduction ? (
        <header className="feature-showcase-header">
          {block.heading ? <h2>{block.heading}</h2> : null}
          <RichTextContent className="feature-showcase-introduction" data={block.introduction} />
        </header>
      ) : null}
      <div className={`feature-showcase-grid feature-showcase-grid-${block.cards.length}`}>
        {block.cards.map((card) => {
          const link = resolveCMSLink(card.link)
          const scene = resolveFeatureScene(card.scene)
          const cardMotion = link || motion !== 'interaction' ? motion : 'once'
          const cardContent = (
            <>
              <header className="feature-card-header">
                <h3>{card.title}</h3>
                {card.description ? <p>{card.description}</p> : null}
              </header>
              <GraphicScene
                className="feature-card-graphic"
                intensity={resolveGraphicIntensity(block.graphic.intensity)}
                motion={cardMotion}
                scene={scene}
                tokens={resolveGraphicTokens(card.tokens)}
                tone={resolveGraphicTone(block.graphic.tone)}
              />
              {link ? <span className="feature-card-link">{link.label}</span> : null}
            </>
          )

          return link ? (
            <CMSLink
              className={`feature-card feature-card-${scene}`}
              data-actionable="true"
              data-graphic-interactive
              href={link.href}
              key={card.id ?? card.title}
              newTab={link.newTab}
              showExternalIndicator
            >
              {cardContent}
            </CMSLink>
          ) : (
            <article
              className={`feature-card feature-card-${scene}`}
              data-actionable="false"
              key={card.id ?? card.title}
            >
              {cardContent}
            </article>
          )
        })}
      </div>
      {blockLink ? (
        <CMSLink
          className="text-action feature-showcase-link"
          href={blockLink.href}
          newTab={blockLink.newTab}
          showExternalIndicator
        >
          {blockLink.label}
        </CMSLink>
      ) : null}
    </Section>
  )
}
