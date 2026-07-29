import type { Block } from 'payload'

import { simpleLinkFields } from '@/cms/fields/link'
import { sectionSettings } from '@/cms/fields/sectionSettings'

export const ResourcesBlock: Block = {
  dbName: 'resources',
  slug: 'resources',
  labels: {
    singular: 'Resources',
    plural: 'Resource blocks',
  },
  fields: [
    {
      name: 'heading',
      type: 'text',
      defaultValue: 'Resources',
      required: true,
    },
    {
      name: 'introduction',
      type: 'richText',
    },
    {
      name: 'items',
      type: 'array',
      minRows: 1,
      fields: [
        {
          name: 'name',
          type: 'text',
          required: true,
        },
        {
          name: 'description',
          type: 'textarea',
        },
        {
          name: 'links',
          type: 'array',
          minRows: 1,
          fields: simpleLinkFields(),
        },
      ],
    },
    sectionSettings(),
  ],
}
