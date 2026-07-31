'use client'

import { useEffect, useRef, useState } from 'react'

type CopyStatus = 'copied' | 'error' | 'idle'

export function CopyLinkButton() {
  const [status, setStatus] = useState<CopyStatus>('idle')
  const resetTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(
    () => () => {
      if (resetTimer.current) {
        clearTimeout(resetTimer.current)
      }
    },
    [],
  )

  const handleCopy = async () => {
    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error('Clipboard API unavailable')
      }

      await navigator.clipboard.writeText(window.location.href)
      setStatus('copied')
    } catch {
      setStatus('error')
    }

    if (resetTimer.current) {
      clearTimeout(resetTimer.current)
    }

    resetTimer.current = setTimeout(() => setStatus('idle'), 1800)
  }

  const accessibleLabel =
    status === 'copied'
      ? 'Link copied'
      : status === 'error'
        ? 'Copy failed. Try copying the link again'
        : 'Copy link to clipboard'

  return (
    <button
      aria-label={accessibleLabel}
      className="chrome-button"
      onClick={handleCopy}
      type="button"
    >
      <span className="icon-swap">
        <svg
          aria-hidden="true"
          data-visible={status !== 'copied'}
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          viewBox="0 0 20 20"
        >
          <path d="M8.5 11.5a3.5 3.5 0 0 0 5 0l2.5-2.5a3.54 3.54 0 0 0-5-5l-1.2 1.2" />
          <path d="M11.5 8.5a3.5 3.5 0 0 0-5 0L4 11a3.54 3.54 0 0 0 5 5l1.2-1.2" />
        </svg>
        <svg
          aria-hidden="true"
          data-visible={status === 'copied'}
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          viewBox="0 0 20 20"
        >
          <path d="m4.5 10 3.5 3.5 7.5-8" />
        </svg>
      </span>
      <span aria-live="polite" className="sr-only" role="status">
        {status === 'copied'
          ? 'Link copied to the clipboard.'
          : status === 'error'
            ? 'The link could not be copied.'
            : ''}
      </span>
    </button>
  )
}
