import { DepthLayer, GuideNode, RoutedSignal, SceneSvg, StippleField } from './scenePrimitives'
import type { SceneComponentProps } from './types'

const contourPaths = [
  'M 118 276 C 88 238 92 178 126 142 C 164 102 226 92 270 116 C 302 134 322 164 330 198 C 338 232 328 274 300 300',
  'M 154 268 C 132 238 134 192 158 164 C 184 134 226 126 258 142 C 282 154 298 180 302 208 C 306 236 294 264 274 284',
  'M 188 258 C 174 238 174 208 190 188 C 206 168 236 164 256 178 C 274 190 282 212 278 234 C 274 252 264 266 250 274',
]

export function IdentityContoursScene({ className }: SceneComponentProps) {
  return (
    <SceneSvg className={className}>
      <DepthLayer level="back">
        <path
          className="graphic-scene__line graphic-scene__line--quiet"
          d="M 44 86 H 556 M 44 314 H 556 M 86 42 V 358 M 514 42 V 358"
        />
        <StippleField columns={9} gap={8} rows={8} x={432} y={78} />
        <path
          className="graphic-scene__line graphic-scene__line--quiet graphic-scene__dash"
          d="M 388 80 C 454 104 488 154 482 212 C 476 272 434 318 370 330"
        />
      </DepthLayer>

      <DepthLayer level="middle">
        {contourPaths.map((path) => (
          <path className="graphic-scene__contour" d={path} key={path} />
        ))}
        <path
          className="graphic-scene__surface"
          d="M 344 126 C 388 106 442 122 466 164 C 490 206 476 264 434 290 C 402 310 360 304 332 280 C 354 246 366 210 360 174 C 358 156 352 140 344 126 Z"
        />
        <path className="graphic-scene__line" d="M 388 168 H 438 M 380 194 H 452 M 382 220 H 430" />
      </DepthLayer>

      <DepthLayer level="front">
        <circle
          className="graphic-scene__orbit graphic-scene__orbit--strong"
          cx={242}
          cy={214}
          r={102}
        />
        <GuideNode className="graphic-scene__signal-node" cx={242} cy={214} radius={7} />
        <RoutedSignal d="M 242 214 H 320 Q 336 214 336 198 V 184 Q 336 168 352 168 H 402" />
        <GuideNode className="graphic-scene__signal-node" cx={402} cy={168} radius={5} />
      </DepthLayer>
    </SceneSvg>
  )
}
