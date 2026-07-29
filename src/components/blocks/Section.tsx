import type { ReactNode } from 'react'

type SectionSettings = {
  anchor?: string | null
  spacing?: 'compact' | 'generous' | 'regular' | null
  surface?: 'default' | 'inverse' | 'subtle' | null
  width?: 'content' | 'narrow' | 'wide' | null
}

export function Section({
  children,
  className = '',
  settings,
}: {
  children: ReactNode
  className?: string
  settings?: SectionSettings | null
}) {
  const width = settings?.width ?? 'content'
  const surface = settings?.surface ?? 'default'
  const spacing = settings?.spacing ?? 'regular'

  return (
    <section
      className={`content-section width-${width} surface-${surface} spacing-${spacing} ${className}`}
      id={settings?.anchor || undefined}
    >
      <div className="section-content">{children}</div>
    </section>
  )
}
