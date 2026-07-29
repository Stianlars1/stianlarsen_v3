import type { Block } from 'payload'

import { graphicSettings, heroGraphicOptions } from '@/cms/fields/graphicSettings'
import { sectionSettings } from '@/cms/fields/sectionSettings'

export const ResourceHeroBlock: Block = {
  dbName: 'res_hero',
  slug: 'resourceHero',
  imageAltText: 'Resource page hero block preview',
  imageURL: '/block-thumbnails/resource-hero.svg',
  labels: {
    singular: 'Resource page hero',
    plural: 'Resource page heroes',
  },
  fields: [
    {
      name: 'eyebrow',
      type: 'text',
    },
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      name: 'description',
      type: 'textarea',
    },
    graphicSettings({
      allowTokens: true,
      defaultVariant: 'none',
      description: 'Choose a curated illustration that supports the resource page.',
      variants: heroGraphicOptions,
    }),
    sectionSettings(),
  ],
}
