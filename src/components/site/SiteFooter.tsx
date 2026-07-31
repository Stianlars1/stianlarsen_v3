'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

type FooterLink = {
  href: string
  label: string
}

export function SiteFooter({ links, name }: { links: FooterLink[]; name: string }) {
  const pathname = usePathname()

  return (
    <footer className="footer">
      <p className="footer-name">{name}</p>
      <nav aria-label="Footer" className="footer-nav">
        <ul>
          {links.map((link) => (
            <li key={link.href}>
              <Link
                aria-current={pathname === link.href ? 'page' : undefined}
                href={link.href}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </footer>
  )
}
