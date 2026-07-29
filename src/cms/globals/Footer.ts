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
    {
      name: 'presentation',
      type: 'group',
      label: 'Presentation',
      admin: {
        description: 'Choose the footer surface and its restrained graphic treatment.',
      },
      fields: [
        {
          name: 'surface',
          type: 'select',
          defaultValue: 'auto',
          options: [
            { label: 'Automatic', value: 'auto' },
            { label: 'Light', value: 'light' },
            { label: 'Dark', value: 'dark' },
          ],
          required: true,
        },
        {
          name: 'graphic',
          type: 'select',
          defaultValue: 'none',
          options: [
            { label: 'None', value: 'none' },
            { label: 'Identity signal', value: 'identitySignal' },
          ],
          required: true,
        },
      ],
    },
  ],
}
