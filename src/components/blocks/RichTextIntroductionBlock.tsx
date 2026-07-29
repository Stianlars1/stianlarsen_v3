import { RichTextContent } from './RichTextContent'
import { Section } from './Section'
import type { BlockOf } from './types'

export function RichTextIntroductionBlock({
  block,
}: {
  block: BlockOf<'richTextIntroduction'>
}) {
  return (
    <Section settings={block.settings}>
      {block.heading ? <h2>{block.heading}</h2> : null}
      <RichTextContent data={block.content} />
    </Section>
  )
}

