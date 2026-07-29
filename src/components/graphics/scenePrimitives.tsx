import type { ReactNode } from 'react'

import type { GraphicToken } from './types'

function classes(...values: Array<string | undefined>) {
  return values.filter(Boolean).join(' ')
}

export function SceneSvg({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={classes('graphic-scene__svg', className)}
      fill="none"
      focusable="false"
      preserveAspectRatio="xMidYMid meet"
      viewBox="0 0 600 400"
    >
      {children}
    </svg>
  )
}

export function DepthLayer({
  children,
  level,
}: {
  children: ReactNode
  level: 'back' | 'front' | 'middle'
}) {
  return (
    <g className={classes('graphic-scene__depth', `graphic-scene__depth--${level}`)}>{children}</g>
  )
}

export function GuideNode({
  className,
  cx,
  cy,
  radius = 3,
}: {
  className?: string
  cx: number
  cy: number
  radius?: number
}) {
  return <circle className={classes('graphic-scene__node', className)} cx={cx} cy={cy} r={radius} />
}

export function RoutedSignal({ className, d }: { className?: string; d: string }) {
  return (
    <path
      className={classes('graphic-scene__line', 'graphic-scene__signal', className)}
      d={d}
      pathLength={1}
    />
  )
}

export function StippleField({
  columns,
  gap = 8,
  rows,
  x,
  y,
}: {
  columns: number
  gap?: number
  rows: number
  x: number
  y: number
}) {
  return (
    <g className="graphic-scene__stipple">
      {Array.from({ length: rows }, (_, row) =>
        Array.from({ length: columns }, (_, column) => (
          <circle cx={x + column * gap} cy={y + row * gap} key={`${row}-${column}`} r={1} />
        )),
      )}
    </g>
  )
}

export function WindowPlane({
  className,
  height,
  width,
  x,
  y,
}: {
  className?: string
  height: number
  width: number
  x: number
  y: number
}) {
  const titlebarY = y + 34

  return (
    <g className={classes('graphic-scene__window', className)}>
      <rect
        className="graphic-scene__surface graphic-scene__surface--raised"
        height={height}
        rx={14}
        width={width}
        x={x}
        y={y}
      />
      <path className="graphic-scene__line" d={`M ${x} ${titlebarY} H ${x + width}`} />
      <circle className="graphic-scene__control" cx={x + 18} cy={y + 17} r={4} />
      <circle className="graphic-scene__control" cx={x + 31} cy={y + 17} r={4} />
      <circle className="graphic-scene__control" cx={x + 44} cy={y + 17} r={4} />
    </g>
  )
}

const abstractTokenPaths = [
  'M -7 4 L 0 -8 L 7 4 Z',
  'M -8 0 A 8 8 0 1 0 8 0 A 8 8 0 1 0 -8 0',
  'M -8 -6 H 2 A 6 6 0 0 1 2 6 H -8 Z',
]

export function AppToken({
  index,
  selected,
  token,
  x,
  y,
}: {
  index: number
  selected?: boolean
  token?: GraphicToken
  x: number
  y: number
}) {
  return (
    <g
      className={classes(
        'graphic-scene__app-token',
        selected ? 'graphic-scene__app-token--selected' : undefined,
      )}
      transform={`translate(${x} ${y})`}
    >
      <rect
        className="graphic-scene__surface graphic-scene__surface--token"
        height={38}
        rx={10}
        width={38}
        x={-19}
        y={-19}
      />
      {token?.src ? (
        <image
          className="graphic-scene__media-token"
          height={24}
          href={token.src}
          preserveAspectRatio="xMidYMid meet"
          width={24}
          x={-12}
          y={-12}
        />
      ) : (
        <path
          className="graphic-scene__token-glyph"
          d={abstractTokenPaths[index % abstractTokenPaths.length]}
        />
      )}
    </g>
  )
}

export function EndpointChip({ token, x, y }: { token?: GraphicToken; x: number; y: number }) {
  const visibleLabel = token?.label.slice(0, 12)
  const isPackageRegistry = token?.label.trim().toLowerCase() === 'npm'

  return (
    <g
      className={classes(
        'graphic-scene__endpoint',
        isPackageRegistry ? 'graphic-scene__endpoint--registry' : undefined,
      )}
      transform={`translate(${x} ${y})`}
    >
      <rect
        className="graphic-scene__surface graphic-scene__surface--token"
        height={38}
        rx={10}
        width={74}
        x={-37}
        y={-19}
      />
      {visibleLabel ? (
        <text className="graphic-scene__token-label" textAnchor="middle" x={0} y={3}>
          {visibleLabel}
        </text>
      ) : (
        <>
          <circle className="graphic-scene__line" cx={-11} cy={0} r={4} />
          <circle className="graphic-scene__line" cx={11} cy={-7} r={4} />
          <circle className="graphic-scene__line" cx={11} cy={7} r={4} />
          <path className="graphic-scene__line" d="M -7 0 H 2 L 7 -7 M 2 0 L 7 7" />
        </>
      )}
    </g>
  )
}
