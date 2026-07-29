import { DepthLayer, GuideNode, RoutedSignal, SceneSvg, StippleField } from './scenePrimitives'
import type { SceneComponentProps } from './types'

export function ContactSignalScene({ className }: SceneComponentProps) {
  return (
    <SceneSvg className={className}>
      <DepthLayer level="back">
        <path
          className="graphic-scene__line graphic-scene__line--quiet"
          d="M 42 92 H 558 M 42 308 H 558 M 92 42 V 358 M 508 42 V 358"
        />
        <StippleField columns={10} gap={8} rows={8} x={414} y={72} />
        <circle className="graphic-scene__orbit" cx={470} cy={258} r={54} />
      </DepthLayer>

      <DepthLayer level="middle">
        <path
          className="graphic-scene__surface graphic-scene__surface--raised"
          d="M 142 120 H 402 Q 418 120 418 136 V 282 Q 418 298 402 298 H 142 Q 126 298 126 282 V 136 Q 126 120 142 120 Z"
        />
        <path
          className="graphic-scene__line graphic-scene__line--strong"
          d="M 132 132 L 272 230 L 412 132"
        />
        <path className="graphic-scene__line" d="M 132 286 L 230 202 M 412 286 L 314 202" />
        <path
          className="graphic-scene__surface"
          d="M 360 86 H 462 Q 476 86 476 100 V 166 Q 476 180 462 180 H 408 L 388 198 V 180 H 360 Q 346 180 346 166 V 100 Q 346 86 360 86 Z"
        />
        <path className="graphic-scene__line" d="M 370 116 H 452 M 370 140 H 430" />
      </DepthLayer>

      <DepthLayer level="front">
        <RoutedSignal d="M 74 256 H 112 Q 126 256 126 242 V 220 Q 126 206 140 206 H 272 Q 286 206 286 192 V 166 Q 286 152 300 152 H 346" />
        <GuideNode className="graphic-scene__signal-node" cx={74} cy={256} radius={6} />
        <GuideNode className="graphic-scene__signal-node" cx={346} cy={152} radius={5} />
        <path
          className="graphic-scene__line graphic-scene__line--strong"
          d="M 448 244 H 510 M 490 224 L 510 244 L 490 264"
        />
      </DepthLayer>
    </SceneSvg>
  )
}
