import { CMSLink } from '@/components/site/CMSLink'
import { ThemeControl } from '@/components/site/ThemeControl'
import { resolveCMSLink } from '@/lib/cms/links'
import type { Footer as FooterData, SiteSetting } from '@/payload-types'

export function Footer({ footer, settings }: { footer: FooterData; settings: SiteSetting }) {
  const hasClosingLine = Boolean(footer.legalText || settings.identity.location)
  const graphic = footer.presentation?.graphic ?? 'none'
  const surface = footer.presentation?.surface ?? 'auto'

  return (
    <footer className="site-footer" data-graphic={graphic} data-surface={surface}>
      {graphic === 'identitySignal' ? (
        <div aria-hidden="true" className="footer-blueprint">
          <span className="footer-blueprint-node footer-blueprint-node-start" />
          <span className="footer-blueprint-node footer-blueprint-node-end" />
        </div>
      ) : null}
      <div className="footer-main">
        <div className="footer-introduction">
          <div className="footer-identity">
            <span aria-hidden="true" className="footer-identity-mark">
              <span />
              <span />
              <span />
            </span>
            <p className="footer-name">{footer.heading || settings.siteName}</p>
          </div>
          {footer.introduction ? <p className="footer-description">{footer.introduction}</p> : null}
        </div>
        {footer.groups?.length ? (
          <nav aria-label="Footer navigation" className="footer-groups">
            {footer.groups.map((group) => (
              <div key={group.id ?? group.label}>
                <p className="footer-group-label">{group.label}</p>
                <ul>
                  {group.links?.map((item) => {
                    const link = resolveCMSLink(item.link)

                    return link ? (
                      <li key={item.id ?? link.href}>
                        <CMSLink href={link.href} newTab={link.newTab}>
                          {link.label}
                        </CMSLink>
                      </li>
                    ) : null
                  })}
                </ul>
              </div>
            ))}
          </nav>
        ) : null}
      </div>
      <div className="footer-closing">
        <div className="footer-closing-copy">
          {settings.identity.location ? (
            <p className="footer-location">
              <span aria-hidden="true" className="footer-status-dot" />
              {settings.identity.location}
            </p>
          ) : null}
          {footer.legalText ? <p className="footer-legal">{footer.legalText}</p> : null}
          {!hasClosingLine ? <span aria-hidden="true" /> : null}
        </div>
        {settings.theme?.allowSwitching !== false ? (
          <ThemeControl defaultTheme={settings.theme?.defaultTheme ?? 'system'} />
        ) : null}
      </div>
    </footer>
  )
}
