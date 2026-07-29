import Image from 'next/image'

import { resolveMedia, resolveMediaSource } from '@/lib/cms/media'

import { Section } from './Section'
import type { BlockOf } from './types'

export function MediaBlock({ block }: { block: BlockOf<'mediaBlock'> }) {
  const media = resolveMedia(block.media)

  if (!media) {
    return null
  }

  return (
    <Section
      className={`media-block media-${block.presentation ?? 'contained'}`}
      settings={block.settings}
    >
      <figure>
        <Image
          alt={media.alt}
          height={media.height ?? 900}
          sizes="(max-width: 760px) 100vw, 900px"
          src={resolveMediaSource(media)}
          width={media.width ?? 1200}
        />
        {block.caption ? <figcaption>{block.caption}</figcaption> : null}
      </figure>
    </Section>
  )
}
