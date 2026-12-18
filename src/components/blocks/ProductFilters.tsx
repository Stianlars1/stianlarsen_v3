'use client'

import { useState } from 'react'
import { IndexList, type IndexListItem } from './IndexList'
import type { Project } from '@/payload-types'

type Group = { category: Project['category']; items: IndexListItem[] }
export function ProductFilters({ groups }: { groups: Group[] }) {
  const [selected, setSelected] = useState<string>('All')
  const count = groups.reduce((n, g) => n + g.items.length, 0)
  const filters: [string, number][] = [
    ['All', count],
    ...groups.map((g) => [g.category, g.items.length] as [string, number]),
  ]
  return (
    <div className="catalog-sections">
      <div className="catalog-filters" role="group" aria-label="Filter products">
        {filters.map(([name, total]) => (
          <button
            key={name}
            type="button"
            aria-pressed={selected === name}
            onClick={() => setSelected(name)}
          >
            {name} <span>{total}</span>
          </button>
        ))}
      </div>
      {groups
        .filter((g) => selected === 'All' || g.category === selected)
        .map((g) => (
          <IndexList key={g.category} heading={g.category} items={g.items} />
        ))}
    </div>
  )
}
