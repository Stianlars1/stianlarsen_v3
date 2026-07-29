import type { Block } from 'payload'

import { linkField } from '@/cms/fields/link'
import { sectionSettings } from '@/cms/fields/sectionSettings'

export const TodayBlock: Block = {
  dbName: 'today',
  slug: 'today',
  labels: {
    singular: 'Today',
    plural: 'Today blocks',
  },
  fields: [
    {
      name: 'heading',
      type: 'text',
      defaultValue: 'Today',
      required: true,
    },
    {
      name: 'content',
      type: 'richText',
      required: true,
    },
    linkField({ name: 'moreLink', label: 'Optional follow-up link' }),
    sectionSettings(),
  ],
}
