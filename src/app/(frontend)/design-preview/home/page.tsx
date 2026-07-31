import Image from 'next/image'
import { notFound } from 'next/navigation'

import { themedImage } from '@/components/blocks/BlockImage'
import { CallToAction } from '@/components/blocks/CallToAction'
import { Cards, type CardItem } from '@/components/blocks/Cards'
import { IndexList, type IndexListItem } from '@/components/blocks/IndexList'

import { PreviewShell } from '../PreviewShell'

export const metadata = {
  robots: {
    follow: false,
    index: false,
  },
  title: 'Design preview - Home',
}

const selectedWork: CardItem[] = [
  {
    description: 'Company',
    external: true,
    href: 'https://www.larsenutvikling.no',
    id: 'larsen-utvikling',
    image: themedImage('Larsen Utvikling logo', '/preview/larsen-utvikling.png'),
    title: 'Larsen Utvikling',
  },
  {
    description: 'Product',
    external: true,
    href: 'https://tinify.dev',
    id: 'tinify',
    image: themedImage('Tinify logo', '/preview/tinify.png'),
    title: 'Tinify',
  },
  {
    description: 'Product',
    external: true,
    href: 'https://dbhost.app',
    id: 'dbhost',
    image: themedImage('DBHost logo', '/preview/dbhost.png'),
    title: 'DBHost',
  },
  {
    description: 'Product',
    external: true,
    href: 'https://www.spiss.app',
    id: 'spiss',
    image: themedImage('Spiss logo', '/preview/spiss.png'),
    title: 'Spiss',
  },
]

const macosApps: IndexListItem[] = [
  {
    description: 'Menu bar control for your local dev servers',
    external: true,
    href: 'https://www.usestation.app',
    id: 'station',
    image: themedImage('Station app icon', '/preview/station.png'),
    meta: 'App',
    title: 'Station',
  },
  {
    description: 'Frame-accurate captures from any video file',
    external: true,
    href: 'https://www.framesnapper.app',
    id: 'framesnapper',
    image: themedImage('FrameSnapper app icon', '/preview/framesnapper.png'),
    meta: 'App',
    title: 'FrameSnapper',
  },
  {
    description: 'Read and edit dotfiles without leaving Finder',
    external: true,
    href: 'https://dotviewer.app',
    id: 'dotviewer',
    image: themedImage('dotViewer app icon', '/preview/dotviewer.png'),
    meta: 'App',
    title: 'dotViewer',
  },
]

const experience: IndexListItem[] = [
  {
    description:
      'TypeScript, Next.js, Python and integrations with legacy systems. Building new interfaces and modernizing infrastructure.',
    external: true,
    href: 'https://www.sleipnergroup.com/',
    id: 'sleipner',
    meta: '2026 -',
    title: 'Full Stack Developer · Sleipner Motor',
  },
  {
    description:
      'Built critical banking services with React and TypeScript on the frontend, Kotlin and Spring Boot on the backend, and AWS underneath.',
    external: true,
    href: 'https://sparebank1.dev/',
    id: 'sparebank1',
    meta: '2023 - 2025',
    title: 'Full Stack Developer · SpareBank 1 Utvikling',
  },
]

const resources: IndexListItem[] = [
  {
    description: 'Portable Agent Skills for interface design, motion, accessibility and prototyping.',
    external: true,
    href: 'https://github.com/Stianlars1/larsen-skills',
    id: 'larsen-skills',
    meta: 'GitHub',
    title: 'Larsen Skills',
  },
  {
    description: 'Use Tinify from code, your editor or CI.',
    external: true,
    href: 'https://tinify.dev/mcp',
    id: 'tinify-tools',
    meta: 'Docs',
    title: 'Tinify developer tools',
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

export default function DesignPreviewHomePage() {
  if (process.env.NODE_ENV === 'production') {
    notFound()
  }

  return (
    <PreviewShell variant="home">
      <header className="page-header">
        <div className="identity">
          <span className="identity-avatar">
            <Image alt="" height={44} src="/preview/stian-photo.jpg" width={44} />
          </span>
          <div className="identity-text">
            <h1 className="identity-name">Stian Larsen</h1>
            <p className="identity-role">Full Stack Developer · Norway</p>
          </div>
        </div>
        <div className="rich-text">
          <p>
            I&rsquo;m Stian, a full stack developer and product maker in Norway. I work across
            design, frontend and backend engineering - building useful web products and native
            macOS apps.
          </p>
          <p>
            My journey into technology began in my father&rsquo;s hobby room, where tinkering with
            computers sparked a lifelong fascination. Today I design and ship my own products
            under <a href="https://www.larsenutvikling.no" rel="noreferrer" target="_blank">Larsen Utvikling</a>.
          </p>
          <p>
            You can reach me at{' '}
            <a href="https://www.x.com/litehode" rel="noreferrer" target="_blank">@litehode</a>, via{' '}
            <a href="mailto:stian.larsen@mac.com">email</a> or see my code on{' '}
            <a href="https://github.com/Stianlars1" rel="noreferrer" target="_blank">GitHub</a>.
          </p>
        </div>
      </header>
      <Cards anchor="work" heading="Selected work" items={selectedWork} />
      <IndexList anchor="apps" heading="macOS applications" items={macosApps} />
      <IndexList anchor="experience" heading="Experience" items={experience} />
      <IndexList anchor="resources" heading="Resources" items={resources} />
      <IndexList
        anchor="open-source"
        heading="Open source"
        initialVisible={5}
        items={openSource}
        showAllLabel="Show all packages"
        showLessLabel="Show fewer packages"
      />
      <CallToAction
        heading="Let's talk."
        link={{ href: 'mailto:stian.larsen@mac.com', label: 'stian.larsen@mac.com' }}
        text="Have a project in mind or want to say hello?"
      />
    </PreviewShell>
  )
}
