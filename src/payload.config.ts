import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { vercelBlobStorage } from '@payloadcms/storage-vercel-blob'
import path from 'node:path'
import { buildConfig } from 'payload'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

import { Media } from '@/cms/collections/Media'
import { Pages } from '@/cms/collections/Pages'
import { Users } from '@/cms/collections/Users'
import { Navigation } from '@/cms/globals/Navigation'
import { SiteSettings } from '@/cms/globals/SiteSettings'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  admin: {
    importMap: {
      baseDir: path.resolve(dirname),
    },
    meta: {
      titleSuffix: '- Stian Larsen',
    },
    user: Users.slug,
  },
  bin: [
    {
      key: 'seed',
      scriptPath: path.resolve(dirname, 'seed.ts'),
    },
  ],
  collections: [Users, Media, Pages],
  db: postgresAdapter({
    pool: {
      connectionString: process.env.DATABASE_URL || '',
    },
    push: false,
  }),
  editor: lexicalEditor(),
  globals: [SiteSettings, Navigation],
  plugins: [
    vercelBlobStorage({
      addRandomSuffix: true,
      alwaysInsertFields: true,
      collections: {
        media: {
          /* Media is public (read: () => true), so routing every file through
             Payload only put a function, a database lookup and a Blob head()
             call in front of each image — seconds on a cold start. With this
             flag, file URLs point at the Blob CDN directly. */
          disablePayloadAccessControl: true,
          prefix: '',
        },
      },
      enabled: Boolean(process.env.BLOB_READ_WRITE_TOKEN),
      token: process.env.BLOB_READ_WRITE_TOKEN,
    }),
  ],
  secret: process.env.PAYLOAD_SECRET || '',
  /* No serverURL on purpose. Payload prefixes every admin REST call with it, so
     a value that does not match the origin the admin is served from (a custom
     domain, a *.vercel.app URL, a preview deployment) sends those calls
     cross-origin and the upload drawers hang. Leaving it undefined keeps every
     admin request relative and therefore correct on all of them. Absolute URLs
     for page metadata come from NEXT_PUBLIC_SERVER_URL in the frontend layout. */
  sharp,
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
})
