import type { GlobalConfig } from 'payload'

import { authenticated } from '@/cms/access'
import { linkField } from '@/cms/fields/link'

export const Navigation: GlobalConfig = {
  slug: 'navigation',
  access: {
    read: () => true,
    update: authenticated,
  },
  fields: [
    {
      name: 'items',
      type: 'array',
      maxRows: 7,
      fields: [
        linkField({ required: true }),
        {
          name: 'description',
          type: 'text',
          maxLength: 90,
          admin: {
            description: 'Optional context shown when this item opens a child menu.',
          },
        },
        {
          name: 'children',
          type: 'array',
          maxRows: 8,
          fields: [
            linkField({ required: true }),
            {
              name: 'description',
              type: 'text',
              maxLength: 90,
            },
          ],
        },
      ],
    },
  ],
}
