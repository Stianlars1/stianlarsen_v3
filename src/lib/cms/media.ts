import type { Media } from '@/payload-types'

export const resolveMedia = (value?: Media | number | null) => {
  if (!value || typeof value === 'number' || !value.url) {
    return null
  }

  return value
}

export const resolveMediaSource = (media: Media) => {
  if (!media.url) {
    return ''
  }

  try {
    const url = new URL(media.url)

    if (url.pathname.startsWith('/api/media/file/')) {
      return `${url.pathname}${url.search}`
    }
  } catch {
    return media.url
  }

  return media.url
}
