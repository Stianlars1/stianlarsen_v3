import type { Access } from 'payload'

export const authenticated: Access = ({ req }) => Boolean(req.user)

export const authenticatedOrFirstUser: Access = async ({ req }) => {
  if (req.user) {
    return true
  }

  const existingUsers = await req.payload.count({
    collection: 'users',
    overrideAccess: true,
  })

  return existingUsers.totalDocs === 0
}

export const authenticatedOrPublished: Access = ({ req }) => {
  if (req.user) {
    return true
  }

  return {
    _status: {
      equals: 'published',
    },
  }
}
