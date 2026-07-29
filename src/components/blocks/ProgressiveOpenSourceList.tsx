'use client'

import { useState } from 'react'

import { CMSLink } from '@/components/site/CMSLink'

import type { BlockOf } from './types'

type OpenSourceItem = NonNullable<BlockOf<'openSourceProjects'>['items']>[number]

function PackageIcon() {
  return (
    <span aria-hidden="true" className="package-icon">
      <svg fill="none" viewBox="0 0 20 20">
        <path d="m7 6-4 4 4 4M13 6l4 4-4 4M11.5 3.5l-3 13" />
      </svg>
    </span>
  )
}

function OpenSourceItemRow({
  item,
  revealed = false,
}: {
  item: OpenSourceItem
  revealed?: boolean
}) {
  return (
    <li className={`open-source-row ${revealed ? 'open-source-row-revealed' : ''}`}>
      <PackageIcon />
      <div className="open-source-copy">
        <div className="open-source-heading">
          <h3>{item.name}</h3>
          {item.links?.length ? (
            <div className="row-actions">
              {item.links.map((link) => (
                <CMSLink
                  href={link.url}
                  key={link.id ?? link.url}
                  newTab={Boolean(link.newTab)}
                  showExternalIndicator
                >
                  {link.label}
                </CMSLink>
              ))}
            </div>
          ) : null}
        </div>
        {item.summary ? <p>{item.summary}</p> : null}
      </div>
    </li>
  )
}

export function ProgressiveOpenSourceList({
  initialVisible,
  items,
  showAllLabel,
  showLessLabel,
}: {
  initialVisible: number
  items: OpenSourceItem[]
  showAllLabel: string
  showLessLabel: string
}) {
  const [expanded, setExpanded] = useState(false)
  const visibleItems = expanded ? items : items.slice(0, initialVisible)
  const canExpand = items.length > initialVisible

  return (
    <>
      <ul className="open-source-list">
        {visibleItems.map((item, index) => (
          <OpenSourceItemRow
            item={item}
            key={item.id ?? item.name}
            revealed={expanded && index >= initialVisible}
          />
        ))}
      </ul>
      {canExpand ? (
        <button
          aria-expanded={expanded}
          className="open-source-toggle"
          onClick={() => setExpanded((value) => !value)}
          type="button"
        >
          <span>{expanded ? showLessLabel : `${showAllLabel} (${items.length})`}</span>
          <svg aria-hidden="true" fill="none" viewBox="0 0 16 16">
            <path d="m4.5 6.25 3.5 3.5 3.5-3.5" />
          </svg>
        </button>
      ) : null}
    </>
  )
}
