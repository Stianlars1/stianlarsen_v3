'use client'

import { usePathname } from 'next/navigation'
import type { MouseEventHandler, ReactNode } from 'react'

import { CMSLink } from '@/components/site/CMSLink'

const normalizedPath = (value: string) => {
  const pathname = value.split(/[?#]/, 1)[0] || '/'
  return pathname !== '/' ? pathname.replace(/\/+$/, '') : pathname
}

export function NavigationLink({
  children,
  className,
  href,
  newTab,
  onClick,
}: {
  children: ReactNode
  className?: string
  href: string
  newTab?: boolean
  onClick?: MouseEventHandler<HTMLAnchorElement>
}) {
  const pathname = normalizedPath(usePathname())
  const destination = normalizedPath(href)
  const isInternal = destination.startsWith('/')
  const isCurrent =
    isInternal &&
    (destination === '/'
      ? pathname === '/'
      : pathname === destination || pathname.startsWith(`${destination}/`))

  return (
    <CMSLink
      aria-current={isCurrent ? 'page' : undefined}
      className={className}
      href={href}
      newTab={newTab}
      onClick={onClick}
    >
      {children}
    </CMSLink>
  )
}
