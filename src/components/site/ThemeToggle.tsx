'use client'

import { useEffect, useSyncExternalStore } from 'react'

const STORAGE_KEY = 'portfolio-theme'

type Preference = 'dark' | 'light' | 'system'

const CYCLE: Record<Preference, Preference> = {
  dark: 'system',
  light: 'dark',
  system: 'light',
}

function subscribe(onChange: () => void) {
  const media = window.matchMedia('(prefers-color-scheme: dark)')
  window.addEventListener('storage', onChange)
  window.addEventListener('theme-preference', onChange)
  media.addEventListener('change', onChange)

  return () => {
    window.removeEventListener('storage', onChange)
    window.removeEventListener('theme-preference', onChange)
    media.removeEventListener('change', onChange)
  }
}

function getSnapshot(): string {
  const stored = window.localStorage.getItem(STORAGE_KEY)
  const preference: Preference =
    stored === 'dark' || stored === 'light' || stored === 'system'
      ? stored
      : 'system'
  const resolved =
    preference === 'system'
      ? window.matchMedia('(prefers-color-scheme: dark)').matches
        ? 'dark'
        : 'light'
      : preference

  return `${preference}:${resolved}`
}

function getServerSnapshot(): string {
  return 'system:light'
}

function PreferenceIcon({ preference }: { preference: Preference }) {
  if (preference === 'light') {
    return (
      <svg
        aria-hidden="true"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
        viewBox="0 0 20 20"
      >
        <circle cx="10" cy="10" r="3.5" />
        <path d="M10 2v2M10 16v2M2 10h2M16 10h2M4.3 4.3l1.4 1.4M14.3 14.3l1.4 1.4M15.7 4.3l-1.4 1.4M5.7 14.3l-1.4 1.4" />
      </svg>
    )
  }

  if (preference === 'dark') {
    return (
      <svg
        aria-hidden="true"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
        viewBox="0 0 20 20"
      >
        <path d="M16.5 11.5A6.5 6.5 0 0 1 8.5 3.5a6.5 6.5 0 1 0 8 8Z" />
      </svg>
    )
  }

  return (
    <svg
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
      viewBox="0 0 20 20"
    >
      <rect height="10" rx="1.5" width="14" x="3" y="3.5" />
      <path d="M8 17h4M10 13.5V17" />
    </svg>
  )
}

export function ThemeToggle() {
  const snapshot = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
  const [preference, resolved] = snapshot.split(':') as [Preference, 'dark' | 'light']

  useEffect(() => {
    document.documentElement.dataset.theme = resolved
    document.documentElement.style.colorScheme = resolved
  }, [resolved])

  const next = CYCLE[preference]

  const setPreference = () => {
    window.localStorage.setItem(STORAGE_KEY, next)
    window.dispatchEvent(new Event('theme-preference'))
  }

  return (
    <button
      aria-label={`Theme: ${preference}. Switch to ${next}.`}
      className="chrome-button"
      onClick={setPreference}
      type="button"
    >
      <PreferenceIcon preference={preference} />
    </button>
  )
}
