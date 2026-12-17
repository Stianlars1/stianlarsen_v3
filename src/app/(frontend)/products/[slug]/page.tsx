import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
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
  return {
    title: { absolute: title },
    description: p.summary,
    alternates: { canonical: url },
    openGraph: { title, url, description: p.summary, images: [absoluteURL(slides[0].src)] },
  }
}
export default async function Product({ params }: Props) {
  const { product: p, slides } = await load(params)
  const site = await getPublishedSiteData()
  if (!site) notFound()
  return (
    <SiteShell productDetail navigation={site.navigation} settings={site.settings}>
      <article className={styles.layout}>
        <header className={styles.identity}>
          {p.images && (
            <Image src={imagePath(p.slug, 'icon.png')} alt="" width={140} height={140} />
          )}
          <h1>{p.name}</h1>
          <p>{p.summary}</p>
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
          <Gallery key={p.slug} slides={slides} />
          {p.note && <p className={styles.caption}>{p.note}</p>}
          <section>
            <h2>Why I built it</h2>
            <p>{p.purpose}</p>
          </section>
          <section>
            <h2>Under the hood</h2>
            <p>{p.detail}</p>
          </section>
          <Link href="/products">← All products</Link>
        </div>
      </article>
    </SiteShell>
  )
}
