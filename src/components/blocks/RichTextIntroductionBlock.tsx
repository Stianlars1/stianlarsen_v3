import { RichTextContent } from './RichTextContent'
import { Section } from './Section'
import type { BlockOf } from './types'

export function RichTextIntroductionBlock({ block }: { block: BlockOf<'richTextIntroduction'> }) {
  const presentation = block.presentation ?? 'standard'

  return (
    <Section
      className={`rich-text-introduction rich-text-introduction-${presentation}`}
      settings={block.settings}
    >
      {block.heading ? <h2>{block.heading}</h2> : null}
      {block.leadParagraph ? (
        <p className="rich-text-introduction-lead">{block.leadParagraph}</p>
      ) : null}
      <RichTextContent className="rich-text-introduction-body" data={block.content} />
    </Section>
  )
}
