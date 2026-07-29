import type { ReactNode } from 'react'

import { Footer } from '@/components/site/Footer'
import { Header } from '@/components/site/Header'
import { IdentityPanel } from '@/components/site/IdentityPanel'
import { ThemeScript } from '@/components/site/ThemeScript'
import type { Footer as FooterData, Navigation, SiteSetting } from '@/payload-types'

type SiteFrameProps = {
  children: ReactNode
  footer: FooterData
  navigation: Navigation
  settings: SiteSetting
  showIdentity?: boolean
}

export function SiteFrame({
  children,
  footer,
  navigation,
  settings,
  showIdentity = false,
}: SiteFrameProps) {
  return (
    <>
      <ThemeScript defaultTheme={settings.theme?.defaultTheme ?? 'system'} />
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <Header navigation={navigation} settings={settings} />
      <div
        className={`site-layout ${showIdentity ? 'site-layout-with-identity' : 'site-layout-page'}`}
      >
        {showIdentity ? <IdentityPanel settings={settings} /> : null}
        <main id="main-content">{children}</main>
      </div>
      <Footer footer={footer} settings={settings} />
    </>
  )
}
