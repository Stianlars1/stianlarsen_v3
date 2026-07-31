import Image from 'next/image'

type FigureImage = {
  alt: string
  height: number
  url: string
  width: number
}

type FigureProps = {
  caption?: string | null
  image: FigureImage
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
            className="only-light"
            height={image.height}
            src={image.url}
            width={image.width}
          />
          <Image
            alt=""
            aria-hidden="true"
            className="only-dark"
            height={imageDark.height}
            src={imageDark.url}
            width={imageDark.width}
          />
        </span>
      ) : (
        <Image alt={image.alt} height={image.height} src={image.url} width={image.width} />
      )}
      {caption ? <figcaption>{caption}</figcaption> : null}
    </figure>
  )
}
