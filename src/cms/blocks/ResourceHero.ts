import type { Block } from 'payload'

import { sectionSettings } from '@/cms/fields/sectionSettings'

export const ResourceHeroBlock: Block = {
  dbName: 'res_hero',
  slug: 'resourceHero',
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
    sectionSettings(),
  ],
}
