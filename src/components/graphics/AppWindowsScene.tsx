import {
  AppToken,
  DepthLayer,
  GuideNode,
  RoutedSignal,
  SceneSvg,
  StippleField,
  WindowPlane,
} from './scenePrimitives'
import type { SceneComponentProps } from './types'

export function AppWindowsScene({ className, tokens }: SceneComponentProps) {
  const appTokens = tokens?.slice(0, 3)

  return (
    <SceneSvg className={className}>
      <DepthLayer level="back">
        <path
          className="graphic-scene__line graphic-scene__line--quiet"
          d="M 38 86 H 562 M 38 318 H 562 M 78 38 V 362 M 522 38 V 362"
        />
        <StippleField columns={9} gap={8} rows={8} x={446} y={62} />
        <WindowPlane
          className="graphic-scene__window--back"
          height={188}
          width={316}
          x={82}
          y={52}
        />
      </DepthLayer>

      <DepthLayer level="middle">
        <WindowPlane
          className="graphic-scene__window--middle"
          height={198}
          width={326}
          x={126}
          y={82}
        />
        <path className="graphic-scene__line" d="M 150 142 H 202 M 150 162 H 224 M 150 182 H 194" />
      </DepthLayer>

      <DepthLayer level="front">
        <WindowPlane
          className="graphic-scene__window--active"
          height={202}
          width={334}
          x={176}
          y={116}
        />
        <rect className="graphic-scene__surface" height={112} rx={10} width={154} x={202} y={174} />
        <circle className="graphic-scene__shape" cx={252} cy={222} r={24} />
        <path className="graphic-scene__shape" d="M 284 246 L 314 192 L 344 246 Z" />
        <rect
          className="graphic-scene__surface graphic-scene__surface--raised"
          height={112}
          rx={10}
          width={112}
          x={374}
          y={174}
        />
        <path className="graphic-scene__line" d="M 394 206 H 462 M 394 228 H 452 M 394 250 H 440" />

        <rect
          className="graphic-scene__surface graphic-scene__surface--strong"
          height={46}
          rx={13}
          width={170}
          x={215}
          y={338}
        />
        <AppToken index={0} token={appTokens?.[0]} x={252} y={361} />
        <AppToken index={1} selected token={appTokens?.[1]} x={300} y={361} />
        <AppToken index={2} token={appTokens?.[2]} x={348} y={361} />

        <RoutedSignal d="M 300 338 V 308 H 160 Q 148 308 148 296 V 162 Q 148 150 160 150 H 220" />
        <GuideNode className="graphic-scene__signal-node" cx={220} cy={150} radius={5} />
      </DepthLayer>
    </SceneSvg>
  )
}
