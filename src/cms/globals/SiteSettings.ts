import type { GlobalConfig } from 'payload'

import { authenticated } from '@/cms/access'
import { simpleLinkFields } from '@/cms/fields/link'
import { revalidateGlobal } from '@/cms/hooks/revalidate'

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  access: {
    read: () => true,
    update: authenticated,
  },
  hooks: {
    afterChange: [revalidateGlobal],
  },
  fields: [
    {
      name: 'siteName',
      type: 'text',
      defaultValue: 'Stian Larsen',
      required: true,
    },
    {
      name: 'identity',
      type: 'group',
      fields: [
        {
          name: 'name',
          type: 'text',
          required: true,
        },
        {
          name: 'workingTitle',
          type: 'text',
          required: true,
        },
        {
          name: 'location',
          type: 'text',
        },
        {
          name: 'portrait',
          type: 'upload',
          relationTo: 'media',
        },
        {
          name: 'links',
          type: 'array',
          fields: simpleLinkFields(),
        },
      ],
    },
    {
      name: 'theme',
      type: 'group',
      fields: [
        {
          name: 'defaultTheme',
          type: 'select',
          defaultValue: 'system',
          options: [
            { label: 'System', value: 'system' },
            { label: 'Light', value: 'light' },
            { label: 'Dark', value: 'dark' },
          ],
        },
        {
          name: 'allowSwitching',
          type: 'checkbox',
          defaultValue: true,
          label: 'Show theme control',
        },
      ],
    },
  ],
}

