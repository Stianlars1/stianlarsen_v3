import { BlockImage } from '@/components/blocks/BlockImage'
import { resolveThemedImage } from '@/lib/cms/themed-image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ResourceList } from '@/components/blocks/ResourceList'
import { SiteShell } from '@/components/site/SiteShell'
import { getCatalog, getPublishedSiteData } from '@/lib/cms/data'
import { absoluteURL } from '@/lib/site-url'
import { productPath, projectID, slide } from '@/lib/catalog'
import { Gallery } from '../gallery'
import styles from '../product.module.css'

type Props = { params: Promise<{ slug: string }> }
export async function generateStaticParams() {
  return (await getCatalog()).projects.map(({ slug }) => ({ slug }))
}
async function load(params: Props['params']) {
  const { slug } = await params
  const [{ projects, resources }, site] = await Promise.all([
    getCatalog(),
    getPublishedSiteData('products'),
  ])
  const product = projects.find((p) => p.slug === slug)
  if (!product || !site) notFound()
  const slides = product.gallery.map((g) => slide(g.image)).filter((s) => s !== null)
  const related = resources.filter((r) => projectID(r) === product.id)
  const logo = resolveThemedImage(product.logo ?? {})
  return { product, slides, site, related, logo }
}
export async function generateMetadata({ params }: Props) {
  const { product: p, slides, site } = await load(params)
  const url = absoluteURL(productPath(p.slug))
  const title = p.meta?.title || p.name + ' · ' + site.settings.siteName
  const description = p.meta?.description || [p.summary, p.tagline].filter(Boolean).join(' ')
  const cover = slide(p.meta?.image) ?? slides[0]
  const images = cover ? [{ url: absoluteURL(cover.src), alt: cover.alt }] : []
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: { title, url, description, images },
    twitter: { card: 'summary_large_image', title, description, images },
  }
}
export default async function Product({ params }: Props) {
  const { product: p, slides, site, related, logo } = await load(params)
  const demo = slide(p.demo)
  return (
    <SiteShell productDetail navigation={site.navigation} settings={site.settings}>
      {p.meta?.applicationCategory && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'SoftwareApplication',
              name: p.name,
              description: p.summary,
              applicationCategory: p.meta?.applicationCategory,
              operatingSystem: p.platform,
              downloadUrl: p.download,
              url: p.url,
              mainEntityOfPage: absoluteURL(productPath(p.slug)),
              author: {
                '@type': 'Person',
                name: site.settings.identity?.name ?? site.settings.siteName,
                url: absoluteURL('/'),
              },
              image: slide(p.meta.image)?.src ?? slides[0]?.src,
              screenshot: slides.map(({ src }) => absoluteURL(src)),
            }).replace(/</g, '\\u003c'),
          }}
        />
      )}
      <article className={styles.layout}>
        <header className={styles.identity}>
          {logo && (
            <div
              className={[
                'themed-media',
                styles.logo,
                p.category !== 'Mac apps' ? styles.webLogo : '',
              ].join(' ')}
            >
              <BlockImage image={logo} size={140} />
            </div>
          )}
          <h1>{p.name}</h1>
          <p>{p.tagline ?? p.summary}</p>
          <a className={styles.cta} href={p.download ?? p.url}>
            {p.action ??
              (p.download
                ? p.category === 'Mac apps'
                  ? 'Download for Mac'
                  : 'Download'
                : 'Visit website')}{' '}
            <span aria-hidden>↗</span>
          </a>
          <dl>
            {p.price && (
              <div>
                <dt>Price</dt>
                <dd>{p.price}</dd>
              </div>
            )}
            <div>
              <dt>{p.platform ? 'Platform' : 'Category'}</dt>
              <dd>{p.platform ?? p.category}</dd>
            </div>
            {p.spec?.label && p.spec.value && (
              <div>
                <dt>{p.spec.label}</dt>
                <dd>{p.spec.value}</dd>
              </div>
            )}
          </dl>
          {p.download && <a href={p.url}>Product website ↗</a>}
        </header>
        <div className={styles.story}>
          {slides.length > 0 && <Gallery key={p.slug} slides={slides} demo={demo ?? undefined} />}
          {p.note && <p className={styles.caption}>{p.note}</p>}
          <section>
            <h2>Why I built it</h2>
            <p>{p.purpose}</p>
          </section>
          <section>
            <h2>Under the hood</h2>
            <p>{p.detail}</p>
          </section>
          {related.length > 0 && (
            <ResourceList heading="Developer tools" description={p.toolsIntro} items={related} />
          )}
          {!!p.links?.length && (
            <nav aria-label={`${p.name} links`} className={styles.links}>
              {p.links.map(({ label, url }) => (
                <a href={url} key={url}>
                  {label}
                </a>
              ))}
            </nav>
          )}
          <Link href="/products">← All products</Link>
        </div>
      </article>
    </SiteShell>
  )
}
