import type { Block } from 'payload'

import { sectionSettings } from '@/cms/fields/sectionSettings'

export const MediaBlock: Block = {
  dbName: 'media_block',
  slug: 'mediaBlock',
  labels: {
    singular: 'Media',
    plural: 'Media blocks',
  },
  fields: [
    {
      name: 'media',
      type: 'upload',
      relationTo: 'media',
      required: true,
    },
    {
      name: 'caption',
      type: 'textarea',
    },
    {
      name: 'presentation',
      type: 'select',
      defaultValue: 'contained',
      options: [
        { label: 'Contained', value: 'contained' },
        { label: 'Wide', value: 'wide' },
        { label: 'Portrait', value: 'portrait' },
      ],
    },
    sectionSettings(),
  ],
}
