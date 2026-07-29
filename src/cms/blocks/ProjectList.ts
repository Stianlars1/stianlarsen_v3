import type { Block } from 'payload'

import { linkField } from '@/cms/fields/link'
import { sectionSettings } from '@/cms/fields/sectionSettings'

export const ProjectListBlock: Block = {
  dbName: 'projects',
  slug: 'projectList',
  labels: {
    singular: 'Compact project list',
    plural: 'Compact project lists',
  },
  fields: [
    {
      name: 'heading',
      type: 'text',
      required: true,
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
          name: 'type',
          type: 'text',
        },
        {
          name: 'summary',
          type: 'textarea',
        },
        linkField(),
      ],
    },
    sectionSettings(),
  ],
}
