import { BlockImage, type ThemedImage } from '@/components/blocks/BlockImage'

export type CardItem = {
  id: string
  title: string
  description?: string | null
  href: string
  external?: boolean
  image?: ThemedImage | null
}

type CardsProps = {
  anchor?: string | null
  heading?: string | null
  items: CardItem[]
}

export function Cards({ anchor, heading, items }: CardsProps) {
  return (
    <section className="section section--cards" id={anchor ?? undefined}>
      {heading ? <h2>{heading}</h2> : null}
      <ul className="cards">
        {items.map((item) => (
          <li key={item.id}>
            <a
              className="card"
              href={item.href}
              {...(item.external ? { rel: 'noreferrer', target: '_blank' } : {})}
            >
              {item.image ? (
                <span className={`card-mark${item.image.dark ? ' themed-media' : ''}`}>
                  <BlockImage image={item.image} size={32} />
                </span>
              ) : null}
              <span className="card-text">
                <span className="card-title">{item.title}</span>
                {item.description ? <span className="card-desc">{item.description}</span> : null}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}
