import Link from 'next/link'
import type { AnchorHTMLAttributes, ReactNode } from 'react'

type CMSLinkProps = {
  children: ReactNode
  className?: string
  href: string
  newTab?: boolean
  showExternalIndicator?: boolean
} & Pick<AnchorHTMLAttributes<HTMLAnchorElement>, 'aria-current' | 'aria-label' | 'onClick'>

export function CMSLink({
  'aria-current': ariaCurrent,
  'aria-label': ariaLabel,
  children,
  className,
  href,
  newTab = false,
  onClick,
  showExternalIndicator = false,
}: CMSLinkProps) {
  const target = newTab ? '_blank' : undefined

  return (
    <Link
      aria-current={ariaCurrent}
      aria-label={ariaLabel}
      className={className}
      href={href}
      onClick={onClick}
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
