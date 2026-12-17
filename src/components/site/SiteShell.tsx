import type { ReactNode } from 'react'

import { PageChrome } from '@/components/site/PageChrome'
import { SiteFooter } from '@/components/site/SiteFooter'
import { ThemeScript } from '@/components/site/ThemeScript'
import { resolveCMSLink } from '@/lib/cms/links'
import type { Navigation, SiteSetting } from '@/payload-types'

type SiteShellProps = {
  children: ReactNode
  isHome?: boolean
  productDetail?: boolean
  navigation: Navigation
  settings: SiteSetting
}

export function SiteShell({
  children,
  isHome = false,
  productDetail = false,
  navigation,
  settings,
}: SiteShellProps) {
  const links = (navigation.items ?? [])
    .map((item) => resolveCMSLink(item.link))
    .filter((link): link is NonNullable<typeof link> => Boolean(link))
    .map((link) => ({ href: link.href, label: link.label }))
  if (!links.some((link) => link.href === '/products'))
    links.splice(2, 0, { label: 'Products', href: '/products' })
  const back = productDetail ? { backHref: '/products', backLabel: 'All products' } : {}
  const showToggle = settings.theme?.allowSwitching !== false

  return (
    <>
      <ThemeScript defaultTheme={settings.theme?.defaultTheme ?? 'system'} />
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <div className={productDetail ? 'page page--product' : 'page'}>
        <PageChrome {...back} position="top" showBack={!isHome} showToggle={showToggle} />
        <main className="page-main" id="main-content">
          {children}
        </main>
        {!isHome ? <PageChrome {...back} position="bottom" /> : null}
        <SiteFooter links={links} name={settings.siteName} />
      </div>
    </>
  )
}
