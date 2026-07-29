import {
  DepthLayer,
  EndpointChip,
  GuideNode,
  RoutedSignal,
  SceneSvg,
  StippleField,
} from './scenePrimitives'
import type { SceneComponentProps } from './types'

export function ResourceHubScene({ className, tokens }: SceneComponentProps) {
  const endpoints = tokens?.slice(0, 2)

  return (
    <SceneSvg className={className}>
      <DepthLayer level="back">
        <path
          className="graphic-scene__line graphic-scene__line--quiet"
          d="M 44 96 H 556 M 44 304 H 556 M 92 42 V 358 M 508 42 V 358"
        />
        <StippleField columns={13} gap={8} rows={6} x={102} y={260} />
        <circle className="graphic-scene__orbit" cx={240} cy={206} r={92} />
      </DepthLayer>

      <DepthLayer level="middle">
        <path
          className="graphic-scene__surface graphic-scene__surface--strong"
          d="M 164 228 L 238 186 L 312 228 L 238 270 Z"
        />
        <path
          className="graphic-scene__surface graphic-scene__surface--raised"
          d="M 182 184 L 238 152 L 294 184 L 238 216 Z"
        />
        <path className="graphic-scene__surface" d="M 198 148 L 238 124 L 278 148 L 238 172 Z" />
        <path className="graphic-scene__line" d="M 198 148 V 190 L 238 214 L 278 190 V 148" />

        <EndpointChip token={endpoints?.[0]} x={444} y={154} />
        <EndpointChip token={endpoints?.[1]} x={444} y={258} />
      </DepthLayer>

      <DepthLayer level="front">
        <RoutedSignal d="M 278 190 H 340 Q 354 190 354 176 V 168 Q 354 154 368 154 H 407 M 354 190 V 244 Q 354 258 368 258 H 407" />
        <GuideNode className="graphic-scene__signal-node" cx={407} cy={154} radius={5} />
        <GuideNode className="graphic-scene__signal-node" cx={407} cy={258} radius={5} />
      </DepthLayer>
    </SceneSvg>
  )
}
