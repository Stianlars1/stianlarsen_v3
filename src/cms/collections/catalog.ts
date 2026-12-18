import type { CollectionConfig, Field } from 'payload'
import { authenticated, authenticatedOrPublished } from '@/cms/access'
import { revalidateOnChange, revalidateOnDelete } from '@/cms/hooks/revalidate'
import { imageFields } from '@/cms/fields/image'

const publishing = {
  access: {
    read: authenticatedOrPublished,
    create: authenticated,
    update: authenticated,
    delete: authenticated,
  },
  // A draft can precede an unpublish, so previousDoc alone cannot tell whether
  // the public record changed. Always expire the published catalog on save.
  hooks: { afterChange: [revalidateOnChange], afterDelete: [revalidateOnDelete] },
  versions: { drafts: true, maxPerDoc: 30 },
} satisfies Partial<CollectionConfig>

function placement(): Field[] {
  return [
    {
      name: 'featured',
      label: 'Feature on homepage',
      type: 'checkbox',
      defaultValue: false,
      admin: { position: 'sidebar' },
    },
    {
      name: 'position',
      type: 'number',
      defaultValue: 100,
      required: true,
      admin: { position: 'sidebar', description: 'Lower numbers appear first.' },
    },
  ]
}

const url = (name: string, required = false): Field => ({
  name,
  type: 'text',
  required,
  validate: (value: string | null | undefined) => {
    if (!value) return required ? 'Enter a URL.' : true
    return (URL.canParse(value) && new URL(value).protocol === 'https:') || 'Use a full HTTPS URL.'
  },
})
const links = (): Field => ({
  name: 'links',
  type: 'array',
  fields: [{ name: 'label', type: 'text', required: true }, url('url', true)],
})
const upload = (name: string, required = false): Field => ({
  name,
  type: 'upload',
  relationTo: 'media',
  required,
  filterOptions: { mimeType: { like: 'image/' } },
})

export const Projects: CollectionConfig = {
  ...publishing,
  slug: 'projects',
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'category', 'featured', 'position', '_status'],
  },
  fields: [
    { name: 'name', type: 'text', required: true },
    {
      name: 'slug',
      type: 'text',
      unique: true,
      required: true,
      admin: { description: 'Public URL under /products. Keep stable after publishing.' },
      hooks: {
        beforeValidate: [
          ({ value, data, originalDoc }) =>
            (value || originalDoc?.slug || data?.name || '')
              .toLowerCase()
              .replace(/[^a-z0-9]+/g, '-')
              .replace(/^-|-$/g, ''),
        ],
      },
      validate: (value: string | null | undefined) =>
        (!!value && /^[a-z0-9]+(-[a-z0-9]+)*$/.test(value)) || 'Enter a product slug.',
    },
    {
      name: 'category',
      type: 'select',
      required: true,
      options: ['Mac apps', 'Web apps', 'Developer tools'],
    },
    ...placement(),
    { name: 'summary', type: 'textarea', required: true },
    { name: 'tagline', type: 'text' },
    { name: 'purpose', label: 'Why I built it', type: 'textarea', required: true },
    { name: 'detail', label: 'Under the hood', type: 'textarea', required: true },
    url('url', true),
    url('download'),
    { name: 'action', label: 'Button label', type: 'text' },
    { name: 'price', type: 'text' },
    { name: 'platform', type: 'text' },
    {
      name: 'spec',
      type: 'group',
      fields: [
        { name: 'label', type: 'text' },
        { name: 'value', type: 'text' },
      ],
    },
    { name: 'logo', type: 'group', fields: imageFields() },
    {
      name: 'gallery',
      type: 'array',
      required: true,
      minRows: 1,
      admin: { description: 'First image is the cover. Drag to reorder.' },
      fields: [upload('image', true)],
    },
    { name: 'note', label: 'Gallery caption', type: 'textarea' },
    {
      name: 'demo',
      type: 'upload',
      relationTo: 'media',
      filterOptions: { mimeType: { equals: 'video/mp4' } },
    },
    { name: 'toolsIntro', label: 'Introduction to linked resources', type: 'textarea' },
    links(),
    {
      name: 'meta',
      type: 'group',
      fields: [
        { name: 'title', type: 'text' },
        { name: 'description', type: 'textarea' },
        upload('image'),
        {
          name: 'applicationCategory',
          type: 'text',
          admin: { description: 'Optional Schema.org software category.' },
        },
      ],
    },
  ],
}

export const Resources: CollectionConfig = {
  ...publishing,
  slug: 'resources',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'kind', 'project', 'featured', 'position', '_status'],
  },
  fields: [
    { name: 'title', type: 'text', required: true },
    {
      name: 'kind',
      type: 'text',
      required: true,
      admin: { description: 'For example npm, MCP, GitHub or Guide.' },
    },
    { name: 'description', type: 'textarea' },
    url('url', true),
    {
      name: 'project',
      type: 'relationship',
      relationTo: 'projects',
      admin: { description: 'Also show this resource on the linked product page.' },
    },
    { name: 'openSource', type: 'checkbox', label: 'Group under Open source' },
    ...placement(),
    { name: 'command', type: 'textarea', label: 'Copyable command' },
    { name: 'linkLabel', type: 'text' },
    links(),
    { name: 'logo', type: 'group', fields: imageFields() },
  ],
}
