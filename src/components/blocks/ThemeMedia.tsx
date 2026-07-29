import Image from 'next/image'

import type { Media } from '@/payload-types'
import { resolveMedia, resolveMediaSource } from '@/lib/cms/media'

type ThemeMediaValue = Media | number | null | undefined

export function ThemeMedia({
  alt = '',
  className = '',
  onDark,
  onLight,
}: {
  alt?: string
  className?: string
  onDark?: ThemeMediaValue
  onLight?: ThemeMediaValue
}) {
  const lightMedia = resolveMedia(onLight) ?? resolveMedia(onDark)
  const darkMedia = resolveMedia(onDark) ?? lightMedia

  if (!lightMedia || !darkMedia) {
    return null
  }

  return (
    <span
      aria-hidden={alt ? undefined : true}
      aria-label={alt || undefined}
      className={`resource-theme-media ${className}`}
      role={alt ? 'img' : undefined}
    >
      <Image
        alt=""
        className="resource-theme-image resource-theme-image-light"
        height={lightMedia.height ?? 128}
        sizes="128px"
        src={resolveMediaSource(lightMedia)}
        width={lightMedia.width ?? 128}
      />
      <Image
        alt=""
        aria-hidden="true"
        className="resource-theme-image resource-theme-image-dark"
        height={darkMedia.height ?? 128}
        sizes="128px"
        src={resolveMediaSource(darkMedia)}
        width={darkMedia.width ?? 128}
      />
    </span>
  )
}
