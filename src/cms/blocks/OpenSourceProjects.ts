import type { Block } from 'payload'

import { linkField, simpleLinkFields } from '@/cms/fields/link'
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
    {
      name: 'initialVisible',
      type: 'number',
      defaultValue: 5,
      label: 'Items visible before expansion',
      min: 3,
      max: 12,
      required: true,
    },
    {
      name: 'showAllLabel',
      type: 'text',
      defaultValue: 'Show all packages',
      required: true,
    },
    {
      name: 'showLessLabel',
      type: 'text',
      defaultValue: 'Show fewer packages',
      required: true,
    },
    linkField({ label: 'Optional archive link', name: 'archiveLink' }),
    sectionSettings(),
  ],
}
