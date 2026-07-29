import { DepthLayer, GuideNode, RoutedSignal, SceneSvg, StippleField } from './scenePrimitives'
import type { SceneComponentProps } from './types'

export function ProductFlowScene({ className }: SceneComponentProps) {
  return (
    <SceneSvg className={className}>
      <DepthLayer level="back">
        <path
          className="graphic-scene__line graphic-scene__line--quiet"
          d="M 44 94 H 556 M 44 306 H 556 M 92 42 V 358 M 508 42 V 358"
        />
        <StippleField columns={8} gap={8} rows={6} x={254} y={82} />
      </DepthLayer>

      <DepthLayer level="middle">
        <rect className="graphic-scene__surface" height={132} rx={14} width={120} x={74} y={142} />
        <rect
          className="graphic-scene__surface graphic-scene__surface--raised"
          height={132}
          rx={14}
          width={120}
          x={240}
          y={142}
        />
        <rect
          className="graphic-scene__surface graphic-scene__surface--raised"
          height={132}
          rx={14}
          width={120}
          x={406}
          y={142}
        />

        <rect className="graphic-scene__shape" height={42} rx={7} width={42} x={94} y={166} />
        <path className="graphic-scene__line" d="M 94 226 H 170 M 94 246 H 154" />

        <path
          className="graphic-scene__line graphic-scene__line--strong"
          d="M 270 184 H 330 M 270 214 H 330 M 270 244 H 330"
        />
        <circle className="graphic-scene__shape" cx={282} cy={184} r={5} />
        <circle className="graphic-scene__shape" cx={318} cy={214} r={5} />
        <circle className="graphic-scene__shape" cx={292} cy={244} r={5} />

        <rect className="graphic-scene__shape" height={54} rx={9} width={54} x={430} y={166} />
        <path className="graphic-scene__line" d="M 430 238 H 500 M 430 256 H 482" />
      </DepthLayer>

      <DepthLayer level="front">
        <RoutedSignal d="M 194 208 H 224 M 360 208 H 406" />
        <GuideNode className="graphic-scene__signal-node" cx={209} cy={208} radius={5} />
        <GuideNode className="graphic-scene__signal-node" cx={383} cy={208} radius={5} />
        <path
          className="graphic-scene__line graphic-scene__line--strong"
          d="M 454 190 L 468 204 L 494 178"
        />
      </DepthLayer>
    </SceneSvg>
  )
}
