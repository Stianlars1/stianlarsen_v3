import path from 'node:path'
import { fileURLToPath } from 'node:url'

import payload from 'payload'
import type { SanitizedConfig } from 'payload'

import { brisky } from '@/content/brisky'
import { dbhost } from '@/content/dbhost'
import { previewPages, previewSettings } from '@/content/editorial-preview'
import type { Media, Page } from '@/payload-types'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)
const forceSeed = process.env.PORTFOLIO_SEED_FORCE === 'true'
const forcePageSlugs = new Set(
  (process.env.PORTFOLIO_SEED_FORCE_PAGES ?? '')
    .split(',')
    .map((slug) => slug.trim())
    .filter(Boolean),
)

const assets = [
  {
    alt: brisky.iconAlt,
    filename: 'icon.png',
    path: path.resolve(dirname, '../public/products/brisky/icon.png'),
  },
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
  {
    alt: 'Larsen Utvikling logo',
    filename: 'larsen-utvikling.png',
    path: path.resolve(dirname, '../public/preview/larsen-utvikling.png'),
  },
  {
    alt: 'Tinify logo',
    filename: 'tinify.png',
    path: path.resolve(dirname, '../public/preview/tinify.png'),
  },
  {
    alt: dbhost.logoAlt,
    filename: 'dbhost.png',
    path: path.resolve(dirname, '../public/preview/dbhost.png'),
  },
  {
    alt: 'Spiss logo',
    filename: 'spiss.png',
    path: path.resolve(dirname, '../public/preview/spiss.png'),
  },
  {
    alt: 'Larsen Skills logo for the light theme',
    filename: 'larsen-skills-light.png',
    path: path.resolve(dirname, '../public/preview/larsen-skills-light.png'),
  },
  {
    alt: 'Larsen Skills logo for the dark theme',
    filename: 'larsen-skills-dark.png',
    path: path.resolve(dirname, '../public/preview/larsen-skills-dark.png'),
  },
] as const

const pageDestinations = [
  { label: 'Home', slug: 'home' },
  { label: 'Work', slug: 'work' },
  { label: 'Resources', slug: 'resources' },
  { label: 'About', slug: 'about' },
  { label: 'Contact', slug: 'contact' },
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

/* The seed runs outside Next, where the revalidation hooks have no cache to
   expire and revalidateTag throws. A redeploy or the next publish refreshes the
   site afterwards. */
const context = { disableRevalidate: true }

/* Blob storage appends a random suffix to stored filenames, so idempotency
   matches on the stable alt text rather than the filename. */
const ensureMedia = async (asset: (typeof assets)[number]): Promise<Media> => {
  const existing = await payload.find({
    collection: 'media',
    limit: 1,
    pagination: false,
    where: {
      alt: {
        equals: asset.alt,
      },
    },
  })

  if (existing.docs[0]) {
    return existing.docs[0]
  }

  return payload.create({
    collection: 'media',
    context,
    data: {
      alt: asset.alt,
    },
    filePath: asset.path,
  })
}

const resolveMediaID = (
  value: Media | Media['id'] | null | undefined,
  mediaByFilename: Map<string, Media['id']>,
) => {
  if (typeof value === 'number') {
    return value
  }

  return value?.filename ? mediaByFilename.get(value.filename) : undefined
}

const requireMediaID = (
  value: Media | Media['id'] | null | undefined,
  mediaByFilename: Map<string, Media['id']>,
  fieldName: string,
) => {
  const id = resolveMediaID(value, mediaByFilename)

  if (!id) {
    throw new Error(`Unable to seed required media field: ${fieldName}`)
  }

  return id
}

const createPageData = (sourcePage: Page, mediaByFilename: Map<string, Media['id']>) => {
  const data = withoutDocumentFields(structuredClone(sourcePage))

  return {
    ...data,
    layout: data.layout.map((block): Page['layout'][number] => {
      if (block.blockType === 'indexList' || block.blockType === 'cardGrid') {
        return {
          ...block,
          items: block.items.map((item) => ({
            ...item,
            image: resolveMediaID(item.image, mediaByFilename) ?? null,
            ...('imageDark' in item
              ? { imageDark: resolveMediaID(item.imageDark, mediaByFilename) ?? null }
              : {}),
          })),
        } as Page['layout'][number]
      }

      if (block.blockType === 'figure') {
        return {
          ...block,
          image: requireMediaID(block.image, mediaByFilename, 'figure.image'),
          imageDark: resolveMediaID(block.imageDark, mediaByFilename) ?? null,
        }
      }

      return block
    }),
    meta: data.meta
      ? {
          ...data.meta,
          image: resolveMediaID(data.meta.image, mediaByFilename) ?? null,
        }
      : undefined,
  }
}

const ensurePage = async (pageData: ReturnType<typeof createPageData>): Promise<Page> => {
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
  const existingPage = existingPages.docs[0]

  if (
    existingPage &&
    existingPage._status !== 'published' &&
    !forceSeed &&
    !forcePageSlugs.has(pageData.slug)
  ) {
    throw new Error(
      `Cannot seed over the existing draft page: ${pageData.slug}. Publish it or force this page seed explicitly.`,
    )
  }

  if (existingPage && !forceSeed && !forcePageSlugs.has(pageData.slug)) {
    payload.logger.info(`Preserving existing page: ${pageData.slug}`)
    return existingPage
  }

  if (existingPage) {
    payload.logger.info(`Force-updating page: ${pageData.slug}`)
    return payload.update({
      collection: 'pages',
      context,
      data: pageData,
      draft: false,
      id: existingPage.id,
    })
  }

  payload.logger.info(`Creating missing page: ${pageData.slug}`)
  return payload.create({
    collection: 'pages',
    context,
    data: pageData,
    draft: false,
  })
}

export const script = async (config: SanitizedConfig) => {
  await payload.init({ config })
  payload.logger.info('Seeding portfolio content')

  const media = await Promise.all(assets.map(ensureMedia))
  const mediaByFilename = new Map(
    assets.map((asset, index) => [asset.filename, media[index].id] as const),
  )

  const pages = []
  for (const previewPage of previewPages) {
    pages.push(await ensurePage(createPageData(previewPage, mediaByFilename)))
  }
  const pageIDBySlug = new Map(pages.map((seededPage) => [seededPage.slug, seededPage.id]))
  const pageID = (slug: (typeof pageDestinations)[number]['slug']) => {
    const id = pageIDBySlug.get(slug)

    if (!id) {
      throw new Error(`Unable to seed navigation because the ${slug} page is missing`)
    }

    return id
  }

  const currentSettings = await payload.findGlobal({
    slug: 'site-settings',
    depth: 0,
  })
  const hasEditorialSettings = Boolean(currentSettings.identity?.name)

  if (forceSeed || !hasEditorialSettings) {
    const settings = withoutDocumentFields(structuredClone(previewSettings))
    await payload.updateGlobal({
      slug: 'site-settings',
      context,
      data: {
        ...settings,
        identity: {
          ...settings.identity,
          portrait: mediaByFilename.get('stian-photo.jpg'),
        },
      },
    })
  } else {
    payload.logger.info('Preserving existing site settings')
  }

  const currentNavigation = await payload.findGlobal({
    slug: 'navigation',
    depth: 0,
  })

  if (forceSeed || (currentNavigation.items ?? []).length === 0) {
    await payload.updateGlobal({
      slug: 'navigation',
      context,
      data: {
        items: pageDestinations.map(({ label, slug }) => ({
          id: `navigation-${slug}`,
          link: {
            label,
            newTab: false,
            page: pageID(slug),
            type: 'page' as const,
          },
        })),
      },
    })
  } else {
    payload.logger.info('Preserving editorial navigation')
  }

  payload.logger.info('Portfolio content seeded successfully')
  process.exit(0)
}
