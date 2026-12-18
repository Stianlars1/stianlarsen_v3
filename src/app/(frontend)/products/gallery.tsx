'use client'
import Image from 'next/image'
import { useRef, useState } from 'react'
import styles from './product.module.css'

type Slide = { src: string; alt: string }

export function Gallery({ slides, demo }: { slides: Slide[]; demo?: Slide }) {
  const [index, setIndex] = useState(0)
  const video = useRef<HTMLVideoElement>(null)
  const playingDemo = demo && index === slides.length
  return (
    <div>
      <div className={demo ? styles.wideStage : styles.stage} aria-live="polite">
        {playingDemo ? (
          <video
            ref={video}
            src={demo.src}
            aria-label={demo.alt}
            controls
            autoPlay
            muted
            playsInline
          />
        ) : (
          <Image
            src={slides[index].src}
            alt={slides[index].alt}
            fill
            loading="eager"
            sizes="(max-width: 800px) 94vw, 600px"
          />
        )}
      </div>
      {(slides.length > 1 || demo) && (
        <div
          className={styles.strip}
          role="group"
          aria-label={demo ? 'Screenshots and demo' : 'Screenshots'}
        >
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
          {demo && (
            <button
              type="button"
              aria-label={`Play demo: ${demo.alt}`}
              aria-pressed={playingDemo}
              onClick={() => {
                if (video.current) {
                  video.current.currentTime = 0
                  void video.current.play()
                } else {
                  setIndex(slides.length)
                }
              }}
            >
              <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
                <path d="M5 3L15 9L5 15Z" fill="currentColor" />
              </svg>
              Demo
            </button>
          )}
        </div>
      )}
    </div>
  )
}
