'use client'

import { useEffect, useRef, useState } from 'react'

type CopyStatus = 'copied' | 'error' | 'idle'

export function CopyCommandButton({ command, label }: { command: string; label: string }) {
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

  const scheduleReset = () => {
    if (resetTimer.current) {
      clearTimeout(resetTimer.current)
    }

    resetTimer.current = setTimeout(() => setStatus('idle'), 1800)
  }

  const handleCopy = async () => {
    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error('Clipboard API unavailable')
      }

      await navigator.clipboard.writeText(command)
      setStatus('copied')
    } catch {
      setStatus('error')
    }

    scheduleReset()
  }

  const visibleLabel = status === 'copied' ? 'Copied' : status === 'error' ? 'Try again' : 'Copy'
  const liveMessage =
    status === 'copied'
      ? 'Command copied to the clipboard.'
      : status === 'error'
        ? 'The command could not be copied.'
        : ''
  const accessibleLabel =
    status === 'copied'
      ? `${label} command copied`
      : status === 'error'
        ? `Copy failed. Try copying the ${label} command again`
        : `Copy ${label} command to clipboard`

  return (
    <button
      aria-label={accessibleLabel}
      className={`resource-copy-button resource-copy-${status}`}
      onClick={handleCopy}
      type="button"
    >
      <span className="resource-copy-icons">
        <svg
          aria-hidden="true"
          className="resource-copy-icon resource-copy-icon-default"
          data-visible={status !== 'copied'}
          fill="none"
          viewBox="0 0 20 20"
        >
          <rect height="10" rx="2" width="10" x="7" y="3" />
          <path d="M13 17H5a2 2 0 0 1-2-2V7" />
        </svg>
        <svg
          aria-hidden="true"
          className="resource-copy-icon resource-copy-icon-success"
          data-visible={status === 'copied'}
          fill="none"
          viewBox="0 0 20 20"
        >
          <path d="m4.5 10 3.5 3.5 7.5-8" />
        </svg>
      </span>
      <span aria-hidden="true" className="resource-copy-label">
        {visibleLabel}
      </span>
      <span aria-live="polite" className="sr-only" role="status">
        {liveMessage}
      </span>
    </button>
  )
}
