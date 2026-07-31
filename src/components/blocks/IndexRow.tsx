import Image from 'next/image'
import type { ReactNode } from 'react'

import { CommandChip } from '@/components/blocks/CommandChip'

export type IndexListItem = {
  id: string
  title: string
  description?: string | null
  meta?: string | null
  href?: string | null
  external?: boolean
  command?: string | null
  image?: { alt: string; url: string } | null
  imageDark?: { alt: string; url: string } | null
}

function Thumb({ image, imageDark }: Pick<IndexListItem, 'image' | 'imageDark'>) {
  if (!image) {
    return null
  }

  if (!imageDark) {
    return (
      <span className="index-row-thumb">
        <Image alt={image.alt} height={40} src={image.url} width={40} />
      </span>
    )
  }

  return (
    <span className="index-row-thumb themed-media">
      <Image alt={image.alt} className="only-light" height={40} src={image.url} width={40} />
      <Image
        alt=""
        aria-hidden="true"
        className="only-dark"
        height={40}
        src={imageDark.url}
        width={40}
      />
    </span>
  )
}

export function IndexRow({ item }: { item: IndexListItem }) {
  const rowClass = `index-row${item.description ? ' index-row--stacked' : ''}`

  const content: ReactNode = (
    <>
      <Thumb image={item.image} imageDark={item.imageDark} />
      <span className="index-row-text">
        <span className="index-row-title">{item.title}</span>
        {item.description ? <span className="index-row-desc">{item.description}</span> : null}
      </span>
      {item.meta ? (
        <span className="index-row-meta">
          {item.meta}
          {item.external ? (
            <span aria-hidden="true" className="row-arrow">
              ↗
            </span>
          ) : null}
        </span>
      ) : null}
    </>
  )

  return (
    <li className="index-item">
      {item.href ? (
        <a
          className={rowClass}
          href={item.href}
          {...(item.external ? { rel: 'noreferrer', target: '_blank' } : {})}
        >
          {content}
        </a>
      ) : (
        <div className={rowClass}>{content}</div>
      )}
      {item.command ? (
        <div className="index-item-command">
          <CommandChip command={item.command} label={item.title} />
        </div>
      ) : null}
    </li>
  )
}
