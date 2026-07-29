import type {
  GraphicSceneIntensity,
  GraphicSceneMotion,
  GraphicSceneName,
  GraphicSceneTone,
  GraphicToken,
} from '@/components/graphics'
import { resolveMedia, resolveMediaSource } from '@/lib/cms/media'
import type { Media } from '@/payload-types'

type CMSGraphicToken = {
  icon?: Media | null | number
  label: string
}

export const resolveGraphicTokens = (
  tokens?: CMSGraphicToken[] | null,
): GraphicToken[] | undefined => {
  if (!tokens?.length) {
    return undefined
  }

  return tokens.map((token) => {
    const media = resolveMedia(token.icon)

    return {
      alt: media?.alt || token.label,
      label: token.label,
      src: media ? resolveMediaSource(media) : undefined,
    }
  })
}

export const resolveGraphicMotion = (
  motion?: 'interaction' | 'once' | 'static' | null,
): GraphicSceneMotion => (motion === 'static' ? 'none' : (motion ?? 'once'))

export const resolveGraphicTone = (tone?: 'auto' | 'dark' | 'light' | null): GraphicSceneTone =>
  tone ?? 'auto'

export const resolveGraphicIntensity = (
  intensity?: 'balanced' | 'quiet' | null,
): GraphicSceneIntensity => intensity ?? 'quiet'

export const resolveFeatureScene = (
  scene: 'contactChannel' | 'identityPath' | 'macOSStage' | 'productFlow' | 'resourceHub',
): GraphicSceneName => {
  if (scene === 'macOSStage') {
    return 'appWindows'
  }

  if (scene === 'identityPath') {
    return 'identityContours'
  }

  return scene
}
