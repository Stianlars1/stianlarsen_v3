import type { ReactNode } from 'react'

import { BlockImage, type ThemedImage } from '@/components/blocks/BlockImage'
import { CommandChip } from '@/components/blocks/CommandChip'

export type IndexListItem = {
  id: string
  title: string
  description?: string | null
  meta?: string | null
  href?: string | null
  external?: boolean
  command?: string | null
  image?: ThemedImage | null
}

export function IndexRow({ item }: { item: IndexListItem }) {
  const rowClass = `index-row${item.description ? ' index-row--stacked' : ''}`

  const content: ReactNode = (
    <>
      {item.image ? (
        <span className={`index-row-thumb${item.image.dark ? ' themed-media' : ''}`}>
          <BlockImage image={item.image} size={40} />
        </span>
      ) : null}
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
