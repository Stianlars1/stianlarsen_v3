import type { GlobalConfig } from 'payload'

import { authenticated } from '@/cms/access'
import { linkField } from '@/cms/fields/link'
import { revalidateGlobal } from '@/cms/hooks/revalidate'

export const Navigation: GlobalConfig = {
  slug: 'navigation',
  access: {
    read: () => true,
    update: authenticated,
  },
  hooks: {
    afterChange: [revalidateGlobal],
  },
  fields: [
    {
      name: 'items',
      type: 'array',
      maxRows: 7,
      fields: [linkField({ required: true })],
    },
  ],
}
