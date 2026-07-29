import { CMSLink } from '@/components/site/CMSLink'
import { MobileNavigation } from '@/components/site/MobileNavigation'
import { ThemeControl } from '@/components/site/ThemeControl'
import { resolveCMSLink } from '@/lib/cms/links'
import type { Navigation, SiteSetting } from '@/payload-types'

type HeaderProps = {
  navigation: Navigation
  settings: SiteSetting
}

function NavigationItems({ navigation }: Pick<HeaderProps, 'navigation'>) {
  return (
    <>
      {navigation.items?.map((item) => {
        const link = resolveCMSLink(item.link)

        if (!link) {
          return null
        }

        if (!item.children?.length) {
          return (
            <li key={item.id ?? link.href}>
              <CMSLink href={link.href} newTab={link.newTab}>
                {link.label}
              </CMSLink>
            </li>
          )
        }

        return (
          <li key={item.id ?? link.href}>
            <details className="nav-disclosure">
              <summary>{link.label}</summary>
              <ul>
                <li>
                  <CMSLink href={link.href} newTab={link.newTab}>
                    Overview
                  </CMSLink>
                </li>
                {item.children.map((child) => {
                  const childLink = resolveCMSLink(child.link)

                  return childLink ? (
                    <li key={child.id ?? childLink.href}>
                      <CMSLink href={childLink.href} newTab={childLink.newTab}>
                        {childLink.label}
                      </CMSLink>
                    </li>
                  ) : null
                })}
              </ul>
            </details>
          </li>
        )
      })}
    </>
  )
}

export function Header({ navigation, settings }: HeaderProps) {
  const defaultTheme = settings.theme?.defaultTheme ?? 'system'

  return (
    <header className="site-header">
      <div className="site-header-inner">
        <CMSLink className="site-brand" href="/">
          {settings.siteName}
        </CMSLink>
        <nav aria-label="Primary navigation" className="desktop-navigation">
          <ul>
            <NavigationItems navigation={navigation} />
          </ul>
        </nav>
        <div className="header-actions">
          {settings.theme?.allowSwitching !== false ? (
            <ThemeControl defaultTheme={defaultTheme} />
          ) : null}
          <MobileNavigation>
            <ul>
              <NavigationItems navigation={navigation} />
            </ul>
          </MobileNavigation>
        </div>
      </div>
    </header>
  )
}
