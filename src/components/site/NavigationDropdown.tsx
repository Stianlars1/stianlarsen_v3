'use client'

import { useCallback, useEffect, useId, useRef, useState } from 'react'
import type { KeyboardEvent } from 'react'

import { NavigationLink } from '@/components/site/NavigationLink'

export type NavigationDestination = {
  description?: null | string
  href: string
  label: string
  newTab?: boolean
}

const CLOSE_DURATION = 150

function ChevronIcon() {
  return (
    <svg aria-hidden="true" fill="none" viewBox="0 0 16 16">
      <path d="m4.5 6.25 3.5 3.5 3.5-3.5" />
    </svg>
  )
}

export function NavigationDropdown({
  items,
  overview,
}: {
  items: NavigationDestination[]
  overview: NavigationDestination
}) {
  const [isClosing, setIsClosing] = useState(false)
  const [isOpen, setIsOpen] = useState(false)
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const menuId = `nav-menu-${useId().replaceAll(':', '')}`
  const triggerRef = useRef<HTMLButtonElement>(null)

  const clearCloseTimer = useCallback(() => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current)
      closeTimer.current = null
    }
  }, [])

  const open = useCallback(() => {
    clearCloseTimer()
    setIsClosing(false)
    setIsOpen(true)
  }, [clearCloseTimer])

  const close = useCallback(
    (restoreFocus = false) => {
      clearCloseTimer()
      setIsOpen(false)
      setIsClosing(true)

      closeTimer.current = setTimeout(() => {
        setIsClosing(false)
        closeTimer.current = null
      }, CLOSE_DURATION)

      if (restoreFocus) {
        triggerRef.current?.focus()
      }
    },
    [clearCloseTimer],
  )

  useEffect(() => {
    if (!isOpen) {
      return
    }

    const closeOnOutsidePress = (event: PointerEvent) => {
      if (event.target instanceof Node && !containerRef.current?.contains(event.target)) {
        close()
      }
    }

    const closeOnEscape = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape') {
        close(true)
      }
    }

    document.addEventListener('pointerdown', closeOnOutsidePress)
    document.addEventListener('keydown', closeOnEscape)

    return () => {
      document.removeEventListener('pointerdown', closeOnOutsidePress)
      document.removeEventListener('keydown', closeOnEscape)
    }
  }, [close, isOpen])

  useEffect(
    () => () => {
      clearCloseTimer()
    },
    [clearCloseTimer],
  )

  const onTriggerKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key !== 'ArrowDown') {
      return
    }

    event.preventDefault()
    open()
    requestAnimationFrame(() => {
      containerRef.current?.querySelector<HTMLAnchorElement>('a')?.focus()
    })
  }

  const closeOnNavigation = () => close(true)
  const stateClass = isOpen ? 'is-open' : isClosing ? 'is-closing' : ''

  return (
    <div className="nav-menu" ref={containerRef}>
      <button
        aria-controls={menuId}
        aria-expanded={isOpen}
        className="nav-menu-trigger"
        onClick={() => (isOpen ? close() : open())}
        onKeyDown={onTriggerKeyDown}
        ref={triggerRef}
        type="button"
      >
        <span>{overview.label}</span>
        <ChevronIcon />
      </button>
      <div
        aria-hidden={!isOpen}
        className={`nav-menu-popover t-dropdown ${stateClass}`}
        data-origin="top-center"
        id={menuId}
        inert={!isOpen}
      >
        <ul>
          <li>
            <NavigationLink
              className="nav-menu-link"
              href={overview.href}
              newTab={overview.newTab}
              onClick={closeOnNavigation}
            >
              <span>
                <strong>{overview.label}</strong>
                {overview.description ? <small>{overview.description}</small> : null}
              </span>
            </NavigationLink>
          </li>
          {items.map((child) => (
            <li key={`${child.href}-${child.label}`}>
              <NavigationLink
                className="nav-menu-link"
                href={child.href}
                newTab={child.newTab}
                onClick={closeOnNavigation}
              >
                <span>
                  <strong>{child.label}</strong>
                  {child.description ? <small>{child.description}</small> : null}
                </span>
              </NavigationLink>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
