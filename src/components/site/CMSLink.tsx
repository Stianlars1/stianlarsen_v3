import Link from 'next/link'
import type { AnchorHTMLAttributes, ReactNode } from 'react'

type CMSLinkProps = {
  children: ReactNode
  className?: string
  href: string
  newTab?: boolean
  showExternalIndicator?: boolean
} & Pick<AnchorHTMLAttributes<HTMLAnchorElement>, 'aria-label'>

export function CMSLink({
  'aria-label': ariaLabel,
  children,
  className,
  href,
  newTab = false,
  showExternalIndicator = false,
}: CMSLinkProps) {
  const external = /^https?:\/\//.test(href)
  const target = newTab || external ? '_blank' : undefined

  return (
    <Link
      aria-label={ariaLabel}
      className={className}
      href={href}
      rel={target ? 'noreferrer' : undefined}
      target={target}
    >
      {children}
      {showExternalIndicator && target ? (
        <>
          <span aria-hidden="true" className="external-link-indicator">
            <svg fill="none" viewBox="0 0 16 16">
              <path d="M5 11 11 5M6 5h5v5" />
            </svg>
          </span>
          <span className="sr-only"> Opens in a new tab</span>
        </>
      ) : null}
    </Link>
  )
}
