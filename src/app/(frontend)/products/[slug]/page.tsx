import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { IndexList } from '@/components/blocks/IndexList'
import { SiteShell } from '@/components/site/SiteShell'
import { getPublishedSiteData } from '@/lib/cms/data'
import { absoluteURL } from '@/lib/site-url'
import { products, imagePath, productPath } from '@/lib/products'
import { Gallery } from '../gallery'
import styles from '../product.module.css'

type Props = { params: Promise<{ slug: string }> }
export function generateStaticParams() {
  return products.map(({ slug }) => ({ slug }))
}
async function load(params: Props['params']) {
  const { slug } = await params
  const product = products.find((p) => p.slug === slug)
  if (!product) notFound()
  const slides = (product.images ?? [['preview.webp', product.name]]).map(([file, alt]) => ({
    src: imagePath(slug, file),
    alt,
  }))
  return { product, slides }
}
export async function generateMetadata({ params }: Props) {
  const { product: p, slides } = await load(params)
  const url = absoluteURL(productPath(p.slug))
  const title = p.name + ' · Stian Larsen'
  const description = [p.summary, p.tagline].filter(Boolean).join(' ')
  const image = { url: absoluteURL(slides[0].src), alt: slides[0].alt }
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: { title, url, description, images: [image] },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
  }
}
export default async function Product({ params }: Props) {
  const { product: p, slides } = await load(params)
  const site = await getPublishedSiteData()
  if (!site) notFound()
  return (
    <SiteShell productDetail navigation={site.navigation} settings={site.settings}>
      {p.applicationCategory && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'SoftwareApplication',
              name: p.name,
              description: p.summary,
              applicationCategory: p.applicationCategory,
              operatingSystem: p.platform,
              downloadUrl: p.download,
              url: p.url,
              mainEntityOfPage: absoluteURL(productPath(p.slug)),
              author: {
                '@type': 'Person',
                name: site.settings.identity?.name ?? site.settings.siteName,
                url: absoluteURL('/'),
              },
              image: absoluteURL(slides[0].src),
              screenshot: slides.map(({ src }) => absoluteURL(src)),
            }).replace(/</g, '\\u003c'),
          }}
        />
      )}
      <article className={styles.layout}>
        <header className={styles.identity}>
          {p.images && (
            <Image
              className={p.group === 'Web apps' ? styles.webLogo : undefined}
              src={imagePath(p.slug, 'icon.png')}
              alt=""
              width={140}
              height={140}
            />
          )}
          <h1>{p.name}</h1>
          <p>{p.tagline ?? p.summary}</p>
          <a className={styles.cta} href={p.download ?? p.url}>
            {p.action ?? (p.download ? 'Download for Mac' : 'Visit website')}{' '}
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
              <dd>{p.platform ?? p.group}</dd>
            </div>
            {p.spec && (
              <div>
                <dt>{p.spec[0]}</dt>
                <dd>{p.spec[1]}</dd>
              </div>
            )}
          </dl>
          {p.download && <a href={p.url}>Product website ↗</a>}
        </header>
        <div className={styles.story}>
          <Gallery
            key={p.slug}
            slides={slides}
            demo={p.demo && { src: imagePath(p.slug, p.demo[0]), alt: p.demo[1] }}
          />
          {p.note && <p className={styles.caption}>{p.note}</p>}
          <section>
            <h2>Why I built it</h2>
            <p>{p.purpose}</p>
          </section>
          <section>
            <h2>Under the hood</h2>
            <p>{p.detail}</p>
          </section>
          {p.packages && (
            <IndexList
              heading="Developer tools"
              description={p.toolsIntro}
              items={p.packages.map(({ title, description, url }) => ({
                id: title,
                title,
                description,
                href: url,
                external: true,
                meta: 'npm',
              }))}
            />
          )}
          {p.links && (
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
