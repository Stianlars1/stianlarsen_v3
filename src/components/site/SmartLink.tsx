import Link from 'next/link'
import type { ReactNode } from 'react'

type SmartLinkProps = {
  children: ReactNode
  className?: string
  href: string
  /* Decided on the server (resolveTarget) so both renders agree. */
  internal: boolean
  newTab?: boolean
}

/* Pages on this site navigate client-side — prefetched, no document reload.
   Everything else is a plain anchor. */
export function SmartLink({ children, className, href, internal, newTab = false }: SmartLinkProps) {
  if (internal) {
    return (
      <Link className={className} href={href}>
        {children}
      </Link>
    )
  }

  return (
    <a
      className={className}
      href={href}
      {...(newTab ? { rel: 'noreferrer', target: '_blank' } : {})}
    >
      {children}
    </a>
  )
}
