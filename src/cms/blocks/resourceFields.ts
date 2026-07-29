import type { Field } from 'payload'

export const resourceThemeMediaFields = ({
  prefix,
  required = false,
}: {
  prefix: string
  required?: boolean
}): Field => ({
  type: 'row',
  fields: [
    {
      name: `${prefix}OnLight`,
      type: 'upload',
      relationTo: 'media',
      required,
      admin: {
        width: '50%',
        description: 'Media shown on light surfaces.',
      },
    },
    {
      name: `${prefix}OnDark`,
      type: 'upload',
      relationTo: 'media',
      required,
      admin: {
        width: '50%',
        description: 'Media shown on dark surfaces.',
      },
    },
  ],
})

export const resourceLinkFields = ({
  openInNewTabByDefault = true,
  required = true,
}: {
  openInNewTabByDefault?: boolean
  required?: boolean
} = {}): Field[] => [
  {
    name: 'label',
    type: 'text',
    required,
  },
  {
    name: 'url',
    type: 'text',
    required,
  },
  {
    name: 'newTab',
    type: 'checkbox',
    defaultValue: openInNewTabByDefault,
    label: 'Open in a new tab',
  },
]
