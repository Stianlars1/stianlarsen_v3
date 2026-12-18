import type { ThemedImage } from '@/components/blocks/BlockImage'
import { resolveMedia, resolveMediaSource } from '@/lib/cms/media'
import type { Media } from '@/payload-types'
const resolveImage = (value?: Media | number | null): { alt: string; url: string } | null => {
  const media = resolveMedia(value)

  if (!media) {
    return null
  }

  return { alt: media.alt ?? '', url: resolveMediaSource(media) }
}

type LogoSource = {
  image?: Media | number | null
  imageDark?: Media | number | null
  invertDark?: boolean | null
  invertLight?: boolean | null
}

/* Dark theme falls back to the light image, so "invert in dark" works on its
   own — a black logo needs one file, not two. A second <img> is only rendered
   when the two themes actually differ. */
export const resolveThemedImage = (source: LogoSource): ThemedImage | null => {
  const light = resolveImage(source.image)
  const darkMedia = resolveImage(source.imageDark)

  if (!light && !darkMedia) {
    return null
  }

  const invertLight = Boolean(source.invertLight)
  const invertDark = Boolean(source.invertDark)
  const base = light ?? darkMedia!
  const dark = darkMedia ?? base

  const differs = dark.url !== base.url || invertDark !== invertLight

  return {
    dark: differs ? { ...dark, invert: invertDark } : null,
    light: { ...base, invert: invertLight },
  }
}
