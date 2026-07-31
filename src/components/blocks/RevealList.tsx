'use client'

import { useId, useState } from 'react'

import { IndexRow, type IndexListItem } from '@/components/blocks/IndexRow'

type RevealListProps = {
  initialVisible: number
  items: IndexListItem[]
  showAllLabel: string
  showLessLabel: string
}

export function RevealList({
  initialVisible,
  items,
  showAllLabel,
  showLessLabel,
}: RevealListProps) {
  const [expanded, setExpanded] = useState(false)
  const listId = useId()
  const visible = expanded ? items : items.slice(0, initialVisible)

  return (
    <>
      <ul className="index-list" id={listId}>
        {visible.map((item) => (
          <IndexRow item={item} key={item.id} />
        ))}
      </ul>
      <button
        aria-controls={listId}
        aria-expanded={expanded}
        className="reveal-button"
        onClick={() => setExpanded((current) => !current)}
        type="button"
      >
        {expanded ? showLessLabel : `${showAllLabel} (${items.length})`}
      </button>
    </>
  )
}
