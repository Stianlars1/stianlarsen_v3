import path from 'node:path'
import { fileURLToPath } from 'node:url'

import payload from 'payload'
import type { SanitizedConfig } from 'payload'

import { previewFooter, previewPages, previewSettings } from '@/content/editorial-preview'
import type { Media, Page } from '@/payload-types'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)
const forceSeed = process.env.PORTFOLIO_SEED_FORCE === 'true'
const forceFooterPresentation = process.env.PORTFOLIO_SEED_FORCE_FOOTER_PRESENTATION === 'true'
const forcePageSlugs = new Set(
  (process.env.PORTFOLIO_SEED_FORCE_PAGES ?? '')
    .split(',')
    .map((slug) => slug.trim())
    .filter(Boolean),
)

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
    alt: 'DBHost logo',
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
  {
    alt: 'Tinify high contrast logo for the light theme',
    filename: 'tinify-high-contrast-light.png',
    path: path.resolve(dirname, '../public/preview/tinify-high-contrast-light.png'),
  },
  {
    alt: 'Tinify high contrast logo for the dark theme',
    filename: 'tinify-high-contrast-dark.png',
    path: path.resolve(dirname, '../public/preview/tinify-high-contrast-dark.png'),
  },
] as const

const pageDestinations = [
  { label: 'About', slug: 'about' },
  { label: 'Work', slug: 'work' },
  { label: 'Apps', slug: 'apps' },
  { label: 'Resources', slug: 'resources' },
  { label: 'Contact', slug: 'contact' },
] as const

const legacyHashURLs = new Set(
  pageDestinations.flatMap(({ slug }) => [`/#${slug}`, `/design-preview#${slug}`]),
)

const withoutDocumentFields = <T extends object>(
  document: T,
): Omit<T, 'createdAt' | 'id' | 'updatedAt'> => {
  const data = structuredClone(document) as Record<string, unknown>
  delete data.createdAt
  delete data.id
  delete data.updatedAt
  return data as Omit<T, 'createdAt' | 'id' | 'updatedAt'>
}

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

const resolveGraphicTokens = <
  T extends
    | {
        icon?: Media | Media['id'] | null
        id?: null | string
        label: string
      }[]
    | null
    | undefined,
>(
  tokens: T,
  mediaByFilename: Map<string, Media['id']>,
) =>
  tokens?.map((token) => ({
    ...token,
    icon: resolveMediaID(token.icon, mediaByFilename),
  })) ?? []

const createPageData = (sourcePage: Page, mediaByFilename: Map<string, Media['id']>) => {
  const page = structuredClone(sourcePage)
  const data = withoutDocumentFields(page)

  return {
    ...data,
    layout: data.layout.map((block): Page['layout'][number] => {
      if (block.blockType === 'featuredResource') {
        return {
          ...block,
          iconOnDark: requireMediaID(block.iconOnDark, mediaByFilename, 'iconOnDark'),
          iconOnLight: requireMediaID(block.iconOnLight, mediaByFilename, 'iconOnLight'),
        }
      }

      if (block.blockType === 'mediaBlock') {
        return {
          ...block,
          media: requireMediaID(block.media, mediaByFilename, 'media'),
        }
      }

      if (block.blockType === 'featureShowcase') {
        return {
          ...block,
          cards: block.cards.map((card) => ({
            ...card,
            tokens: resolveGraphicTokens(card.tokens, mediaByFilename),
          })),
        }
      }

      if (block.blockType === 'hero' || block.blockType === 'resourceHero') {
        return {
          ...block,
          graphic: {
            ...block.graphic,
            tokens: resolveGraphicTokens(block.graphic.tokens, mediaByFilename),
          },
        }
      }

      if (block.blockType === 'macOSApplications') {
        return {
          ...block,
          items:
            block.items?.map((item) => {
              return {
                ...item,
                icon: resolveMediaID(item.icon, mediaByFilename),
              }
            }) ?? [],
        }
      }

      if (block.blockType === 'resourceLinks') {
        return {
          ...block,
          headerIconOnDark: resolveMediaID(block.headerIconOnDark, mediaByFilename),
          headerIconOnLight: resolveMediaID(block.headerIconOnLight, mediaByFilename),
          links:
            block.links?.map((item) => ({
              ...item,
              iconOnDark: resolveMediaID(item.iconOnDark, mediaByFilename),
              iconOnLight: resolveMediaID(item.iconOnLight, mediaByFilename),
            })) ?? [],
        }
      }

      if (block.blockType === 'selectedWork') {
        return {
          ...block,
          items:
            block.items?.map((item) => {
              return {
                ...item,
                media: resolveMediaID(item.media, mediaByFilename),
              }
            }) ?? [],
        }
      }

      return block
    }),
    meta: data.meta
      ? {
          ...data.meta,
          image: resolveMediaID(data.meta.image, mediaByFilename),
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
      `Cannot seed navigation for the existing draft page: ${pageData.slug}. Publish it or force this page seed explicitly.`,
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
      data: pageData,
      draft: false,
      id: existingPage.id,
    })
  }

  payload.logger.info(`Creating missing page: ${pageData.slug}`)
  return payload.create({
    collection: 'pages',
    data: pageData,
    draft: false,
  })
}

const hasOnlyLegacyHashLinks = (
  links: Array<{ link?: { type?: null | string; url?: null | string } | null }>,
) =>
  links.length > 0 &&
  links.every(
    ({ link }) =>
      link?.type === 'custom' && typeof link.url === 'string' && legacyHashURLs.has(link.url),
  )

const hasLegacyNavigation = (
  items: Array<{
    children?: unknown[] | null
    link?: { type?: null | string; url?: null | string } | null
  }>,
) =>
  items.length >= 4 &&
  items.every((item) => !item.children?.length) &&
  hasOnlyLegacyHashLinks(items)

export const script = async (config: SanitizedConfig) => {
  await payload.init({ config })
  payload.logger.info('Seeding confirmed portfolio content')

  const media = await Promise.all(assets.map(ensureMedia))
  const mediaByFilename = new Map(
    media.flatMap((document) => (document.filename ? [[document.filename, document.id]] : [])),
  )

  const pages = []
  for (const previewPage of previewPages) {
    pages.push(await ensurePage(createPageData(previewPage, mediaByFilename)))
  }
  const pageIDBySlug = new Map(pages.map((page) => [page.slug, page.id]))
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
  const navigationItems = currentNavigation.items ?? []
  const shouldUpdateNavigation =
    forceSeed || navigationItems.length === 0 || hasLegacyNavigation(navigationItems)

  if (shouldUpdateNavigation) {
    await payload.updateGlobal({
      slug: 'navigation',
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

  const currentFooter = await payload.findGlobal({
    slug: 'footer',
    depth: 0,
  })
  const footerLinks = (currentFooter.groups ?? []).flatMap((group) => group.links ?? [])
  const hasLegacyFooter =
    currentFooter.groups?.length === 1 &&
    currentFooter.groups[0]?.label === 'Explore' &&
    footerLinks.length >= 4 &&
    hasOnlyLegacyHashLinks(footerLinks)
  const hasLegacyFooterCopy =
    currentFooter.introduction === 'A compact, CMS-managed portfolio.' &&
    currentFooter.legalText === 'Built with Next.js and Payload CMS.'
  const hasEditorialFooterCopy = Boolean(
    currentFooter.heading || currentFooter.introduction || currentFooter.legalText,
  )
  const shouldUpdateFooterCopy = forceSeed || !hasEditorialFooterCopy || hasLegacyFooterCopy
  const shouldUpdateFooterGroups =
    forceSeed || (currentFooter.groups?.length ?? 0) === 0 || hasLegacyFooter
  const shouldUpdateFooterPresentation = forceSeed || forceFooterPresentation

  if (shouldUpdateFooterCopy || shouldUpdateFooterGroups || shouldUpdateFooterPresentation) {
    const seededFooter = withoutDocumentFields(structuredClone(previewFooter))
    const seededGroups = [
      {
        id: 'footer-explore',
        label: 'Explore',
        links: pageDestinations.map(({ label, slug }) => ({
          id: `footer-${slug}`,
          link: {
            label,
            newTab: false,
            page: pageID(slug),
            type: 'page' as const,
          },
        })),
      },
    ]

    await payload.updateGlobal({
      slug: 'footer',
      data: {
        heading: shouldUpdateFooterCopy ? seededFooter.heading : currentFooter.heading,
        introduction: shouldUpdateFooterCopy
          ? seededFooter.introduction
          : currentFooter.introduction,
        legalText: shouldUpdateFooterCopy ? seededFooter.legalText : currentFooter.legalText,
        groups: shouldUpdateFooterGroups ? seededGroups : currentFooter.groups,
        presentation: shouldUpdateFooterPresentation
          ? seededFooter.presentation
          : currentFooter.presentation,
      },
    })
  } else {
    payload.logger.info('Preserving editorial footer')
  }

  payload.logger.info('Portfolio content seeded successfully')
  process.exit(0)
}
