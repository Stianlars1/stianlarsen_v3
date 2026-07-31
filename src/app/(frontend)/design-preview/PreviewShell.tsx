import type { ReactNode } from 'react'

import { PageChrome } from '@/components/site/PageChrome'
import { SiteFooter } from '@/components/site/SiteFooter'
import { ThemeScript } from '@/components/site/ThemeScript'

const previewLinks = [
  { href: '/design-preview/home', label: 'Home' },
  { href: '/design-preview', label: 'Work' },
  { href: '/design-preview/resources', label: 'Resources' },
  { href: '/design-preview/about', label: 'About' },
  { href: '/design-preview/article', label: 'Article' },
]

export function PreviewShell({
  children,
  variant = 'subpage',
}: {
  children: ReactNode
  variant?: 'home' | 'subpage'
}) {
  return (
    <>
      <ThemeScript defaultTheme="system" />
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <div className="page">
        <PageChrome
          backHref="/design-preview/home"
          position="top"
          showBack={variant === 'subpage'}
        />
        <main className="page-main" id="main-content">
          {children}
        </main>
        {variant === 'subpage' ? (
          <PageChrome backHref="/design-preview/home" position="bottom" />
        ) : null}
        <SiteFooter links={previewLinks} name="Stian Larsen" />
      </div>
    </>
  )
}
