import { DepthLayer, GuideNode, RoutedSignal, SceneSvg, StippleField } from './scenePrimitives'
import type { SceneComponentProps } from './types'

export function ContactChannelScene({ className }: SceneComponentProps) {
  return (
    <SceneSvg className={className}>
      <DepthLayer level="back">
        <path
          className="graphic-scene__line graphic-scene__line--quiet"
          d="M 44 92 H 556 M 44 308 H 556 M 90 42 V 358 M 510 42 V 358"
        />
        <StippleField columns={10} gap={8} rows={7} x={396} y={84} />
      </DepthLayer>

      <DepthLayer level="middle">
        <path
          className="graphic-scene__surface graphic-scene__surface--raised"
          d="M 166 126 H 400 Q 414 126 414 140 V 274 Q 414 288 400 288 H 166 Q 152 288 152 274 V 140 Q 152 126 166 126 Z"
        />
        <path
          className="graphic-scene__line graphic-scene__line--strong"
          d="M 158 138 L 283 226 L 408 138"
        />
        <path className="graphic-scene__line" d="M 158 276 L 246 202 M 408 276 L 320 202" />
      </DepthLayer>

      <DepthLayer level="front">
        <RoutedSignal d="M 82 234 H 126 Q 140 234 140 220 V 206 Q 140 192 154 192 H 282 Q 296 192 296 178 V 164 Q 296 150 310 150 H 412 Q 426 150 426 164 V 206" />
        <GuideNode className="graphic-scene__signal-node" cx={82} cy={234} radius={6} />
        <GuideNode className="graphic-scene__signal-node" cx={426} cy={206} radius={5} />
        <circle
          className="graphic-scene__orbit graphic-scene__orbit--strong"
          cx={426}
          cy={206}
          r={26}
        />
      </DepthLayer>
    </SceneSvg>
  )
}
