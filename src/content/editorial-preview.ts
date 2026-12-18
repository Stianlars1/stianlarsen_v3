import { brisky } from '@/content/brisky'
import { dbhost } from '@/content/dbhost'
import type { Media, Page, SiteSetting } from '@/payload-types'

/* ==========================================================================
   Canonical site content. Consumed by src/seed.ts (writes it into the CMS)
   — the single source of truth for what the five pages contain.
   ========================================================================== */

type RichTextValue = Extract<Page['layout'][number], { blockType: 'prose' }>['content']

type Segment = string | { label: string; newTab?: boolean; url: string }

const textNode = (text: string) => ({
  detail: 0,
  format: 0,
  mode: 'normal',
  style: '',
  text,
  type: 'text',
  version: 1,
})

const linkNode = ({ label, newTab = false, url }: Exclude<Segment, string>) => ({
  children: [textNode(label)],
  direction: 'ltr',
  fields: {
    linkType: 'custom',
    newTab,
    url,
  },
  format: '',
  indent: 0,
  type: 'link',
  version: 2,
})

const paragraph = (...segments: Segment[]) => ({
  children: segments.map((segment) =>
    typeof segment === 'string' ? textNode(segment) : linkNode(segment),
  ),
  direction: 'ltr',
  format: '',
  indent: 0,
  type: 'paragraph',
  version: 1,
})

const richText = (...paragraphs: ReturnType<typeof paragraph>[]): RichTextValue => ({
  root: {
    children: paragraphs,
    direction: 'ltr',
    format: '',
    indent: 0,
    type: 'root',
    version: 1,
  },
})

const previewMedia = (id: number, alt: string, url: string): Media => ({
  alt,
  createdAt: '2026-07-30T00:00:00.000Z',
  filename: url.split('/').at(-1),
  height: 512,
  id,
  mimeType: url.endsWith('.jpg') ? 'image/jpeg' : 'image/png',
  updatedAt: '2026-07-30T00:00:00.000Z',
  url,
  width: 512,
})

const portrait = previewMedia(1, 'Portrait of Stian Larsen', '/preview/stian-photo.jpg')
const stationIcon = previewMedia(2, 'Station app icon', '/preview/station.png')
const frameSnapperIcon = previewMedia(3, 'FrameSnapper app icon', '/preview/framesnapper.png')
const dotViewerIcon = previewMedia(4, 'dotViewer app icon', '/preview/dotviewer.png')
const larsenUtviklingLogo = previewMedia(
  5,
  'Larsen Utvikling logo',
  '/preview/larsen-utvikling.png',
)
const tinifyLogo = previewMedia(6, 'Tinify logo', '/preview/tinify.png')
const dbhostLogo = previewMedia(7, dbhost.logoAlt, '/preview/dbhost.png')
const spissLogo = previewMedia(8, 'Spiss logo', '/preview/spiss.png')
const larsenSkillsLightLogo = previewMedia(
  9,
  'Larsen Skills logo for the light theme',
  '/preview/larsen-skills-light.png',
)
const larsenSkillsDarkLogo = previewMedia(
  10,
  'Larsen Skills logo for the dark theme',
  '/preview/larsen-skills-dark.png',
)

export const previewSettings = {
  id: 1,
  identity: {
    links: [
      {
        id: 'linkedin',
        label: 'LinkedIn',
        newTab: true,
        url: 'https://www.linkedin.com/in/stianlars1',
      },
      { id: 'github', label: 'GitHub', newTab: true, url: 'https://github.com/Stianlars1' },
      {
        id: 'instagram',
        label: 'Instagram',
        newTab: true,
        url: 'https://www.instagram.com/stianlarsen',
      },
      {
        id: 'email',
        label: 'Email',
        newTab: false,
        url: 'mailto:stian.larsen@mac.com',
      },
      { id: 'x', label: '@stianlarsen_', newTab: true, url: 'https://www.x.com/stianlarsen_' },
      { id: 'cv', label: 'CV', newTab: true, url: '/resume.pdf' },
    ],
    location: 'Norway',
    name: 'Stian Larsen',
    portrait,
    workingTitle: 'Full Stack Developer',
  },
  siteName: 'Stian Larsen',
  theme: {
    allowSwitching: true,
    defaultTheme: 'system',
  },
} as SiteSetting

type Layout = Page['layout']
type LayoutBlock = Layout[number]

const settingsDefault = { anchor: null, spacing: 'default' as const }
const settingsTight = { anchor: null, spacing: 'tight' as const }
const anchored = (anchor: string) => ({ anchor, spacing: 'default' as const })

const openSourceItems = [
  ['payload-img-convert', 'https://www.npmjs.com/package/payload-img-convert'],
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
].map(([name, url]) => ({
  id: name.replace(/[^a-z0-9-]+/gi, '-'),
  link: { newTab: true, page: null, type: 'custom' as const, url },
  meta: 'npm',
  title: name,
}))

const experienceItems = [
  {
    description:
      'TypeScript, Next.js, Python and integrations with legacy systems. Building new interfaces and modernizing infrastructure.',
    id: 'sleipner',
    link: {
      newTab: true,
      page: null,
      type: 'custom' as const,
      url: 'https://www.sleipnergroup.com/',
    },
    meta: '2026 -',
    title: 'Full Stack Developer · Sleipner Motor',
  },
  {
    description:
      'Built critical banking services with React and TypeScript on the frontend, Kotlin and Spring Boot on the backend, and AWS underneath.',
    id: 'sparebank1',
    link: {
      newTab: true,
      page: null,
      type: 'custom' as const,
      url: 'https://sparebank1.dev/',
    },
    meta: '2023 - 2025',
    title: 'Full Stack Developer · SpareBank 1 Utvikling',
  },
]

const selectedWorkItems = [
  {
    description: 'Company',
    id: 'larsen-utvikling',
    image: larsenUtviklingLogo,
    link: {
      newTab: true,
      page: null,
      type: 'custom' as const,
      url: 'https://www.larsenutvikling.no',
    },
    title: 'Larsen Utvikling',
  },
  {
    description: 'Product',
    id: 'tinify',
    image: tinifyLogo,
    link: { newTab: true, page: null, type: 'custom' as const, url: 'https://tinify.dev' },
    title: 'Tinify',
  },
  {
    description: dbhost.cardLabel,
    id: 'dbhost',
    image: dbhostLogo,
    link: { newTab: true, page: null, type: 'custom' as const, url: dbhost.url },
    title: dbhost.name,
  },
  {
    description: 'Product',
    id: 'spiss',
    image: spissLogo,
    link: { newTab: true, page: null, type: 'custom' as const, url: 'https://www.spiss.app' },
    title: 'Spiss',
  },
]

export const briskyItem = {
  description: brisky.summary,
  id: brisky.slug,
  image: previewMedia(11, brisky.iconAlt, '/products/brisky/icon.png'),
  link: { newTab: true, page: null, type: 'custom' as const, url: brisky.url },
  meta: 'App',
  title: brisky.name,
}

const macosAppItems = [
  briskyItem,
  {
    description: 'Menu bar control for your local dev servers',
    id: 'station',
    image: stationIcon,
    link: {
      newTab: true,
      page: null,
      type: 'custom' as const,
      url: 'https://www.usestation.app',
    },
    meta: 'App',
    title: 'Station',
  },
  {
    description: 'Frame-accurate captures from any video file',
    id: 'framesnapper',
    image: frameSnapperIcon,
    link: {
      newTab: true,
      page: null,
      type: 'custom' as const,
      url: 'https://www.framesnapper.app',
    },
    meta: 'App',
    title: 'FrameSnapper',
  },
  {
    description: 'Read and edit dotfiles without leaving Finder',
    id: 'dotviewer',
    image: dotViewerIcon,
    link: { newTab: true, page: null, type: 'custom' as const, url: 'https://dotviewer.app' },
    meta: 'App',
    title: 'dotViewer',
  },
]

const contactCallToAction: LayoutBlock = {
  blockType: 'callToAction',
  heading: "Let's talk.",
  id: 'cta',
  link: {
    label: 'stian.larsen@mac.com',
    newTab: false,
    page: null,
    type: 'custom',
    url: 'mailto:stian.larsen@mac.com',
  },
  settings: anchored('contact'),
  text: 'Have a project in mind or want to say hello?',
}

const page = ({
  id,
  isHome = false,
  layout,
  metaDescription,
  slug,
  title,
}: {
  id: number
  isHome?: boolean
  layout: Layout
  metaDescription: string
  slug: string
  title: string
}): Page =>
  ({
    _status: 'published',
    createdAt: '2026-07-30T00:00:00.000Z',
    id,
    isHome,
    layout,
    meta: {
      description: metaDescription,
      noIndex: false,
      title,
    },
    slug,
    title,
    updatedAt: '2026-07-30T00:00:00.000Z',
  }) as Page

export const previewHomePage = page({
  id: 1,
  isHome: true,
  layout: [
    {
      blockType: 'pageHeader',
      description: null,
      id: 'home-header',
      settings: settingsDefault,
      showIdentity: true,
      title: 'Stian Larsen',
    },
    {
      blockType: 'prose',
      content: richText(
        paragraph(
          "I'm Stian, a full stack developer and product maker in Norway. I work across design, frontend and backend engineering - building useful web products and native macOS apps.",
        ),
        paragraph(
          "My journey into technology began in my father's hobby room, where tinkering with computers sparked a lifelong fascination. Today I design and ship my own products under ",
          { label: 'Larsen Utvikling', newTab: true, url: 'https://www.larsenutvikling.no' },
          '.',
        ),
        paragraph(
          'You can reach me at ',
          { label: '@stianlarsen_', newTab: true, url: 'https://www.x.com/stianlarsen_' },
          ', via ',
          { label: 'email', url: 'mailto:stian.larsen@mac.com' },
          ' or see my code on ',
          { label: 'GitHub', newTab: true, url: 'https://github.com/Stianlars1' },
          '.',
        ),
      ),
      id: 'home-intro',
      settings: settingsTight,
    },
    {
      blockType: 'cardGrid',
      heading: 'Selected work',
      id: 'home-work',
      items: selectedWorkItems,
      settings: anchored('work'),
    },
    {
      blockType: 'indexList',
      heading: 'macOS applications',
      id: 'home-apps',
      items: macosAppItems,
      settings: anchored('apps'),
    },
    {
      blockType: 'indexList',
      heading: 'Experience',
      id: 'home-experience',
      items: experienceItems,
      settings: anchored('experience'),
    },
    {
      blockType: 'indexList',
      heading: 'Resources',
      id: 'home-resources',
      items: [
        {
          description:
            'Portable Agent Skills for interface design, motion, accessibility and prototyping.',
          id: 'larsen-skills',
          link: {
            newTab: true,
            page: null,
            type: 'custom',
            url: 'https://github.com/Stianlars1/larsen-skills',
          },
          meta: 'GitHub',
          title: 'Larsen Skills',
        },
        {
          description: 'Use Tinify from code, your editor or CI.',
          id: 'tinify-tools',
          link: { newTab: true, page: null, type: 'custom', url: 'https://tinify.dev/mcp' },
          meta: 'Docs',
          title: 'Tinify developer tools',
        },
      ],
      settings: anchored('resources'),
    },
    {
      blockType: 'indexList',
      heading: 'Open source',
      id: 'home-open-source',
      initialVisible: 5,
      items: openSourceItems,
      settings: anchored('open-source'),
      showAllLabel: 'Show all packages',
      showLessLabel: 'Show fewer packages',
    },
    { ...contactCallToAction, id: 'home-cta' },
  ],
  metaDescription:
    'Stian Larsen is a full stack developer and product maker in Norway, working across design, frontend and backend engineering.',
  slug: 'home',
  title: 'Home',
})

export const previewAboutPage = page({
  id: 2,
  layout: [
    {
      blockType: 'pageHeader',
      description: 'Full stack developer and product maker in Norway.',
      id: 'about-header',
      settings: settingsDefault,
      showIdentity: false,
      title: 'About',
    },
    {
      blockType: 'prose',
      content: richText(
        paragraph(
          "My journey into technology began in my father's hobby room, where tinkering with computers sparked a lifelong fascination.",
        ),
        paragraph(
          'Today I work across design, frontend and backend engineering - building useful web products and native macOS apps under ',
          { label: 'Larsen Utvikling', newTab: true, url: 'https://www.larsenutvikling.no' },
          '.',
        ),
      ),
      id: 'about-story',
      settings: settingsTight,
    },
    {
      blockType: 'figure',
      caption: 'Stian Larsen - full stack developer and product maker in Norway.',
      id: 'about-portrait',
      image: portrait,
      imageDark: null,
      settings: settingsDefault,
      size: 'small',
    },
    {
      blockType: 'indexList',
      heading: 'Experience',
      id: 'about-experience',
      items: experienceItems.map((item) => ({ ...item, id: `about-${item.id}` })),
      settings: anchored('experience'),
    },
    { ...contactCallToAction, id: 'about-cta' },
  ],
  metaDescription:
    'I work across design, frontend and backend engineering - building useful web products and native macOS apps.',
  slug: 'about',
  title: 'About',
})

export const previewWorkPage = page({
  id: 3,
  layout: [
    {
      blockType: 'pageHeader',
      description:
        'Selected products, native apps and developer tools from my work across design and engineering.',
      id: 'work-header',
      settings: settingsDefault,
      showIdentity: false,
      title: 'Work',
    },
    {
      blockType: 'indexList',
      heading: 'Selected work',
      id: 'work-selected',
      items: selectedWorkItems.map(({ description, ...item }) => ({
        ...item,
        id: `work-${item.id}`,
        ...(item.id === 'dbhost'
          ? { description: dbhost.summary, meta: 'Product' }
          : { meta: description }),
      })),
      settings: anchored('selected-work'),
    },
    {
      blockType: 'indexList',
      heading: 'macOS applications',
      id: 'work-apps',
      items: macosAppItems.map((item) => ({ ...item, id: `work-${item.id}` })),
      settings: anchored('apps'),
    },
    {
      blockType: 'indexList',
      heading: 'Open source',
      id: 'work-open-source',
      items: openSourceItems.map((item) => ({ ...item, id: `work-${item.id}` })),
      settings: anchored('open-source'),
    },
    { ...contactCallToAction, id: 'work-cta' },
  ],
  metaDescription:
    'Selected products, native macOS applications and open-source developer tools by Stian Larsen.',
  slug: 'work',
  title: 'Work',
})

export const dbhostTools: LayoutBlock = {
  blockType: 'indexList',
  heading: 'DBHost developer tools',
  description: dbhost.toolsIntro,
  id: 'resources-dbhost',
  items: dbhost.packages.map(({ title, description, url }) => ({
    id: title.slice(1).replace('/', '-'),
    title,
    description,
    link: { newTab: true, page: null, type: 'custom', url },
    meta: 'npm',
  })),
  settings: anchored('dbhost'),
}

export const previewResourcesPage = page({
  id: 4,
  layout: [
    {
      blockType: 'pageHeader',
      description:
        'Open skills, plugins and tools for developers working with interfaces, AI agents and image handling.',
      id: 'resources-header',
      settings: settingsDefault,
      showIdentity: false,
      title: 'Resources',
    },
    {
      blockType: 'indexList',
      command: 'npx skills add Stianlars1/larsen-skills',
      description:
        'Eight portable Agent Skills for interface design, motion, accessibility, visual analysis and prototyping.',
      heading: 'Larsen Skills',
      id: 'resources-larsen-skills',
      items: [
        {
          id: 'larsen-skills-github',
          image: larsenSkillsLightLogo,
          imageDark: larsenSkillsDarkLogo,
          link: {
            newTab: true,
            page: null,
            type: 'custom',
            url: 'https://github.com/Stianlars1/larsen-skills',
          },
          meta: 'GitHub',
          title: 'View on GitHub',
        },
        {
          id: 'larsen-skills-guide',
          link: {
            newTab: true,
            page: null,
            type: 'custom',
            url: 'https://github.com/Stianlars1/larsen-skills#install',
          },
          meta: 'Guide',
          title: 'Read the installation guide',
        },
      ],
      settings: anchored('larsen-skills'),
    },
    {
      blockType: 'indexList',
      description: 'Use Tinify from code, your editor or CI.',
      heading: 'Tinify developer tools',
      id: 'resources-tinify',
      items: [
        {
          command: 'npx -y @tinify-dev/mcp',
          description: 'Five image tools for Claude, Cursor, Codex and other MCP clients.',
          id: 'tinify-mcp',
          link: { newTab: true, page: null, type: 'custom', url: 'https://tinify.dev/mcp' },
          meta: 'MCP',
          title: 'MCP server',
        },
        {
          command: 'npm install @tinify-dev/client',
          description:
            'A zero-dependency client for compression, resize, crop, convert and usage.',
          id: 'tinify-client',
          link: {
            newTab: true,
            page: null,
            type: 'custom',
            url: 'https://www.npmjs.com/package/@tinify-dev/client',
          },
          meta: 'npm',
          title: 'TypeScript client',
        },
        {
          command:
            '/plugin marketplace add Stianlars1/tinify-plugin\n/plugin install tinify@tinify',
          description: 'Tinify tools and a portable image skill bundled as a Claude plugin.',
          id: 'tinify-plugin',
          link: {
            newTab: true,
            page: null,
            type: 'custom',
            url: 'https://github.com/Stianlars1/tinify-plugin',
          },
          meta: 'Plugin',
          title: 'Claude plugin',
        },
        {
          command: 'uses: tinify-dev/compress-action@v1',
          description: 'Check or compress images in CI without hidden git pushes.',
          id: 'tinify-action',
          link: {
            newTab: true,
            page: null,
            type: 'custom',
            url: 'https://github.com/Stianlars1/tinify-compress-action',
          },
          meta: 'CI',
          title: 'GitHub Action',
        },
      ],
      settings: anchored('tinify'),
    },
    dbhostTools,
    {
      blockType: 'prose',
      content: richText(
        paragraph(
          'These resources are open and built to be useful in everyday work. ',
          { label: 'See more projects', url: '/work' },
          ' I build for clients and my own initiatives.',
        ),
      ),
      id: 'resources-closing',
      settings: settingsDefault,
    },
  ],
  metaDescription:
    'Open skills, plugins and tools for developers working with interfaces, AI agents and image handling.',
  slug: 'resources',
  title: 'Resources',
})

export const previewContactPage = page({
  id: 5,
  layout: [
    {
      blockType: 'pageHeader',
      description: 'Have a project in mind or want to say hello?',
      id: 'contact-header',
      settings: settingsDefault,
      showIdentity: false,
      title: 'Contact',
    },
    {
      blockType: 'callToAction',
      heading: "Let's talk.",
      id: 'contact-cta',
      link: {
        label: 'stian.larsen@mac.com',
        newTab: false,
        page: null,
        type: 'custom',
        url: 'mailto:stian.larsen@mac.com',
      },
      settings: settingsTight,
      text: 'The fastest way to reach me is email.',
    },
    {
      blockType: 'indexList',
      heading: 'Elsewhere',
      id: 'contact-elsewhere',
      items: [
        {
          id: 'contact-linkedin',
          link: {
            newTab: true,
            page: null,
            type: 'custom',
            url: 'https://www.linkedin.com/in/stianlars1',
          },
          meta: 'stianlars1',
          title: 'LinkedIn',
        },
        {
          id: 'contact-github',
          link: {
            newTab: true,
            page: null,
            type: 'custom',
            url: 'https://github.com/Stianlars1',
          },
          meta: 'Stianlars1',
          title: 'GitHub',
        },
        {
          id: 'contact-instagram',
          link: {
            newTab: true,
            page: null,
            type: 'custom',
            url: 'https://www.instagram.com/stianlarsen',
          },
          meta: 'stianlarsen',
          title: 'Instagram',
        },
        {
          id: 'contact-x',
          link: { newTab: true, page: null, type: 'custom', url: 'https://www.x.com/stianlarsen_' },
          meta: '@stianlarsen_',
          title: 'X',
        },
        {
          id: 'contact-cv',
          link: { newTab: true, page: null, type: 'custom', url: '/resume.pdf' },
          meta: 'PDF',
          title: 'CV',
        },
      ],
      settings: anchored('elsewhere'),
    },
  ],
  metaDescription: 'Get in touch with Stian Larsen about projects, products or anything else.',
  slug: 'contact',
  title: 'Contact',
})

export const previewPages = [
  previewHomePage,
  previewAboutPage,
  previewWorkPage,
  previewResourcesPage,
  previewContactPage,
]
