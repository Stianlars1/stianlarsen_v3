'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import type { MouseEvent, ReactNode } from 'react'

const CLOSE_DURATION = 150

export function MobileNavigation({ children }: { children: ReactNode }) {
  const [isClosing, setIsClosing] = useState(false)
  const [isOpen, setIsOpen] = useState(false)
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const containerRef = useRef<HTMLDivElement>(null)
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

    const closeOnEscape = (event: KeyboardEvent) => {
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

  const closeOnNavigation = (event: MouseEvent<HTMLElement>) => {
    if (event.target instanceof Element && event.target.closest('a')) {
      close(true)
    }
  }

  const stateClass = isOpen ? 'is-open' : isClosing ? 'is-closing' : ''

  return (
    <div className="mobile-navigation" data-open={isOpen} ref={containerRef}>
      <button
        aria-controls="mobile-navigation-menu"
        aria-expanded={isOpen}
        aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
        className="mobile-navigation-trigger"
        onClick={() => (isOpen ? close() : open())}
        ref={triggerRef}
        type="button"
      >
        <span aria-hidden="true" className="mobile-navigation-icon">
          <span />
          <span />
        </span>
      </button>
      <nav
        aria-hidden={!isOpen}
        aria-label="Mobile navigation"
        className={`mobile-navigation-panel t-dropdown ${stateClass}`}
        data-origin="top-right"
        id="mobile-navigation-menu"
        inert={!isOpen}
        onClick={closeOnNavigation}
      >
        {children}
      </nav>
    </div>
  )
}
