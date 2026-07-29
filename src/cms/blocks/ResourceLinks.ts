import type { Block, TextFieldValidation } from 'payload'

import { sectionSettings } from '@/cms/fields/sectionSettings'

import { resourceThemeMediaFields } from './resourceFields'

const validateFooterLabel: TextFieldValidation = (value, { siblingData }) => {
  const footer = siblingData as { url?: null | string }

  return value || !footer.url ? true : 'Add a label for the footer link.'
}

const validateFooterURL: TextFieldValidation = (value, { siblingData }) => {
  const footer = siblingData as { label?: null | string }

  return value || !footer.label ? true : 'Add a URL for the footer link.'
}

export const ResourceLinksBlock: Block = {
  dbName: 'res_links',
  slug: 'resourceLinks',
  labels: {
    singular: 'Resource links',
    plural: 'Resource link sections',
  },
  fields: [
    {
      name: 'eyebrow',
      type: 'text',
    },
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      name: 'description',
      type: 'textarea',
    },
    resourceThemeMediaFields({ prefix: 'headerIcon' }),
    {
      name: 'headerIconPlacement',
      type: 'select',
      defaultValue: 'start',
      options: [
        { label: 'Beside the title', value: 'start' },
        { label: 'Top right', value: 'end' },
      ],
    },
    {
      name: 'contentWidth',
      type: 'select',
      defaultValue: 'wide',
      options: [
        { label: 'Wide', value: 'wide' },
        { label: 'Compact', value: 'compact' },
      ],
    },
    {
      name: 'showNumbers',
      type: 'checkbox',
      defaultValue: true,
    },
    {
      name: 'links',
      type: 'array',
      minRows: 1,
      required: true,
      fields: [
        resourceThemeMediaFields({ prefix: 'icon' }),
        {
          name: 'title',
          type: 'text',
          required: true,
        },
        {
          name: 'description',
          type: 'textarea',
          required: true,
        },
        {
          name: 'category',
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
          defaultValue: true,
          label: 'Open in a new tab',
        },
        {
          name: 'command',
          type: 'textarea',
          admin: {
            description: 'Optional command shown with a copy button.',
            rows: 2,
          },
        },
      ],
    },
    {
      name: 'footer',
      type: 'group',
      label: 'Optional footer',
      fields: [
        {
          name: 'textBefore',
          type: 'textarea',
        },
        {
          name: 'label',
          type: 'text',
          validate: validateFooterLabel,
        },
        {
          name: 'url',
          type: 'text',
          validate: validateFooterURL,
        },
        {
          name: 'newTab',
          type: 'checkbox',
          defaultValue: false,
          label: 'Open in a new tab',
        },
        {
          name: 'textAfter',
          type: 'textarea',
        },
      ],
    },
    sectionSettings(),
  ],
}
