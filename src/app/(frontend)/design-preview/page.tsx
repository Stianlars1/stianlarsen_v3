import { notFound } from 'next/navigation'

import { themedImage } from '@/components/blocks/BlockImage'
import { CallToAction } from '@/components/blocks/CallToAction'
import { IndexList, type IndexListItem } from '@/components/blocks/IndexList'
import { PageHeader } from '@/components/blocks/PageHeader'

import { PreviewShell } from './PreviewShell'

export const metadata = {
  robots: {
    follow: false,
    index: false,
  },
  title: 'Design preview',
}

const selectedWork: IndexListItem[] = [
  {
    external: true,
    href: 'https://www.larsenutvikling.no',
    id: 'larsen-utvikling',
    image: themedImage('Larsen Utvikling logo', '/preview/larsen-utvikling.png'),
    meta: 'Company',
    title: 'Larsen Utvikling',
  },
  {
    external: true,
    href: 'https://tinify.dev',
    id: 'tinify',
    image: themedImage('Tinify logo', '/preview/tinify.png'),
    meta: 'Product',
    title: 'Tinify',
  },
  {
    external: true,
    href: 'https://dbhost.app',
    id: 'dbhost',
    image: themedImage('DBHost logo', '/preview/dbhost.png'),
    meta: 'Product',
    title: 'DBHost',
  },
  {
    external: true,
    href: 'https://www.spiss.app',
    id: 'spiss',
    image: themedImage('Spiss logo', '/preview/spiss.png'),
    meta: 'Product',
    title: 'Spiss',
  },
]

const openSource: IndexListItem[] = [
  ['payload-img-convert', 'https://www.npmjs.com/package/payload-img-convert'],
  ['@dbhost-app/cli', 'https://www.npmjs.com/package/@dbhost-app/cli'],
  ['@stianlarsen/copy-to-clipboard', 'https://www.npmjs.com/package/@stianlarsen/copy-to-clipboard'],
  ['@stianlarsen/border-beam', 'https://www.npmjs.com/package/@stianlarsen/border-beam'],
  ['@stianlarsen/meteors', 'https://www.npmjs.com/package/@stianlarsen/meteors'],
  ['@stianlarsen/react-code-preview', 'https://www.npmjs.com/package/@stianlarsen/react-code-preview'],
  ['@stianlarsen/react-fade-effects', 'https://www.npmjs.com/package/@stianlarsen/react-fade-effects'],
  ['@stianlarsen/react-light-beam', 'https://www.npmjs.com/package/@stianlarsen/react-light-beam'],
  [
    '@stianlarsen/react-package-paster',
    'https://www.npmjs.com/package/@stianlarsen/react-package-paster',
  ],
  ['@stianlarsen/react-ui-kit', 'https://www.npmjs.com/package/@stianlarsen/react-ui-kit'],
  ['react-gradient-animation', 'https://www.npmjs.com/package/react-gradient-animation'],
].map(([title, href]) => ({
  external: true,
  href,
  id: title,
  meta: 'npm',
  title,
}))

export default function DesignPreviewWorkPage() {
  if (process.env.NODE_ENV === 'production') {
    notFound()
  }

  return (
    <PreviewShell>
      <PageHeader
        description="Selected products, native apps and developer tools from my work across design and engineering."
        title="Work"
      />
      <IndexList anchor="selected-work" heading="Selected work" items={selectedWork} />
      <IndexList anchor="open-source" heading="Open source" items={openSource} />
      <CallToAction
        heading="Let's talk."
        link={{ href: 'mailto:stian.larsen@mac.com', label: 'stian.larsen@mac.com' }}
        text="Have a project in mind or want to say hello?"
      />
    </PreviewShell>
  )
}
