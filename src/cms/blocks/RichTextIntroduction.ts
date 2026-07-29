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
      name: 'presentation',
      type: 'select',
      defaultValue: 'standard',
      options: [
        { label: 'Standard', value: 'standard' },
        { label: 'Editorial story', value: 'editorial' },
      ],
    },
    {
      name: 'leadParagraph',
      type: 'textarea',
      admin: {
        condition: (_, siblingData) => siblingData.presentation === 'editorial',
        description: 'Optional opening paragraph with a restrained editorial drop cap.',
      },
    },
    {
      name: 'content',
      type: 'richText',
      required: true,
    },
    sectionSettings(),
  ],
}
