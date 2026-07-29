import { DepthLayer, GuideNode, RoutedSignal, SceneSvg, StippleField } from './scenePrimitives'
import type { SceneComponentProps } from './types'

export function OriginSystemScene({ className }: SceneComponentProps) {
  return (
    <SceneSvg className={className}>
      <DepthLayer level="back">
        <path
          className="graphic-scene__line graphic-scene__line--quiet"
          d="M 42 102 H 184 L 220 66 H 558 M 42 314 H 156 L 194 350 H 558"
        />
        <path
          className="graphic-scene__line graphic-scene__line--quiet"
          d="M 86 38 V 362 M 300 38 V 362 M 514 38 V 362"
        />
        <StippleField columns={9} gap={8} rows={7} x={438} y={72} />
        <circle className="graphic-scene__orbit" cx={126} cy={208} r={68} />
        <circle className="graphic-scene__orbit" cx={126} cy={208} r={42} />
      </DepthLayer>

      <DepthLayer level="middle">
        <g className="graphic-scene__origin-plates">
          <rect
            className="graphic-scene__surface"
            height={112}
            rx={14}
            width={124}
            x={206}
            y={122}
          />
          <path
            className="graphic-scene__line"
            d="M 226 150 H 288 M 226 170 H 310 M 226 190 H 278"
          />
          <rect
            className="graphic-scene__surface graphic-scene__surface--raised"
            height={112}
            rx={14}
            width={124}
            x={288}
            y={166}
          />
          <path
            className="graphic-scene__line"
            d="M 308 194 H 368 M 308 214 H 390 M 308 234 H 356"
          />
          <rect
            className="graphic-scene__surface graphic-scene__surface--raised"
            height={112}
            rx={14}
            width={124}
            x={370}
            y={210}
          />
          <path
            className="graphic-scene__line"
            d="M 390 238 H 452 M 390 258 H 472 M 390 278 H 438"
          />
        </g>
      </DepthLayer>

      <DepthLayer level="front">
        <GuideNode className="graphic-scene__signal-node" cx={126} cy={208} radius={6} />
        <RoutedSignal d="M 126 208 H 178 Q 194 208 194 192 V 174 Q 194 158 210 158 H 254 Q 270 158 270 174 V 202 Q 270 218 286 218 H 336 Q 352 218 352 234 V 250 Q 352 266 368 266 H 452" />
        <GuideNode className="graphic-scene__signal-node" cx={452} cy={266} radius={5} />
        <path
          className="graphic-scene__line graphic-scene__line--strong"
          d="M 472 247 L 491 266 L 472 285"
        />
      </DepthLayer>
    </SceneSvg>
  )
}
