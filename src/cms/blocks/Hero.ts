import type { Block } from 'payload'

import { graphicSettings, heroGraphicOptions } from '@/cms/fields/graphicSettings'
import { linkField } from '@/cms/fields/link'
import { sectionSettings } from '@/cms/fields/sectionSettings'

export const HeroBlock: Block = {
  dbName: 'hero',
  slug: 'hero',
  imageAltText: 'Hero and identity block preview',
  imageURL: '/block-thumbnails/hero.svg',
  labels: {
    singular: 'Hero and identity',
    plural: 'Hero and identity',
  },
  fields: [
    {
      name: 'headline',
      type: 'textarea',
      required: true,
    },
    {
      name: 'body',
      type: 'richText',
    },
    {
      name: 'showIdentity',
      type: 'checkbox',
      defaultValue: true,
      label: 'Show the identity panel',
    },
    {
      name: 'actions',
      type: 'array',
      maxRows: 2,
      fields: [linkField({ required: true })],
    },
    graphicSettings({
      allowTokens: true,
      defaultVariant: 'none',
      description: 'Choose a page-relevant hero illustration or leave the hero unadorned.',
      variants: heroGraphicOptions,
    }),
    sectionSettings(),
  ],
}
