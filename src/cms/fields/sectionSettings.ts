import type { Field } from 'payload'

export const sectionSettings = (): Field => ({
  name: 'settings',
  label: 'Composition',
  type: 'group',
  fields: [
    {
      name: 'anchor',
      type: 'text',
      admin: {
        description: 'Optional in-page anchor. Use lowercase words separated by hyphens.',
      },
    },
    {
      name: 'width',
      type: 'select',
      defaultValue: 'content',
      options: [
        { label: 'Narrow prose', value: 'narrow' },
        { label: 'Content', value: 'content' },
        { label: 'Wide', value: 'wide' },
      ],
    },
    {
      name: 'surface',
      type: 'select',
      defaultValue: 'default',
      options: [
        { label: 'Default', value: 'default' },
        { label: 'Subtle', value: 'subtle' },
        { label: 'Inverse', value: 'inverse' },
      ],
    },
    {
      name: 'spacing',
      type: 'select',
      defaultValue: 'regular',
      options: [
        { label: 'Compact', value: 'compact' },
        { label: 'Regular', value: 'regular' },
        { label: 'Generous', value: 'generous' },
      ],
    },
  ],
})

