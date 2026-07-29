import { CMSLink } from '@/components/site/CMSLink'
import { MobileNavigation } from '@/components/site/MobileNavigation'
import {
  NavigationDropdown,
  type NavigationDestination,
} from '@/components/site/NavigationDropdown'
import { NavigationLink } from '@/components/site/NavigationLink'
import { ThemeControl } from '@/components/site/ThemeControl'
import { resolveCMSLink } from '@/lib/cms/links'
import type { Navigation, SiteSetting } from '@/payload-types'

type HeaderProps = {
  navigation: Navigation
  settings: SiteSetting
}

function NavigationItems({
  navigation,
  variant,
}: Pick<HeaderProps, 'navigation'> & { variant: 'desktop' | 'mobile' }) {
  return (
    <>
      {navigation.items?.map((item) => {
        const link = resolveCMSLink(item.link)

        if (!link) {
          return null
        }

        const children =
          item.children?.flatMap((child) => {
            const childLink = resolveCMSLink(child.link)

            return childLink
              ? [
                  {
                    ...childLink,
                    description: child.description,
                  } satisfies NavigationDestination,
                ]
              : []
          }) ?? []

        if (!children.length) {
          return (
            <li key={item.id ?? link.href}>
              <NavigationLink href={link.href} newTab={link.newTab}>
                {link.label}
              </NavigationLink>
            </li>
          )
        }

        if (variant === 'desktop') {
          return (
            <li key={item.id ?? link.href}>
              <NavigationDropdown
                items={children}
                overview={{
                  ...link,
                  description: item.description,
                }}
              />
            </li>
          )
        }

        return (
          <li className="mobile-navigation-group" key={item.id ?? link.href}>
            <NavigationLink href={link.href} newTab={link.newTab}>
              {link.label}
            </NavigationLink>
            {children.length ? (
              <ul>
                {children.map((child) => (
                  <li key={`${child.href}-${child.label}`}>
                    <NavigationLink href={child.href} newTab={child.newTab}>
                      <span>{child.label}</span>
                      {child.description ? <small>{child.description}</small> : null}
                    </NavigationLink>
                  </li>
                ))}
              </ul>
            ) : null}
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
          <span aria-hidden="true" className="site-brand-mark">
            <span />
            <span />
            <span />
          </span>
          <span>{settings.siteName}</span>
        </CMSLink>
        <nav aria-label="Primary navigation" className="desktop-navigation">
          <ul>
            <NavigationItems navigation={navigation} variant="desktop" />
          </ul>
        </nav>
        <div className="header-actions">
          {settings.theme?.allowSwitching !== false ? (
            <ThemeControl defaultTheme={defaultTheme} />
          ) : null}
          <MobileNavigation>
            <ul>
              <NavigationItems navigation={navigation} variant="mobile" />
            </ul>
          </MobileNavigation>
        </div>
      </div>
    </header>
  )
}
