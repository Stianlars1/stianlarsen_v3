export const graphicSceneNames = [
  'originSystem',
  'workArchive',
  'appWindows',
  'resourceRegistry',
  'identityContours',
  'contactSignal',
  'productFlow',
  'resourceHub',
  'contactChannel',
] as const

export type GraphicSceneName = (typeof graphicSceneNames)[number]

export type GraphicSceneMotion = 'interaction' | 'none' | 'once'

export type GraphicSceneTone = 'auto' | 'dark' | 'light'

export type GraphicSceneIntensity = 'balanced' | 'quiet'

export type GraphicToken = {
  alt?: string
  label: string
  src?: string
}

export type SceneComponentProps = {
  className?: string
  tokens?: readonly GraphicToken[]
}

export type GraphicSceneProps = {
  className?: string
  intensity?: GraphicSceneIntensity
  motion?: GraphicSceneMotion
  scene: GraphicSceneName
  tokens?: readonly GraphicToken[]
  tone?: GraphicSceneTone
}
