import Link from 'next/link'
import type { AnchorHTMLAttributes, ReactNode } from 'react'

type CMSLinkProps = {
  children: ReactNode
  className?: string
  href: string
  newTab?: boolean
} & Pick<AnchorHTMLAttributes<HTMLAnchorElement>, 'aria-label'>

export function CMSLink({
  'aria-label': ariaLabel,
  children,
  className,
  href,
  newTab = false,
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
    </Link>
  )
}

