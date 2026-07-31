import Image from 'next/image'

type Variant = {
  alt: string
  invert: boolean
  url: string
}

export type ThemedImage = {
  light: Variant
  /* Null when dark theme shows the light variant unchanged — then a single
     <img> is enough and no pair is rendered. */
  dark: Variant | null
}

const classNames = (...values: (false | string | undefined)[]) =>
  values.filter(Boolean).join(' ') || undefined

/* For code-owned pages (design previews). CMS pages build the same shape in
   BlockRenderer from the logo fields. */
export const themedImage = (
  alt: string,
  url: string,
  options: { darkUrl?: string; invertDark?: boolean; invertLight?: boolean } = {},
): ThemedImage => {
  const invertLight = Boolean(options.invertLight)
  const invertDark = Boolean(options.invertDark)
  const darkUrl = options.darkUrl ?? url
  const differs = darkUrl !== url || invertDark !== invertLight

  return {
    dark: differs ? { alt: '', invert: invertDark, url: darkUrl } : null,
    light: { alt, invert: invertLight, url },
  }
}

export function BlockImage({ image, size }: { image: ThemedImage; size: number }) {
  if (!image.dark) {
    return (
      <Image
        alt={image.light.alt}
        className={classNames(image.light.invert && 'is-inverted')}
        height={size}
        src={image.light.url}
        width={size}
      />
    )
  }

  return (
    <>
      <Image
        alt={image.light.alt}
        className={classNames('only-light', image.light.invert && 'is-inverted')}
        height={size}
        src={image.light.url}
        width={size}
      />
      <Image
        alt=""
        aria-hidden="true"
        className={classNames('only-dark', image.dark.invert && 'is-inverted')}
        height={size}
        src={image.dark.url}
        width={size}
      />
    </>
  )
}
