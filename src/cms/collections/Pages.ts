import type { CollectionConfig } from 'payload'

import { authenticated, authenticatedOrPublished } from '@/cms/access'
import { pageBlocks } from '@/cms/blocks'
import { revalidateOnDelete, revalidatePublished } from '@/cms/hooks/revalidate'

const formatSlug = (value: string) =>
  value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')

export const Pages: CollectionConfig = {
  slug: 'pages',
  access: {
    create: authenticated,
    delete: authenticated,
    read: authenticatedOrPublished,
    update: authenticated,
  },
  admin: {
    defaultColumns: ['title', 'slug', 'isHome', '_status', 'updatedAt'],
    useAsTitle: 'title',
  },
  defaultPopulate: {
    isHome: true,
    slug: true,
    title: true,
  },
  hooks: {
    afterChange: [revalidatePublished],
    afterDelete: [revalidateOnDelete],
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      name: 'slug',
      type: 'text',
      index: true,
      required: true,
      unique: true,
      hooks: {
        beforeValidate: [
          ({ data, value }) => {
            if (typeof value === 'string' && value.length > 0) {
              return formatSlug(value)
            }

            return typeof data?.title === 'string' ? formatSlug(data.title) : value
          },
        ],
      },
    },
    {
      name: 'isHome',
      type: 'checkbox',
      defaultValue: false,
      index: true,
      label: 'Use as homepage',
    },
    {
      name: 'layout',
      type: 'blocks',
      blocks: pageBlocks,
      required: true,
    },
    {
      name: 'meta',
      type: 'group',
      fields: [
        {
          name: 'title',
          type: 'text',
          admin: {
            description: 'Optional browser and search title.',
          },
        },
        {
          name: 'description',
          type: 'textarea',
          maxLength: 180,
        },
        {
          name: 'image',
          type: 'upload',
          relationTo: 'media',
        },
        {
          name: 'noIndex',
          type: 'checkbox',
          defaultValue: false,
        },
      ],
    },
  ],
  versions: {
    drafts: {
      autosave: {
        interval: 600,
      },
      schedulePublish: true,
    },
    maxPerDoc: 30,
  },
}
