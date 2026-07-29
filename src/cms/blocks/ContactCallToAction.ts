import type { Block } from 'payload'

import { linkField } from '@/cms/fields/link'
import { sectionSettings } from '@/cms/fields/sectionSettings'

export const ContactCallToActionBlock: Block = {
  dbName: 'contact',
  slug: 'contactCallToAction',
  labels: {
    singular: 'Contact and call to action',
    plural: 'Contact and call to action blocks',
  },
  fields: [
    {
      name: 'heading',
      type: 'text',
      required: true,
    },
    {
      name: 'content',
      type: 'richText',
    },
    {
      name: 'actions',
      type: 'array',
      maxRows: 3,
      fields: [linkField({ required: true })],
    },
    sectionSettings(),
  ],
}
