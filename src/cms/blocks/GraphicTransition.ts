import type { Block } from 'payload'

import { graphicSettings, transitionGraphicOptions } from '@/cms/fields/graphicSettings'

export const GraphicTransitionBlock: Block = {
  dbName: 'gfx_trans',
  slug: 'graphicTransition',
  imageAltText: 'Graphic transition block preview',
  imageURL: '/block-thumbnails/graphic-transition.svg',
  labels: {
    singular: 'Graphic transition',
    plural: 'Graphic transitions',
  },
  fields: [
    graphicSettings({
      defaultVariant: 'quietFold',
      description: 'Create one controlled visual transition between adjacent sections.',
      variants: transitionGraphicOptions,
    }),
  ],
}
