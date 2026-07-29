import type { Media } from '@/payload-types'

export const resolveMedia = (value?: Media | number | null) => {
  if (!value || typeof value === 'number' || !value.url) {
    return null
  }

  return value
}

