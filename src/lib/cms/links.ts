import { siteURL } from '@/lib/site-url'
import type { Page } from '@/payload-types'

/* The in-app path for an href, or null when it has to stay a plain <a>:
   other origins, mailto: and tel: leave the site, files like /resume.pdf are
   served by the CDN rather than the router, and a bare #anchor scrolls in place.
   Absolute links to this site fold back to a path, so a pasted full URL still
   gets prefetching and client-side navigation. */
export const toInternalPath = (href: string): string | null => {
  if (href.startsWith('#')) {
    return null
  }

  let url: URL

  try {
    url = new URL(href, siteURL)
  } catch {
    return null
  }

  if (url.origin !== siteURL.origin || /\.[a-z\d]+$/i.test(url.pathname)) {
    return null
  }

  return `${url.pathname}${url.search}${url.hash}`
}

/* Where a page lives: the home page at the root, every other page at its slug. */
export const pagePath = (page: Pick<Page, 'isHome' | 'slug'>) =>
  page.isHome ? '/' : `/${page.slug}`

export type ResolvedLink = {
  href: string
  label: string
  newTab: boolean
}

type CMSLinkValue = {
  label?: string | null
  newTab?: boolean | null
  page?: number | Page | null
  type?: 'page' | 'custom' | null
  url?: string | null
}

export const resolveCMSLink = (value?: CMSLinkValue | null): ResolvedLink | null => {
  if (!value?.label) {
    return null
  }

  if (value.type === 'page' && typeof value.page === 'object' && value.page) {
    return {
      href: pagePath(value.page),
      label: value.label,
      newTab: Boolean(value.newTab),
    }
  }

  if (value.url) {
    return {
      href: value.url,
      label: value.label,
      newTab: Boolean(value.newTab),
    }
  }

  return null
}
