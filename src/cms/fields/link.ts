import type { Field } from 'payload'

type LinkFieldOptions = {
  name?: string
  label?: string
  required?: boolean
}

export const linkField = ({
  name = 'link',
  label = 'Link',
  required = false,
}: LinkFieldOptions = {}): Field => ({
  name,
  label,
  type: 'group',
  fields: [
    {
      name: 'type',
      type: 'radio',
      defaultValue: 'custom',
      options: [
        { label: 'CMS page', value: 'page' },
        { label: 'Custom URL', value: 'custom' },
      ],
      required,
    },
    {
      name: 'label',
      type: 'text',
      required,
    },
    {
      name: 'page',
      type: 'relationship',
      relationTo: 'pages',
      admin: {
        condition: (_, siblingData) => siblingData?.type === 'page',
      },
      required,
    },
    {
      name: 'url',
      type: 'text',
      admin: {
        condition: (_, siblingData) => siblingData?.type === 'custom',
        placeholder: 'https://example.com or /path',
      },
      required,
    },
    {
      name: 'newTab',
      type: 'checkbox',
      defaultValue: false,
      label: 'Open in a new tab',
    },
  ],
})

/* A link destination without a label — for rows and cards whose visible text
   is their title. */
export const linkTargetField = ({ name = 'link' }: { name?: string } = {}): Field => ({
  name,
  label: 'Link',
  type: 'group',
  fields: [
    {
      name: 'type',
      type: 'radio',
      defaultValue: 'custom',
      options: [
        { label: 'CMS page', value: 'page' },
        { label: 'Custom URL', value: 'custom' },
      ],
    },
    {
      name: 'page',
      type: 'relationship',
      relationTo: 'pages',
      admin: {
        condition: (_, siblingData) => siblingData?.type === 'page',
      },
    },
    {
      name: 'url',
      type: 'text',
      admin: {
        condition: (_, siblingData) => siblingData?.type === 'custom',
        placeholder: 'https://example.com or /path',
      },
    },
    {
      name: 'newTab',
      type: 'checkbox',
      defaultValue: false,
      label: 'Open in a new tab',
    },
  ],
})

export const simpleLinkFields = (): Field[] => [
  {
    name: 'label',
    type: 'text',
    required: true,
  },
  {
    name: 'url',
    type: 'text',
    required: true,
  },
  {
    name: 'newTab',
    type: 'checkbox',
    defaultValue: false,
    label: 'Open in a new tab',
  },
]

