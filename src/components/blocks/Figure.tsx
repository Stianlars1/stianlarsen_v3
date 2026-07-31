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
  size?: 'full' | 'small'
}

export function Figure({ caption, image, imageDark, size = 'full' }: FigureProps) {
  return (
    <figure className={`figure${size === 'small' ? ' figure--small' : ''}`}>
      {imageDark ? (
        <span className="themed-media">
          <Image
            alt={image.alt}
            className={`only-light${image.invert ? ' is-inverted' : ''}`}
            height={image.height}
            src={image.url}
            width={image.width}
          />
          <Image
            alt=""
            aria-hidden="true"
            className={`only-dark${imageDark.invert ? ' is-inverted' : ''}`}
            height={imageDark.height}
            src={imageDark.url}
            width={imageDark.width}
          />
        </span>
      ) : (
        <Image
          alt={image.alt}
          className={image.invert ? 'is-inverted' : undefined}
          height={image.height}
          src={image.url}
          width={image.width}
        />
      )}
      {caption ? <figcaption>{caption}</figcaption> : null}
    </figure>
  )
}
