import type { Block } from 'payload'

import { sectionSettings } from '@/cms/fields/sectionSettings'

import { resourceLinkFields, resourceThemeMediaFields } from './resourceFields'

export const FeaturedResourceBlock: Block = {
  dbName: 'res_feat',
  slug: 'featuredResource',
  labels: {
    singular: 'Featured resource',
    plural: 'Featured resources',
  },
  fields: [
    resourceThemeMediaFields({ prefix: 'icon', required: true }),
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      name: 'description',
      type: 'textarea',
      required: true,
    },
    {
      name: 'tags',
      type: 'array',
      maxRows: 8,
      fields: [
        {
          name: 'label',
          type: 'text',
          required: true,
        },
      ],
    },
    {
      name: 'command',
      type: 'textarea',
      admin: {
        description: 'Optional command shown with a copy button.',
        rows: 2,
      },
    },
    {
      name: 'links',
      type: 'array',
      maxRows: 4,
      minRows: 1,
      required: true,
      fields: resourceLinkFields(),
    },
    sectionSettings(),
  ],
}
