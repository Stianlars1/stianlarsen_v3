import type { Block } from 'payload'

import { linkField } from '@/cms/fields/link'
import { sectionSettings } from '@/cms/fields/sectionSettings'

export const LinkListBlock: Block = {
  dbName: 'links',
  slug: 'linkList',
  labels: {
    singular: 'Link list',
    plural: 'Link lists',
  },
  fields: [
    {
      name: 'heading',
      type: 'text',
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
        linkField({ required: true }),
        {
          name: 'description',
          type: 'textarea',
        },
      ],
    },
    {
      name: 'columns',
      type: 'select',
      defaultValue: 'one',
      options: [
        { label: 'One column', value: 'one' },
        { label: 'Two columns', value: 'two' },
      ],
    },
    sectionSettings(),
  ],
}
