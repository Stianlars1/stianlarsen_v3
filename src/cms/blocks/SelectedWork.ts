import type { Block } from 'payload'

import { linkField } from '@/cms/fields/link'
import { sectionSettings } from '@/cms/fields/sectionSettings'

export const SelectedWorkBlock: Block = {
  dbName: 'work',
  slug: 'selectedWork',
  labels: {
    singular: 'Selected work',
    plural: 'Selected work blocks',
  },
  fields: [
    {
      name: 'heading',
      type: 'text',
      defaultValue: 'Selected work',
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
          name: 'title',
          type: 'text',
          required: true,
        },
        {
          name: 'summary',
          type: 'textarea',
        },
        {
          name: 'media',
          type: 'upload',
          relationTo: 'media',
        },
        {
          name: 'meta',
          type: 'text',
          admin: {
            description: 'Optional short category or role. Do not use this for unverified claims.',
          },
        },
        linkField({ required: true }),
      ],
    },
    sectionSettings(),
  ],
}
