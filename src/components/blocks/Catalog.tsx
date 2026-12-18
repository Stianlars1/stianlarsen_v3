import Link from 'next/link'
import { getCatalog } from '@/lib/cms/data'
import { resolveThemedImage } from '@/lib/cms/themed-image'
import { projectID, productPath } from '@/lib/catalog'
import type { CatalogBlock, Project } from '@/payload-types'
import { Cards } from './Cards'
import { IndexList } from './IndexList'
import { ProductFilters } from './ProductFilters'
import { ResourceList, resourceRow } from './ResourceList'

function productRow(p: Project) {
  return {
    id: String(p.id),
    title: p.name,
    description: p.summary,
    internal: true,
    href: productPath(p.slug),
    image: resolveThemedImage(p.logo ?? {}),
  }
}

export async function Catalog({ block }: { block: CatalogBlock }) {
  const { projects, resources } = await getCatalog()
  const { source, heading, limit, moreLabel } = block
  if (source === 'projects') {
    const categories: Project['category'][] = ['Mac apps', 'Web apps', 'Developer tools']
    const groups = categories
      .map((category) => ({
        category,
        items: projects.filter((p) => p.category === category).map(productRow),
      }))
      .filter((group) => group.items.length)
    return (
      <div className="section">
        {heading && <h2>{heading}</h2>}
        <ProductFilters groups={groups} />
      </div>
    )
  }
  if (source === 'resources') {
    const standalone = resources.filter(
      (r) => !r.openSource && !projects.some((p) => p.id === projectID(r)),
    )
    const openSource = resources.filter((r) => r.openSource)
    return (
      <div className="catalog-sections">
        {heading && <h2>{heading}</h2>}
        {standalone.map((r) => (
          <IndexList
            key={r.id}
            anchor={r.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}
            heading={r.title}
            description={r.description}
            command={r.command}
            items={[
              { ...resourceRow(r), title: r.linkLabel || r.kind, description: null, command: null },
              ...(r.links ?? []).map((l) => ({
                id: String(l.id),
                title: l.label,
                href: l.url,
                external: true,
                meta: 'Guide',
              })),
            ]}
          />
        ))}
        {projects.map((p) => {
          const items = resources.filter((r) => !r.openSource && projectID(r) === p.id)
          if (!items.length) return null
          return (
            <ResourceList
              key={p.id}
              anchor={p.slug}
              heading={p.name + ' developer tools'}
              description={p.toolsIntro}
              items={items}
            />
          )
        })}
        {openSource.length > 0 && (
          <ResourceList heading="Open source" anchor="open-source" items={openSource} />
        )}
      </div>
    )
  }
  const showProducts = source === 'featuredProjects'
  const total = showProducts ? projects.length : resources.length
  return (
    <div className="section">
      {showProducts ? (
        <Cards
          heading={heading}
          items={projects
            .filter((p) => p.featured)
            .slice(0, limit ?? 4)
            .map(productRow)}
        />
      ) : (
        <IndexList
          heading={heading}
          items={resources
            .filter((r) => r.featured)
            .slice(0, limit ?? 3)
            .map((r) => ({ ...resourceRow(r), command: null, description: null, image: null }))}
        />
      )}
      {moreLabel && (
        <Link className="catalog-more" href={showProducts ? '/products' : '/resources'}>
          {moreLabel.replace('{count}', String(total))} <span aria-hidden>→</span>
        </Link>
      )}
    </div>
  )
}
