import { resolveMedia } from '@/lib/cms/media'
import type { Resource } from '@/payload-types'

export const productPath = (slug: string) => '/products/' + slug
export const projectID = (item: Resource) =>
  typeof item.project === 'object' ? item.project?.id : item.project
export function slide(value: Parameters<typeof resolveMedia>[0]) {
  const media = resolveMedia(value)
  return media?.url ? { src: media.url, alt: media.alt } : null
}
