import type { Resource } from '@/payload-types'
import { resolveThemedImage } from '@/lib/cms/themed-image'
import { IndexList, type IndexListItem } from './IndexList'

export function resourceRow(item: Resource): IndexListItem {
  return {
    id: String(item.id),
    title: item.title,
    description: item.description,
    href: item.url,
    external: true,
    image: resolveThemedImage(item.logo ?? {}),
    meta: item.kind,
    command: item.command,
  }
}

export function ResourceList({
  items,
  heading,
  description,
  anchor,
}: {
  items: Resource[]
  heading: string
  description?: string | null
  anchor?: string
}) {
  const rows = items.flatMap((item) => [
    resourceRow(item),
    ...(item.links ?? []).map((link) => ({
      id: item.id + '-' + link.id,
      title: link.label,
      href: link.url,
      external: true,
      meta: 'Guide',
    })),
  ])
  return <IndexList heading={heading} description={description} items={rows} anchor={anchor} />
}
