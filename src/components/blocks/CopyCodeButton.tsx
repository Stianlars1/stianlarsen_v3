'use client'

import { useEffect, useRef, useState } from 'react'

type CopyStatus = 'copied' | 'error' | 'idle'

export function CopyCodeButton({ code }: { code: string }) {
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

      await navigator.clipboard.writeText(code)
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
      ? 'Code copied'
      : status === 'error'
        ? 'Copy failed. Try copying the code again'
        : 'Copy code'

  return (
    <button aria-label={accessibleLabel} className="code-copy" onClick={handleCopy} type="button">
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
          <rect height="10" rx="2" width="10" x="7" y="3" />
          <path d="M13 17H5a2 2 0 0 1-2-2V7" />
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
          ? 'Code copied to the clipboard.'
          : status === 'error'
            ? 'The code could not be copied.'
            : ''}
      </span>
    </button>
  )
}
