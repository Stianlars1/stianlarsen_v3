'use client'

import { useEffect, useRef } from 'react'
import type { FormEvent } from 'react'

type Theme = 'dark' | 'light' | 'system'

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
  const selectRef = useRef<HTMLSelectElement>(null)
  const onThemeChange = (event: FormEvent<HTMLSelectElement>) => {
    const nextTheme = event.currentTarget.value as Theme
    window.localStorage.setItem('portfolio-theme', nextTheme)
    applyTheme(nextTheme)
  }

  useEffect(() => {
    const savedTheme = window.localStorage.getItem('portfolio-theme') as Theme | null
    const initialTheme =
      savedTheme === 'dark' || savedTheme === 'light' || savedTheme === 'system'
        ? savedTheme
        : defaultTheme

    if (selectRef.current) {
      selectRef.current.value = initialTheme
    }
    applyTheme(initialTheme)

    const media = window.matchMedia('(prefers-color-scheme: dark)')
    const onSystemChange = () => {
      if ((window.localStorage.getItem('portfolio-theme') || defaultTheme) === 'system') {
        applyTheme('system')
      }
    }

    media.addEventListener('change', onSystemChange)
    return () => media.removeEventListener('change', onSystemChange)
  }, [defaultTheme])

  return (
    <label className="theme-control">
      <span className="sr-only">Color theme</span>
      <select
        aria-label="Color theme"
        defaultValue={defaultTheme}
        onChange={onThemeChange}
        onInput={onThemeChange}
        ref={selectRef}
      >
        <option value="system">System</option>
        <option value="light">Light</option>
        <option value="dark">Dark</option>
      </select>
    </label>
  )
}
