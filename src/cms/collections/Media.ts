import type { CollectionConfig } from 'payload'

import { authenticated } from '@/cms/access'
import { revalidateOnChange, revalidateOnDelete } from '@/cms/hooks/revalidate'

export const Media: CollectionConfig = {
  slug: 'media',
  access: {
    create: authenticated,
    delete: authenticated,
    read: () => true,
    update: authenticated,
  },
  admin: {
    useAsTitle: 'alt',
  },
  hooks: {
    afterChange: [revalidateOnChange],
    afterDelete: [revalidateOnDelete],
  },
  fields: [
    {
      name: 'alt',
      type: 'text',
      required: true,
    },
    {
      name: 'caption',
      type: 'textarea',
    },
  ],
  upload: {
    focalPoint: true,
    imageSizes: [
      {
        name: 'thumbnail',
        width: 480,
        height: 480,
        fit: 'cover',
      },
      {
        name: 'content',
        width: 1280,
        withoutEnlargement: true,
      },
    ],
    mimeTypes: ['image/*'],
    staticDir: 'public/media',
  },
}

