import type { ComponentType } from 'react'

import { AppWindowsScene } from './AppWindowsScene'
import { ContactChannelScene } from './ContactChannelScene'
import { ContactSignalScene } from './ContactSignalScene'
import { IdentityContoursScene } from './IdentityContoursScene'
import { OriginSystemScene } from './OriginSystemScene'
import { ProductFlowScene } from './ProductFlowScene'
import { ResourceHubScene } from './ResourceHubScene'
import { ResourceRegistryScene } from './ResourceRegistryScene'
import { WorkArchiveScene } from './WorkArchiveScene'
import type { GraphicSceneName, GraphicSceneProps, SceneComponentProps } from './types'

const sceneComponents: Record<GraphicSceneName, ComponentType<SceneComponentProps>> = {
  appWindows: AppWindowsScene,
  contactChannel: ContactChannelScene,
  contactSignal: ContactSignalScene,
  identityContours: IdentityContoursScene,
  originSystem: OriginSystemScene,
  productFlow: ProductFlowScene,
  resourceHub: ResourceHubScene,
  resourceRegistry: ResourceRegistryScene,
  workArchive: WorkArchiveScene,
}

const sceneTokenLimits: Partial<Record<GraphicSceneName, number>> = {
  appWindows: 3,
  resourceHub: 2,
  resourceRegistry: 1,
}

function classes(...values: Array<string | undefined>) {
  return values.filter(Boolean).join(' ')
}

export function GraphicScene({
  className,
  intensity = 'quiet',
  motion = 'none',
  scene,
  tokens,
  tone = 'auto',
}: GraphicSceneProps) {
  const Scene = sceneComponents[scene]
  const tokenLimit = sceneTokenLimits[scene]
  const visibleTokens = tokenLimit ? tokens?.slice(0, tokenLimit) : undefined
  const tokenLabel = visibleTokens
    ?.map((token) => token.alt || token.label)
    .filter(Boolean)
    .join(', ')

  return (
    <div
      aria-hidden={tokenLabel ? undefined : true}
      aria-label={tokenLabel || undefined}
      className={classes(
        'graphic-scene',
        `graphic-scene--intensity-${intensity}`,
        `graphic-scene--tone-${tone}`,
        `graphic-scene--motion-${motion}`,
        className,
      )}
      data-graphic-scene={scene}
      role={tokenLabel ? 'img' : undefined}
    >
      <Scene tokens={visibleTokens} />
    </div>
  )
}
