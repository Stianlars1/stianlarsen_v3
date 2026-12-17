import { productForURL, productPath } from '@/lib/products'
import Image from 'next/image'

import { CallToAction } from '@/components/blocks/CallToAction'
import { Cards, type CardItem } from '@/components/blocks/Cards'
import type { ThemedImage } from '@/components/blocks/BlockImage'
import { CodeBlock } from '@/components/blocks/CodeBlock'
import { Figure } from '@/components/blocks/Figure'
import { IndexList, type IndexListItem } from '@/components/blocks/IndexList'
import { PageHeader } from '@/components/blocks/PageHeader'
import { RichTextContent } from '@/components/blocks/RichTextContent'
import { toInternalPath } from '@/lib/cms/links'
import { resolveMedia, resolveMediaSource } from '@/lib/cms/media'
import type { Media, Page, SiteSetting } from '@/payload-types'

type Block = Page['layout'][number]

type LinkTarget = {
  newTab?: boolean | null
  page?: Media['id'] | Page | null
  type?: 'custom' | 'page' | null
  url?: string | null
}

type Target = { href: string; internal: boolean; newTab: boolean }

const resolveTarget = (link?: LinkTarget | null): Target | null => {
  const newTab = Boolean(link?.newTab)

  if (link?.type === 'page' && typeof link.page === 'object' && link.page) {
    return {
      href: link.page.isHome ? '/' : `/${link.page.slug}`,
      internal: !newTab,
      newTab,
    }
  }

  if (link?.url) {
    const product = productForURL(link.url)
    if (product) return { href: productPath(product.slug), internal: true, newTab: false }
    const path = toInternalPath(link.url)
    return { href: path ?? link.url, internal: Boolean(path) && !newTab, newTab }
  }

  return null
}

/* How many blocks from the top count as "above the fold" when deciding which
   figure is likely the largest paint and should load with the document. */
const PRIORITY_BLOCK_WINDOW = 3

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
const resolveThemedImage = (source: LogoSource): ThemedImage | null => {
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

const toIndexItems = (
  items: Extract<Block, { blockType: 'indexList' }>['items'],
): IndexListItem[] =>
  items.map((item, index) => {
    const target = resolveTarget(item.link)

    return {
      command: item.command ?? null,
      description: item.description ?? null,
      external: Boolean(target?.newTab),
      href: target?.href,
      id: item.id ?? `${item.title}-${index}`,
      image: resolveThemedImage(item),
      internal: Boolean(target?.internal),
      meta: item.meta ?? null,
      title: item.title,
    }
  })

function IdentityHeader({ settings, title }: { settings: SiteSetting; title: string }) {
  const identity = settings.identity
  const portrait = resolveImage(identity?.portrait)
  const role = [identity?.workingTitle, identity?.location].filter(Boolean).join(' · ')

  return (
    <div className="identity">
      {portrait ? (
        <span className="identity-avatar">
          <Image alt="" height={44} loading="eager" src={portrait.url} width={44} />
        </span>
      ) : null}
      <div className="identity-text">
        <h1 className="identity-name">{identity?.name ?? title}</h1>
        {role ? <p className="identity-role">{role}</p> : null}
      </div>
    </div>
  )
}

function BlockFrame({ block, children }: { block: Block; children: React.ReactNode }) {
  const settings = 'settings' in block ? block.settings : undefined
  const tight = settings?.spacing === 'tight'

  return (
    <div
      className={`block-${block.blockType}${tight ? ' block-tight' : ''}`}
      id={settings?.anchor || undefined}
    >
      {children}
    </div>
  )
}

export function BlockRenderer({ blocks, settings }: { blocks: Block[]; settings: SiteSetting }) {
  const priorityFigure = blocks.findIndex(
    (block, index) => block.blockType === 'figure' && index < PRIORITY_BLOCK_WINDOW,
  )

  return blocks.map((block, index) => {
    const key = block.id ?? block.blockType

    switch (block.blockType) {
      case 'pageHeader':
        return (
          <BlockFrame block={block} key={key}>
            {block.showIdentity ? (
              <header className="page-header">
                <IdentityHeader settings={settings} title={block.title} />
              </header>
            ) : (
              <PageHeader description={block.description} title={block.title} />
            )}
          </BlockFrame>
        )
      case 'prose':
        return (
          <BlockFrame block={block} key={key}>
            <RichTextContent data={block.content} />
          </BlockFrame>
        )
      case 'indexList':
        return (
          <BlockFrame block={block} key={key}>
            <IndexList
              command={block.command}
              description={block.description}
              heading={block.heading}
              initialVisible={block.initialVisible}
              items={toIndexItems(block.items)}
              showAllLabel={block.showAllLabel}
              showLessLabel={block.showLessLabel}
            />
          </BlockFrame>
        )
      case 'cardGrid': {
        const items: CardItem[] = block.items.map((item, index) => {
          const target = resolveTarget(item.link)

          return {
            description: item.description ?? null,
            external: Boolean(target?.newTab),
            href: target?.href ?? '#',
            id: item.id ?? `${item.title}-${index}`,
            image: resolveThemedImage(item),
            internal: Boolean(target?.internal),
            title: item.title,
          }
        })

        return (
          <BlockFrame block={block} key={key}>
            <Cards heading={block.heading} items={items} />
          </BlockFrame>
        )
      }
      case 'codeBlock':
        return (
          <BlockFrame block={block} key={key}>
            <CodeBlock code={block.code} filename={block.filename} language={block.language} />
          </BlockFrame>
        )
      case 'figure': {
        const light = resolveMedia(block.image)

        if (!light) {
          return null
        }

        const darkMedia = resolveMedia(block.imageDark)
        const invertLight = Boolean(block.invertLight)
        const invertDark = Boolean(block.invertDark)
        const dark = darkMedia ?? light
        const differs = dark !== light || invertDark !== invertLight

        return (
          <BlockFrame block={block} key={key}>
            <Figure
              caption={block.caption}
              image={{
                alt: light.alt ?? '',
                height: light.height ?? 800,
                invert: invertLight,
                url: resolveMediaSource(light),
                width: light.width ?? 1200,
              }}
              imageDark={
                differs
                  ? {
                      alt: '',
                      height: dark.height ?? 800,
                      invert: invertDark,
                      url: resolveMediaSource(dark),
                      width: dark.width ?? 1200,
                    }
                  : null
              }
              priority={index === priorityFigure}
              size={block.size ?? 'full'}
            />
          </BlockFrame>
        )
      }
      case 'callToAction': {
        const target = resolveTarget(block.link)

        if (!target) {
          return null
        }

        return (
          <BlockFrame block={block} key={key}>
            <CallToAction
              heading={block.heading}
              link={{ ...target, label: block.link.label }}
              text={block.text}
            />
          </BlockFrame>
        )
      }
      default:
        return null
    }
  })
}
