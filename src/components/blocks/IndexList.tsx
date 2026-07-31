import { CommandChip } from '@/components/blocks/CommandChip'
import { IndexRow, type IndexListItem } from '@/components/blocks/IndexRow'
import { RevealList } from '@/components/blocks/RevealList'

export type { IndexListItem }

type IndexListProps = {
  anchor?: string | null
  command?: string | null
  description?: string | null
  heading?: string | null
  initialVisible?: number | null
  items: IndexListItem[]
  showAllLabel?: string | null
  showLessLabel?: string | null
}

export function IndexList({
  anchor,
  command,
  description,
  heading,
  initialVisible,
  items,
  showAllLabel,
  showLessLabel,
}: IndexListProps) {
  const collapsible =
    typeof initialVisible === 'number' && initialVisible > 0 && items.length > initialVisible

  return (
    <section className="section" id={anchor ?? undefined}>
      {heading ? <h2>{heading}</h2> : null}
      {description ? <p>{description}</p> : null}
      {command ? <CommandChip command={command} label={heading ?? 'this'} /> : null}
      {collapsible ? (
        <RevealList
          initialVisible={initialVisible}
          items={items}
          showAllLabel={showAllLabel ?? 'Show all'}
          showLessLabel={showLessLabel ?? 'Show less'}
        />
      ) : (
        <ul className="index-list">
          {items.map((item) => (
            <IndexRow item={item} key={item.id} />
          ))}
        </ul>
      )}
    </section>
  )
}
