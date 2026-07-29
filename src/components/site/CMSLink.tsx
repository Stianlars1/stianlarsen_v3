import Link from 'next/link'
import type { AnchorHTMLAttributes, ReactNode } from 'react'

type CMSLinkProps = {
  children: ReactNode
  className?: string
  href: string
  newTab?: boolean
  showExternalIndicator?: boolean
} & Omit<
  AnchorHTMLAttributes<HTMLAnchorElement>,
  'children' | 'className' | 'href' | 'rel' | 'target'
>

export function CMSLink(props: CMSLinkProps) {
  const {
    children,
    className,
    href,
    newTab = false,
    showExternalIndicator = false,
    ...anchorProps
  } = props
  const target = newTab ? '_blank' : undefined

  return (
    <Link
      {...anchorProps}
      className={className}
      href={href}
      rel={target ? 'noreferrer' : undefined}
      target={target}
    >
      {children}
      {showExternalIndicator && target ? (
        <span aria-hidden="true" className="external-link-indicator">
          <svg fill="none" viewBox="0 0 16 16">
            <path d="M5 11 11 5M6 5h5v5" />
          </svg>
        </span>
      ) : null}
      {target ? <span className="sr-only"> Opens in a new tab</span> : null}
    </Link>
  )
}
