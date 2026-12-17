import { IndexList } from '@/components/blocks/IndexList'
import { PageHeader } from '@/components/blocks/PageHeader'
import { SiteShell } from '@/components/site/SiteShell'
import { getPublishedSiteData } from '@/lib/cms/data'
import { products, productPath, imagePath } from '@/lib/products'
import { notFound } from 'next/navigation'

export const metadata = {
  title: 'Products',
  description: 'Mac apps, web apps and developer tools by Stian Larsen.',
  alternates: { canonical: '/products' },
}
export default async function Products() {
  const site = await getPublishedSiteData()
  if (!site) notFound()
  return (
    <SiteShell navigation={site.navigation} settings={site.settings}>
      <PageHeader
        title="Products"
        description="Mac apps, web apps and developer tools I build through Larsen Utvikling."
      />
      {Array.from(new Set(products.map((p) => p.group))).map((group) => (
        <IndexList
          key={group}
          heading={group}
          items={products
            .filter((p) => p.group === group)
            .map((p) => ({
              title: p.name,
              description: p.summary,
              href: productPath(p.slug),
              id: p.slug,
              internal: true,
              image: p.images
                ? {
                    light: { url: imagePath(p.slug, 'icon.png'), alt: '', invert: false },
                    dark: null,
                  }
                : null,
            }))}
        />
      ))}
    </SiteShell>
  )
}
