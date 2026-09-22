import Image from 'next/image'

export type FigureImage = {
  alt: string
  height: number
  invert?: boolean
  url: string
  width: number
}

type FigureProps = {
  caption?: string | null
  image: FigureImage
  /* Only set when dark theme differs from light — same rule as BlockImage, so
     an unthemed figure stays a single <img>. */
  imageDark?: FigureImage | null
  /* Near the top of the page, where it is likely the largest paint. */
  priority?: boolean
  size?: 'full' | 'small'
}

/* Rendered width, so the browser picks a srcset candidate for the column rather
   than for the viewport or the file's intrinsic size: the page column is 660px
   inside 24px gutters, and a small figure caps at 320px. */
const SIZES = {
  full: '(max-width: 708px) calc(100vw - 48px), 660px',
  small: '(max-width: 368px) calc(100vw - 48px), 320px',
}

export function Figure({
  caption,
  image,
  imageDark,
  priority = false,
  size = 'full',
}: FigureProps) {
  const sizes = SIZES[size]

  return (
    <figure className={`figure${size === 'small' ? ' figure--small' : ''}`}>
      {imageDark ? (
        /* A light/dark pair stays lazy even with priority: eager would fetch
           both, while lazy skips the twin hidden by display: none. */
        <span className="themed-media">
          <Image
            alt={image.alt}
            className={`only-light${image.invert ? ' is-inverted' : ''}`}
            fetchPriority={priority ? 'high' : undefined}
            height={image.height}
            sizes={sizes}
            src={image.url}
            width={image.width}
          />
          <Image
            alt=""
            aria-hidden="true"
            className={`only-dark${imageDark.invert ? ' is-inverted' : ''}`}
            fetchPriority={priority ? 'high' : undefined}
            height={imageDark.height}
            sizes={sizes}
            src={imageDark.url}
            width={imageDark.width}
          />
        </span>
      ) : (
        <Image
          alt={image.alt}
          className={image.invert ? 'is-inverted' : undefined}
          fetchPriority={priority ? 'high' : undefined}
          height={image.height}
          loading={priority ? 'eager' : undefined}
          sizes={sizes}
          src={image.url}
          width={image.width}
        />
      )}
      {caption ? <figcaption>{caption}</figcaption> : null}
    </figure>
  )
}
