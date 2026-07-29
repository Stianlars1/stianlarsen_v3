import type { Page } from '@/payload-types'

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
      href: value.page.isHome ? '/' : `/${value.page.slug}`,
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

