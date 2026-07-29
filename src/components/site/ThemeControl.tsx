'use client'

import { useCallback, useEffect, useRef } from 'react'
import type { FormEvent } from 'react'

type Theme = 'dark' | 'light' | 'system'
const THEME_CHANGE_EVENT = 'portfolio-theme-change'

const applyTheme = (theme: Theme) => {
  const resolved =
    theme === 'system'
      ? window.matchMedia('(prefers-color-scheme: dark)').matches
        ? 'dark'
        : 'light'
      : theme

  document.documentElement.dataset.theme = resolved
  document.documentElement.style.colorScheme = resolved
}

export function ThemeControl({ defaultTheme = 'system' }: { defaultTheme?: Theme }) {
  const controlRef = useRef<HTMLLabelElement>(null)
  const selectRef = useRef<HTMLSelectElement>(null)
  const syncControl = useCallback((theme: Theme) => {
    if (selectRef.current) {
      selectRef.current.value = theme
    }
    if (controlRef.current) {
      controlRef.current.dataset.themeSelection = theme
    }
  }, [])

  const onThemeChange = (event: FormEvent<HTMLSelectElement>) => {
    const nextTheme = event.currentTarget.value as Theme
    window.localStorage.setItem('portfolio-theme', nextTheme)
    syncControl(nextTheme)
    applyTheme(nextTheme)
    window.dispatchEvent(new CustomEvent<Theme>(THEME_CHANGE_EVENT, { detail: nextTheme }))
  }

  useEffect(() => {
    const savedTheme = window.localStorage.getItem('portfolio-theme') as Theme | null
    const initialTheme =
      savedTheme === 'dark' || savedTheme === 'light' || savedTheme === 'system'
        ? savedTheme
        : defaultTheme

    syncControl(initialTheme)
    applyTheme(initialTheme)

    const media = window.matchMedia('(prefers-color-scheme: dark)')
    const onControlChange = (event: Event) => {
      if (event instanceof CustomEvent) {
        syncControl(event.detail as Theme)
      }
    }
    const onSystemChange = () => {
      if ((window.localStorage.getItem('portfolio-theme') || defaultTheme) === 'system') {
        applyTheme('system')
      }
    }

    media.addEventListener('change', onSystemChange)
    window.addEventListener(THEME_CHANGE_EVENT, onControlChange)
    return () => {
      media.removeEventListener('change', onSystemChange)
      window.removeEventListener(THEME_CHANGE_EVENT, onControlChange)
    }
  }, [defaultTheme, syncControl])

  return (
    <label className="theme-control" data-theme-selection={defaultTheme} ref={controlRef}>
      <span className="sr-only">Color theme</span>
      <span aria-hidden="true" className="theme-control-icon">
        <svg fill="none" viewBox="0 0 16 16">
          <circle cx="8" cy="8" r="3.25" />
          <path d="M8 1.75v1.5M8 12.75v1.5M1.75 8h1.5M12.75 8h1.5M3.58 3.58l1.06 1.06M11.36 11.36l1.06 1.06M12.42 3.58l-1.06 1.06M4.64 11.36l-1.06 1.06" />
        </svg>
      </span>
      <select
        aria-label="Color theme"
        defaultValue={defaultTheme}
        onChange={onThemeChange}
        ref={selectRef}
      >
        <option value="system">System</option>
        <option value="light">Light</option>
        <option value="dark">Dark</option>
      </select>
    </label>
  )
}
