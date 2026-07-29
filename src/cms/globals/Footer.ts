import type { GlobalConfig } from 'payload'

import { authenticated } from '@/cms/access'
import { linkField } from '@/cms/fields/link'

export const Footer: GlobalConfig = {
  slug: 'footer',
  access: {
    read: () => true,
    update: authenticated,
  },
  fields: [
    {
      name: 'heading',
      type: 'text',
    },
    {
      name: 'introduction',
      type: 'textarea',
    },
    {
      name: 'groups',
      type: 'array',
      maxRows: 4,
      fields: [
        {
          name: 'label',
          type: 'text',
          required: true,
        },
        {
          name: 'links',
          type: 'array',
          maxRows: 8,
          fields: [linkField({ required: true })],
        },
      ],
    },
    {
      name: 'legalText',
      type: 'text',
      admin: {
        description: 'Optional compact closing line.',
      },
    },
  ],
}

