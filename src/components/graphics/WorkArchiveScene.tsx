import { DepthLayer, GuideNode, RoutedSignal, SceneSvg, StippleField } from './scenePrimitives'
import type { SceneComponentProps } from './types'

export function WorkArchiveScene({ className }: SceneComponentProps) {
  return (
    <SceneSvg className={className}>
      <DepthLayer level="back">
        <path
          className="graphic-scene__line graphic-scene__line--quiet"
          d="M 48 72 H 552 M 48 328 H 552 M 96 36 V 364 M 504 36 V 364"
        />
        <StippleField columns={8} gap={8} rows={11} x={452} y={90} />
        <path
          className="graphic-scene__line graphic-scene__line--quiet graphic-scene__dash"
          d="M 176 248 A 132 132 0 0 1 440 248"
        />
      </DepthLayer>

      <DepthLayer level="middle">
        <g className="graphic-scene__archive-sheets">
          <path className="graphic-scene__surface" d="M 204 88 H 338 L 366 116 V 268 H 204 Z" />
          <path className="graphic-scene__line" d="M 338 88 V 116 H 366" />
          <path
            className="graphic-scene__line"
            d="M 230 132 H 316 M 230 154 H 336 M 230 176 H 302"
          />
          <path
            className="graphic-scene__surface graphic-scene__surface--raised"
            d="M 262 110 H 396 L 424 138 V 286 H 262 Z"
          />
          <path className="graphic-scene__line" d="M 396 110 V 138 H 424" />
          <rect className="graphic-scene__line" height={40} rx={7} width={58} x={288} y={150} />
          <path
            className="graphic-scene__line"
            d="M 360 156 H 398 M 360 174 H 390 M 288 218 H 398 M 288 240 H 374"
          />
        </g>
      </DepthLayer>

      <DepthLayer level="front">
        <path
          className="graphic-scene__surface graphic-scene__surface--strong"
          d="M 126 214 H 262 L 286 238 H 474 L 444 332 H 154 Z"
        />
        <path
          className="graphic-scene__line graphic-scene__line--strong"
          d="M 126 214 H 262 L 286 238 H 474"
        />
        <RoutedSignal d="M 174 284 H 238 Q 250 284 250 272 V 264 Q 250 252 262 252 H 338 Q 350 252 350 240 V 220" />
        <GuideNode className="graphic-scene__signal-node" cx={174} cy={284} radius={5} />
        <GuideNode className="graphic-scene__signal-node" cx={350} cy={220} radius={5} />
      </DepthLayer>
    </SceneSvg>
  )
}
