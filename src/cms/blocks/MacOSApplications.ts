import type { Block } from 'payload'

import { linkField } from '@/cms/fields/link'
import { sectionSettings } from '@/cms/fields/sectionSettings'

export const MacOSApplicationsBlock: Block = {
  dbName: 'mac_apps',
  slug: 'macOSApplications',
  labels: {
    singular: 'macOS applications',
    plural: 'macOS application blocks',
  },
  fields: [
    {
      name: 'heading',
      type: 'text',
      defaultValue: 'macOS applications',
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
        {
          name: 'name',
          type: 'text',
          required: true,
        },
        {
          name: 'tagline',
          type: 'textarea',
        },
        {
          name: 'icon',
          type: 'upload',
          relationTo: 'media',
        },
        linkField({ required: true }),
      ],
    },
    sectionSettings(),
  ],
}
