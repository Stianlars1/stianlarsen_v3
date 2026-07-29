import path from 'node:path'
import { fileURLToPath } from 'node:url'

import payload from 'payload'
import type { SanitizedConfig } from 'payload'

import {
  previewFooter,
  previewNavigation,
  previewPage,
  previewSettings,
} from '@/content/editorial-preview'
import type { Media, Page } from '@/payload-types'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

const assets = [
  {
    alt: 'Portrait of Stian Larsen',
    filename: 'stian-photo.jpg',
    path: path.resolve(dirname, '../public/preview/stian-photo.jpg'),
  },
  {
    alt: 'Station app icon',
    filename: 'station.png',
    path: path.resolve(dirname, '../public/preview/station.png'),
  },
  {
    alt: 'FrameSnapper app icon',
    filename: 'framesnapper.png',
    path: path.resolve(dirname, '../public/preview/framesnapper.png'),
  },
  {
    alt: 'dotViewer app icon',
    filename: 'dotviewer.png',
    path: path.resolve(dirname, '../public/preview/dotviewer.png'),
  },
] as const

const withoutDocumentFields = <T extends object>(
  document: T,
): Omit<T, 'createdAt' | 'id' | 'updatedAt'> => {
  const data = structuredClone(document) as Record<string, unknown>
  delete data.createdAt
  delete data.id
  delete data.updatedAt
  return data as Omit<T, 'createdAt' | 'id' | 'updatedAt'>
}

const usePublishedURL = <T extends { url?: null | string }>(link: T): T => ({
  ...link,
  url: link.url?.replace('/design-preview', '/') ?? link.url,
})

const ensureMedia = async (asset: (typeof assets)[number]): Promise<Media> => {
  const existing = await payload.find({
    collection: 'media',
    limit: 1,
    pagination: false,
    where: {
      filename: {
        equals: asset.filename,
      },
    },
  })

  if (existing.docs[0]) {
    return existing.docs[0]
  }

  return payload.create({
    collection: 'media',
    data: {
      alt: asset.alt,
    },
    filePath: asset.path,
  })
}

const createPageData = (mediaByFilename: Map<string, Media['id']>) => {
  const page = structuredClone(previewPage)
  const data = withoutDocumentFields(page)

  return {
    ...data,
    layout: data.layout.map((block): Page['layout'][number] => {
      if (block.blockType !== 'macOSApplications') {
        return block
      }

      return {
        ...block,
        items:
          block.items?.map((item) => {
            const icon = item.icon && typeof item.icon === 'object' ? item.icon.filename : undefined

            return {
              ...item,
              icon: icon ? mediaByFilename.get(icon) : undefined,
            }
          }) ?? [],
      }
    }),
  }
}

export const script = async (config: SanitizedConfig) => {
  await payload.init({ config })
  payload.logger.info('Seeding confirmed portfolio content')

  const media = await Promise.all(assets.map(ensureMedia))
  const mediaByFilename = new Map(
    media.flatMap((document) => (document.filename ? [[document.filename, document.id]] : [])),
  )

  const settings = withoutDocumentFields(structuredClone(previewSettings))
  await payload.updateGlobal({
    slug: 'site-settings',
    data: {
      ...settings,
      identity: {
        ...settings.identity,
        portrait: mediaByFilename.get('stian-photo.jpg'),
      },
    },
  })

  const navigation = withoutDocumentFields(structuredClone(previewNavigation))
  await payload.updateGlobal({
    slug: 'navigation',
    data: {
      ...navigation,
      items: navigation.items?.map((item) => ({
        ...item,
        children: item.children?.map((child) => ({
          ...child,
          link: usePublishedURL(child.link),
        })),
        link: usePublishedURL(item.link),
      })),
    },
  })

  const footer = withoutDocumentFields(structuredClone(previewFooter))
  await payload.updateGlobal({
    slug: 'footer',
    data: {
      ...footer,
      groups: footer.groups?.map((group) => ({
        ...group,
        links: group.links?.map((item) => ({
          ...item,
          link: usePublishedURL(item.link),
        })),
      })),
    },
  })

  const pageData = createPageData(mediaByFilename)
  const existingPages = await payload.find({
    collection: 'pages',
    depth: 0,
    limit: 1,
    pagination: false,
    where: {
      slug: {
        equals: pageData.slug,
      },
    },
  })

  if (existingPages.docs[0]) {
    await payload.update({
      collection: 'pages',
      data: pageData,
      draft: false,
      id: existingPages.docs[0].id,
    })
  } else {
    await payload.create({
      collection: 'pages',
      data: pageData,
      draft: false,
    })
  }

  payload.logger.info('Portfolio content seeded successfully')
  process.exit(0)
}
