import type { Block } from 'payload'

import { simpleLinkFields } from '@/cms/fields/link'
import { sectionSettings } from '@/cms/fields/sectionSettings'

export const OpenSourceProjectsBlock: Block = {
  dbName: 'oss',
  slug: 'openSourceProjects',
  labels: {
    singular: 'Open source projects',
    plural: 'Open source project blocks',
  },
  fields: [
    {
      name: 'heading',
      type: 'text',
      defaultValue: 'Open source',
      required: true,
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
          name: 'summary',
          type: 'textarea',
        },
        {
          name: 'links',
          type: 'array',
          maxRows: 2,
          fields: simpleLinkFields(),
        },
      ],
    },
    sectionSettings(),
  ],
}
