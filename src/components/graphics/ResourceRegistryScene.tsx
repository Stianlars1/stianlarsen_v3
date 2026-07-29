import {
  DepthLayer,
  EndpointChip,
  GuideNode,
  RoutedSignal,
  SceneSvg,
  StippleField,
} from './scenePrimitives'
import type { SceneComponentProps } from './types'

const cells = Array.from({ length: 15 }, (_, index) => ({
  x: 72 + (index % 5) * 92,
  y: 76 + Math.floor(index / 5) * 86,
}))

function RegistryGlyph({ index, x, y }: { index: number; x: number; y: number }) {
  const centerX = x + 40
  const centerY = y + 34

  switch (index % 6) {
    case 0:
      return (
        <path
          className="graphic-scene__glyph"
          d={`M ${centerX} ${centerY - 15} L ${centerX + 14} ${centerY - 7} V ${centerY + 9} L ${centerX} ${centerY + 17} L ${centerX - 14} ${centerY + 9} V ${centerY - 7} Z M ${centerX - 14} ${centerY - 7} L ${centerX} ${centerY + 1} L ${centerX + 14} ${centerY - 7} M ${centerX} ${centerY + 1} V ${centerY + 17}`}
        />
      )
    case 1:
      return (
        <path
          className="graphic-scene__glyph"
          d={`M ${centerX - 16} ${centerY - 10} H ${centerX + 8} M ${centerX - 16} ${centerY} H ${centerX + 16} M ${centerX - 16} ${centerY + 10} H ${centerX + 4}`}
        />
      )
    case 2:
      return (
        <path
          className="graphic-scene__glyph"
          d={`M ${centerX - 15} ${centerY - 4} H ${centerX - 4} V ${centerY - 15} H ${centerX + 4} V ${centerY - 4} H ${centerX + 15} V ${centerY + 4} H ${centerX + 4} V ${centerY + 15} H ${centerX - 4} V ${centerY + 4} H ${centerX - 15} Z`}
        />
      )
    case 3:
      return (
        <>
          <circle className="graphic-scene__glyph" cx={centerX - 13} cy={centerY + 8} r={4} />
          <circle className="graphic-scene__glyph" cx={centerX} cy={centerY - 10} r={4} />
          <circle className="graphic-scene__glyph" cx={centerX + 14} cy={centerY + 8} r={4} />
          <path
            className="graphic-scene__glyph"
            d={`M ${centerX - 10} ${centerY + 5} L ${centerX - 3} ${centerY - 6} M ${centerX + 3} ${centerY - 6} L ${centerX + 11} ${centerY + 5}`}
          />
        </>
      )
    case 4:
      return (
        <>
          <circle className="graphic-scene__glyph" cx={centerX} cy={centerY} r={15} />
          <circle className="graphic-scene__glyph" cx={centerX} cy={centerY} r={5} />
        </>
      )
    default:
      return (
        <path
          className="graphic-scene__glyph"
          d={`M ${centerX - 13} ${centerY + 13} L ${centerX} ${centerY - 13} L ${centerX + 13} ${centerY + 13} Z`}
        />
      )
  }
}

export function ResourceRegistryScene({ className, tokens }: SceneComponentProps) {
  const activeCell = cells[7]

  return (
    <SceneSvg className={className}>
      <DepthLayer level="back">
        <path
          className="graphic-scene__line graphic-scene__line--quiet graphic-scene__dash"
          d="M 30 76 H 570 M 30 162 H 570 M 30 248 H 570 M 30 334 H 570 M 72 34 V 366 M 256 34 V 366 M 440 34 V 366"
        />
        <GuideNode cx={72} cy={76} radius={3} />
        <GuideNode cx={532} cy={334} radius={3} />
      </DepthLayer>

      <DepthLayer level="middle">
        {cells.map((cell, index) => (
          <g className="graphic-scene__registry-cell" key={`${cell.x}-${cell.y}`}>
            <rect
              className="graphic-scene__surface"
              height={70}
              rx={9}
              width={80}
              x={cell.x}
              y={cell.y}
            />
            <RegistryGlyph index={index} x={cell.x} y={cell.y} />
          </g>
        ))}
      </DepthLayer>

      <DepthLayer level="front">
        <rect
          className="graphic-scene__surface graphic-scene__surface--active"
          height={70}
          rx={9}
          width={80}
          x={activeCell.x}
          y={activeCell.y}
        />
        <StippleField columns={7} gap={7} rows={6} x={activeCell.x + 18} y={activeCell.y + 16} />
        <path
          className="graphic-scene__glyph graphic-scene__glyph--signal"
          d={`M ${activeCell.x + 24} ${activeCell.y + 42} L ${activeCell.x + 40} ${activeCell.y + 20} L ${activeCell.x + 56} ${activeCell.y + 42} Z`}
        />

        <RoutedSignal
          d={`M ${activeCell.x + 80} ${activeCell.y + 35} H 374 Q 386 ${activeCell.y + 35} 386 ${activeCell.y + 47} V 122 Q 386 134 398 134 H 438 M 386 134 V 290 Q 386 302 398 302 H 438`}
        />
        <GuideNode className="graphic-scene__signal-node" cx={438} cy={134} radius={5} />
        <GuideNode className="graphic-scene__signal-node" cx={438} cy={302} radius={5} />
        <EndpointChip token={tokens?.[0]} x={494} y={134} />
      </DepthLayer>
    </SceneSvg>
  )
}
