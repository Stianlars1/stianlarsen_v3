import Link from 'next/link'

import { CopyLinkButton } from '@/components/site/CopyLinkButton'
import { ThemeToggle } from '@/components/site/ThemeToggle'

type PageChromeProps = {
  backHref?: string
  backLabel?: string
  position: 'bottom' | 'top'
  showBack?: boolean
  showToggle?: boolean
}

export function PageChrome({
  backHref = '/',
  backLabel = 'Home',
  position,
  showBack = true,
  showToggle = position === 'top',
}: PageChromeProps) {
  if (!showBack && !showToggle) {
    return null
  }

  return (
    <nav
      aria-label={position === 'top' ? 'Page actions' : 'Page actions (bottom)'}
      className="page-chrome"
    >
      {showBack ? (
        <>
          <Link aria-label={backLabel} className="chrome-button" href={backHref}>
            <svg
              aria-hidden="true"
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.5"
              viewBox="0 0 20 20"
            >
              <path d="M12.5 4 6.5 10l6 6" />
            </svg>
          </Link>
          <CopyLinkButton />
        </>
      ) : null}
      {showToggle ? (
        <>
          <span className="chrome-spacer" />
          <ThemeToggle />
        </>
      ) : null}
    </nav>
  )
}
