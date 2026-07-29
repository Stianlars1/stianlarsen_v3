import type { Block } from 'payload'

import { sectionSettings } from '@/cms/fields/sectionSettings'

export const RichTextIntroductionBlock: Block = {
  dbName: 'intro',
  slug: 'richTextIntroduction',
  labels: {
    singular: 'Rich text introduction',
    plural: 'Rich text introductions',
  },
  fields: [
    {
      name: 'heading',
      type: 'text',
    },
    {
      name: 'content',
      type: 'richText',
      required: true,
    },
    sectionSettings(),
  ],
}
