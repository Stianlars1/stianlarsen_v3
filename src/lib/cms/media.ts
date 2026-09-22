import type { Media } from '@/payload-types'

export const resolveMedia = (value?: Media | number | null) => {
  if (!value || typeof value === 'number' || !value.url) {
    return null
  }

  return value
}

/* Absolute Blob CDN URLs in production; relative /api/media/file paths only
   when the storage plugin is off and files are stored locally. */
export const resolveMediaSource = (media: Media) => media.url ?? ''
