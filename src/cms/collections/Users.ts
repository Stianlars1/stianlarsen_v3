import type { CollectionConfig } from 'payload'

import { authenticated, authenticatedOrFirstUser } from '@/cms/access'

export const Users: CollectionConfig = {
  slug: 'users',
  access: {
    create: authenticatedOrFirstUser,
    delete: authenticated,
    read: authenticated,
    update: authenticated,
  },
  admin: {
    useAsTitle: 'email',
  },
  auth: true,
  fields: [
    {
      name: 'name',
      type: 'text',
    },
  ],
}
