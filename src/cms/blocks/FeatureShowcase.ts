import type { Block } from 'payload'

import {
  featureGraphicOptions,
  graphicSettings,
  graphicTokenFields,
} from '@/cms/fields/graphicSettings'
import { linkField } from '@/cms/fields/link'
import { sectionSettings } from '@/cms/fields/sectionSettings'

export const FeatureShowcaseBlock: Block = {
  dbName: 'feat_show',
  slug: 'featureShowcase',
  imageAltText: 'Feature showcase block preview',
  imageURL: '/block-thumbnails/feature-showcase.svg',
  labels: {
    singular: 'Feature showcase',
    plural: 'Feature showcases',
  },
  fields: [
    {
      name: 'heading',
      type: 'text',
    },
    {
      name: 'introduction',
      type: 'richText',
    },
    graphicSettings({
      allowInteraction: true,
      defaultVariant: 'productFlow',
      defaultTone: 'dark',
      description: 'Set the shared tone, motion and intensity for the card scenes below.',
      hideVariant: true,
      label: 'Scene behavior',
      variants: featureGraphicOptions,
    }),
    {
      name: 'cards',
      type: 'array',
      label: 'Editorial cards',
      minRows: 2,
      maxRows: 3,
      required: true,
      admin: {
        description: 'Use two or three concise cards that the scene can reinforce.',
      },
      fields: [
        {
          name: 'title',
          type: 'text',
          required: true,
        },
        {
          name: 'description',
          type: 'textarea',
        },
        {
          name: 'scene',
          type: 'select',
          defaultValue: 'productFlow',
          options: featureGraphicOptions,
          required: true,
        },
        {
          name: 'tokens',
          type: 'array',
          maxRows: 3,
          admin: {
            description: 'Optional app, package or project identities used inside this scene.',
          },
          fields: graphicTokenFields,
        },
        linkField({ label: 'Optional card link' }),
      ],
    },
    linkField({ label: 'Optional link' }),
    sectionSettings(),
  ],
}
