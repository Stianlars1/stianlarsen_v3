import { CMSLink } from '@/components/site/CMSLink'
import { resolveCMSLink } from '@/lib/cms/links'
import type { Footer as FooterData, SiteSetting } from '@/payload-types'

export function Footer({ footer, settings }: { footer: FooterData; settings: SiteSetting }) {
  return (
    <footer className="site-footer">
      <div className="footer-introduction">
        <p className="footer-name">{footer.heading || settings.siteName}</p>
        {footer.introduction ? <p>{footer.introduction}</p> : null}
        {footer.legalText ? <p className="footer-legal">{footer.legalText}</p> : null}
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
    </footer>
  )
}

