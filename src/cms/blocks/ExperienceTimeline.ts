import type { Block } from 'payload'

import { linkField } from '@/cms/fields/link'
import { sectionSettings } from '@/cms/fields/sectionSettings'

export const ExperienceTimelineBlock: Block = {
  dbName: 'experience',
  slug: 'experienceTimeline',
  labels: {
    singular: 'Experience timeline',
    plural: 'Experience timelines',
  },
  fields: [
    {
      name: 'heading',
      type: 'text',
      defaultValue: 'Experience',
      required: true,
    },
    {
      name: 'items',
      type: 'array',
      minRows: 1,
      fields: [
        {
          name: 'role',
          type: 'text',
          required: true,
        },
        {
          name: 'company',
          type: 'text',
          required: true,
        },
        {
          name: 'period',
          type: 'text',
          admin: {
            description: 'Optional editorial period. Verify it before publishing.',
          },
        },
        {
          name: 'summary',
          type: 'richText',
        },
        linkField({ name: 'companyLink', label: 'Company link' }),
      ],
    },
    sectionSettings(),
  ],
}
