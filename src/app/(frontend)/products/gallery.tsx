'use client'
import Image from 'next/image'
import { useState } from 'react'
import styles from './product.module.css'

export function Gallery({ slides }: { slides: { src: string; alt: string }[] }) {
  const [index, setIndex] = useState(0)
  return (
    <div>
      <div className={styles.stage} aria-live="polite">
        <Image
          {...slides[index]}
          alt={slides[index].alt}
          fill
          loading="eager"
          sizes="(max-width: 720px) 94vw, 600px"
        />
      </div>
      {slides.length > 1 && (
        <div className={styles.strip} role="group" aria-label="Screenshots">
          {slides.map(({ src, alt }, i) => (
            <button
              key={src}
              type="button"
              aria-label={alt}
              aria-pressed={i === index}
              onClick={() => setIndex(i)}
            >
              <Image src={src} alt="" fill sizes="120px" />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
