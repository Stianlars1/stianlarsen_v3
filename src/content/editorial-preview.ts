import type { Footer, Media, Navigation, Page, SiteSetting } from '@/payload-types'

type RichTextValue = NonNullable<Extract<Page['layout'][number], { blockType: 'hero' }>['body']>

const richText = (...paragraphs: string[]): RichTextValue => ({
  root: {
    children: paragraphs.map((text) => ({
      children: [
        {
          detail: 0,
          format: 0,
          mode: 'normal',
          style: '',
          text,
          type: 'text',
          version: 1,
        },
      ],
      direction: 'ltr',
      format: '',
      indent: 0,
      type: 'paragraph',
      version: 1,
    })),
    direction: 'ltr',
    format: '',
    indent: 0,
    type: 'root',
    version: 1,
  },
})

const previewMedia = (id: number, alt: string, url: string): Media => ({
  alt,
  createdAt: '2026-07-29T00:00:00.000Z',
  filename: url.split('/').at(-1),
  height: 512,
  id,
  mimeType: url.endsWith('.jpg') ? 'image/jpeg' : 'image/png',
  updatedAt: '2026-07-29T00:00:00.000Z',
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
const dbhostLogo = previewMedia(7, 'DBHost logo', '/preview/dbhost.png')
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
const tinifyHighContrastLightLogo = previewMedia(
  11,
  'Tinify high contrast logo for the light theme',
  '/preview/tinify-high-contrast-light.png',
)
const tinifyHighContrastDarkLogo = previewMedia(
  12,
  'Tinify high contrast logo for the dark theme',
  '/preview/tinify-high-contrast-dark.png',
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
      { id: 'x', label: '@litehode', newTab: true, url: 'https://www.x.com/litehode' },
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

export const previewNavigation = {
  id: 1,
  items: [
    {
      id: 'about',
      link: { label: 'About', newTab: false, type: 'custom', url: '/about' },
    },
    {
      id: 'work',
      link: { label: 'Work', newTab: false, type: 'custom', url: '/work' },
    },
    {
      id: 'apps',
      link: { label: 'Apps', newTab: false, type: 'custom', url: '/apps' },
    },
    {
      id: 'resources',
      link: { label: 'Resources', newTab: false, type: 'custom', url: '/resources' },
    },
    {
      id: 'contact',
      link: { label: 'Contact', newTab: false, type: 'custom', url: '/contact' },
    },
  ],
} as Navigation

export const previewFooter = {
  groups: [
    {
      id: 'explore',
      label: 'Explore',
      links: [
        {
          id: 'footer-about',
          link: { label: 'About', newTab: false, type: 'custom', url: '/about' },
        },
        {
          id: 'footer-work',
          link: { label: 'Work', newTab: false, type: 'custom', url: '/work' },
        },
        {
          id: 'footer-apps',
          link: { label: 'Apps', newTab: false, type: 'custom', url: '/apps' },
        },
        {
          id: 'footer-resources',
          link: {
            label: 'Resources',
            newTab: false,
            type: 'custom',
            url: '/resources',
          },
        },
        {
          id: 'footer-contact',
          link: { label: 'Contact', newTab: false, type: 'custom', url: '/contact' },
        },
      ],
    },
  ],
  heading: 'Stian Larsen',
  id: 1,
  introduction: 'Full stack developer and product maker in Norway.',
  legalText: null,
  presentation: {
    graphic: 'identitySignal',
    surface: 'dark',
  },
} as Footer

export const previewPage = {
  _status: 'published',
  createdAt: '2026-07-29T00:00:00.000Z',
  id: 1,
  isHome: true,
  layout: [
    {
      actions: [],
      blockType: 'hero',
      body: richText(
        'I work across design, frontend and backend engineering - building useful web products and native macOS apps.',
      ),
      headline: "I'm Stian, a full stack developer and product maker in Norway.",
      graphic: {
        intensity: 'quiet',
        motion: 'once',
        tone: 'dark',
        tokens: [],
        variant: 'originSystem',
      },
      id: 'preview-hero',
      settings: {
        anchor: 'about',
        spacing: 'generous',
        surface: 'default',
        width: 'content',
      },
      showIdentity: true,
    },
    {
      blockType: 'today',
      content: richText(
        "My journey into technology began in my father's hobby room, where tinkering with computers sparked a lifelong fascination.",
      ),
      heading: 'Today',
      id: 'preview-today',
      settings: {
        spacing: 'regular',
        surface: 'default',
        width: 'narrow',
      },
    },
    {
      blockType: 'selectedWork',
      heading: 'Selected work',
      id: 'preview-work',
      items: [
        {
          id: 'larsen-utvikling',
          link: {
            label: 'Visit Larsen Utvikling',
            newTab: true,
            type: 'custom',
            url: 'https://www.larsenutvikling.no',
          },
          media: larsenUtviklingLogo,
          meta: 'Company',
          title: 'Larsen Utvikling',
        },
        {
          id: 'tinify',
          link: {
            label: 'Visit Tinify',
            newTab: true,
            type: 'custom',
            url: 'https://tinify.dev',
          },
          media: tinifyLogo,
          meta: 'Product',
          title: 'Tinify',
        },
        {
          id: 'dbhost',
          link: {
            label: 'Visit DBHost',
            newTab: true,
            type: 'custom',
            url: 'https://dbhost.app',
          },
          media: dbhostLogo,
          meta: 'Product',
          title: 'DBHost',
        },
        {
          id: 'spiss',
          link: {
            label: 'Visit Spiss',
            newTab: true,
            type: 'custom',
            url: 'https://www.spiss.app',
          },
          media: spissLogo,
          meta: 'Product',
          title: 'Spiss',
        },
      ],
      settings: {
        anchor: 'work',
        spacing: 'generous',
        surface: 'default',
        width: 'wide',
      },
    },
    {
      blockType: 'macOSApplications',
      heading: 'macOS applications',
      id: 'preview-apps',
      items: [
        {
          icon: stationIcon,
          id: 'station',
          link: {
            label: 'Visit Station',
            newTab: true,
            type: 'custom',
            url: 'https://www.usestation.app',
          },
          name: 'Station',
        },
        {
          icon: frameSnapperIcon,
          id: 'framesnapper',
          link: {
            label: 'Visit FrameSnapper',
            newTab: true,
            type: 'custom',
            url: 'https://www.framesnapper.app',
          },
          name: 'FrameSnapper',
        },
        {
          icon: dotViewerIcon,
          id: 'dotviewer',
          link: {
            label: 'Visit dotViewer',
            newTab: true,
            type: 'custom',
            url: 'https://dotviewer.app',
          },
          name: 'dotViewer',
        },
      ],
      settings: {
        anchor: 'apps',
        spacing: 'regular',
        surface: 'default',
        width: 'wide',
      },
    },
    {
      blockType: 'experienceTimeline',
      heading: 'Experience',
      id: 'preview-experience',
      items: [
        {
          companyLink: {
            label: 'Visit Sleipner Motor',
            newTab: true,
            type: 'custom',
            url: 'https://www.sleipnergroup.com/',
          },
          company: 'Sleipner Motor',
          id: 'sleipner',
          period: '2026 -',
          role: 'Full Stack Developer',
          summary: richText(
            'TypeScript, Next.js, Python and integrations with legacy systems. Building new interfaces and modernizing infrastructure.',
          ),
        },
        {
          companyLink: {
            label: 'Visit SpareBank 1 Utvikling',
            newTab: true,
            type: 'custom',
            url: 'https://sparebank1.dev/',
          },
          company: 'SpareBank 1 Utvikling',
          id: 'sparebank1',
          period: '2023 - 2025',
          role: 'Full Stack Developer',
          summary: richText(
            'Built critical banking services with React and TypeScript on the frontend, Kotlin and Spring Boot on the backend, and AWS underneath.',
          ),
        },
      ],
      settings: {
        spacing: 'regular',
        surface: 'default',
        width: 'content',
      },
    },
    {
      blockType: 'resources',
      heading: 'Resources',
      id: 'preview-resources',
      items: [
        {
          id: 'larsen-skills',
          links: [
            {
              id: 'larsen-skills-link',
              label: 'View Larsen Skills',
              newTab: true,
              url: 'https://github.com/Stianlars1/larsen-skills',
            },
          ],
          name: 'Larsen Skills',
          description:
            'Portable Agent Skills for interface design, motion, accessibility and prototyping.',
        },
        {
          id: 'tinify-tools',
          links: [
            {
              id: 'tinify-tools-link',
              label: 'View Tinify developer tools',
              newTab: true,
              url: 'https://tinify.dev/mcp',
            },
          ],
          name: 'Tinify developer tools',
          description: 'Use Tinify from code, your editor or CI.',
        },
      ],
      settings: {
        anchor: 'resources',
        spacing: 'generous',
        surface: 'default',
        width: 'wide',
      },
    },
    {
      blockType: 'openSourceProjects',
      archiveLink: {
        label: 'Browse all 13 packages on npm',
        newTab: true,
        type: 'custom',
        url: 'https://www.npmjs.com/~stianlarsen',
      },
      heading: 'Open source',
      id: 'preview-open-source',
      initialVisible: 5,
      introduction: richText(
        'Public packages for interface work, developer tooling, Payload and product infrastructure.',
      ),
      items: [
        {
          id: 'payload-img-convert',
          links: [
            {
              id: 'payload-link',
              label: 'Package',
              newTab: true,
              url: 'https://www.npmjs.com/package/payload-img-convert',
            },
          ],
          name: 'payload-img-convert',
        },
        {
          id: 'dbhost-cli',
          links: [
            {
              id: 'dbhost-cli-link',
              label: 'Package',
              newTab: true,
              url: 'https://www.npmjs.com/package/@dbhost-app/cli',
            },
          ],
          name: '@dbhost-app/cli',
        },
        {
          id: 'copy-to-clipboard',
          links: [
            {
              id: 'copy-package-link',
              label: 'Package',
              newTab: true,
              url: 'https://www.npmjs.com/package/@stianlarsen/copy-to-clipboard',
            },
          ],
          name: '@stianlarsen/copy-to-clipboard',
        },
        {
          id: 'border-beam',
          links: [
            {
              id: 'border-beam-link',
              label: 'Package',
              newTab: true,
              url: 'https://www.npmjs.com/package/@stianlarsen/border-beam',
            },
          ],
          name: '@stianlarsen/border-beam',
        },
        {
          id: 'meteors',
          links: [
            {
              id: 'meteors-link',
              label: 'Package',
              newTab: true,
              url: 'https://www.npmjs.com/package/@stianlarsen/meteors',
            },
          ],
          name: '@stianlarsen/meteors',
        },
        {
          id: 'react-code-preview',
          links: [
            {
              id: 'react-code-preview-link',
              label: 'Package',
              newTab: true,
              url: 'https://www.npmjs.com/package/@stianlarsen/react-code-preview',
            },
          ],
          name: '@stianlarsen/react-code-preview',
        },
        {
          id: 'react-fade-effects',
          links: [
            {
              id: 'react-fade-effects-link',
              label: 'Package',
              newTab: true,
              url: 'https://www.npmjs.com/package/@stianlarsen/react-fade-effects',
            },
          ],
          name: '@stianlarsen/react-fade-effects',
        },
        {
          id: 'react-light-beam',
          links: [
            {
              id: 'react-light-beam-link',
              label: 'Package',
              newTab: true,
              url: 'https://www.npmjs.com/package/@stianlarsen/react-light-beam',
            },
          ],
          name: '@stianlarsen/react-light-beam',
        },
        {
          id: 'react-package-paster',
          links: [
            {
              id: 'react-package-paster-link',
              label: 'Package',
              newTab: true,
              url: 'https://www.npmjs.com/package/@stianlarsen/react-package-paster',
            },
          ],
          name: '@stianlarsen/react-package-paster',
        },
        {
          id: 'react-ui-kit',
          links: [
            {
              id: 'react-ui-kit-link',
              label: 'Package',
              newTab: true,
              url: 'https://www.npmjs.com/package/@stianlarsen/react-ui-kit',
            },
          ],
          name: '@stianlarsen/react-ui-kit',
        },
        {
          id: 'react-gradient-animation',
          links: [
            {
              id: 'react-gradient-animation-link',
              label: 'Package',
              newTab: true,
              url: 'https://www.npmjs.com/package/react-gradient-animation',
            },
          ],
          name: 'react-gradient-animation',
        },
      ],
      settings: {
        spacing: 'regular',
        surface: 'default',
        width: 'wide',
      },
      showAllLabel: 'Show all packages',
      showLessLabel: 'Show fewer packages',
    },
    {
      actions: [
        {
          id: 'contact-email',
          link: {
            label: 'stian.larsen@mac.com',
            newTab: false,
            type: 'custom',
            url: 'mailto:stian.larsen@mac.com',
          },
        },
      ],
      blockType: 'contactCallToAction',
      content: richText('Have a project in mind or want to say hello?'),
      heading: "Let's talk.",
      id: 'preview-contact',
      settings: {
        spacing: 'generous',
        surface: 'subtle',
        width: 'content',
      },
    },
  ],
  meta: {
    description:
      'Stian Larsen is a full stack developer and product maker in Norway, working across design, frontend and backend engineering.',
    noIndex: false,
    title: 'Home',
  },
  slug: 'home',
  title: 'Home',
  updatedAt: '2026-07-29T00:00:00.000Z',
} as Page

const cloneBlockForPage = (
  block: Page['layout'][number],
  pageSlug: string,
): Page['layout'][number] => {
  const prefixIds = (value: unknown): unknown => {
    if (Array.isArray(value)) {
      return value.map(prefixIds)
    }

    if (!value || typeof value !== 'object') {
      return value
    }

    const record = value as Record<string, unknown>

    if (
      'createdAt' in record &&
      'updatedAt' in record &&
      ('filename' in record || 'url' in record)
    ) {
      return value
    }

    return Object.fromEntries(
      Object.entries(record).map(([key, child]) => [
        key,
        key === 'id' && typeof child === 'string' ? `${pageSlug}-${child}` : prefixIds(child),
      ]),
    )
  }

  return prefixIds(structuredClone(block)) as Page['layout'][number]
}

const homeBlock = (blockType: Page['layout'][number]['blockType']) => {
  const block = previewPage.layout.find((candidate) => candidate.blockType === blockType)

  if (!block) {
    throw new Error(`The preview homepage is missing its ${blockType} block`)
  }

  return block
}

const pageHero = (pageSlug: string, showIdentity: boolean) => {
  const hero = cloneBlockForPage(homeBlock('hero'), pageSlug)

  if (hero.blockType !== 'hero') {
    throw new Error('Unable to create a page hero from the homepage hero')
  }

  return {
    ...hero,
    showIdentity,
  }
}

const publishedPage = ({
  id,
  layout,
  meta,
  slug,
  title,
}: {
  id: number
  layout: Page['layout']
  meta?: Page['meta']
  slug: string
  title: string
}): Page =>
  ({
    _status: 'published',
    createdAt: '2026-07-29T00:00:00.000Z',
    id,
    isHome: false,
    layout,
    meta,
    slug,
    title,
    updatedAt: '2026-07-29T00:00:00.000Z',
  }) as Page

export const previewAboutPage = publishedPage({
  id: 2,
  layout: [
    {
      ...pageHero('about', false),
      body: richText(
        'Today I work across design, frontend and backend engineering - building useful web products and native macOS apps.',
      ),
      graphic: {
        intensity: 'quiet',
        motion: 'once',
        tone: 'dark',
        tokens: [],
        variant: 'identityContours',
      },
      headline: 'My journey into technology began with curiosity.',
    },
    {
      blockType: 'mediaBlock',
      caption: 'Stian Larsen - full stack developer and product maker in Norway.',
      id: 'about-portrait',
      media: portrait,
      presentation: 'portrait',
      settings: {
        spacing: 'compact',
        surface: 'default',
        width: 'narrow',
      },
    },
    {
      blockType: 'richTextIntroduction',
      content: richText(
        'Today, I work across design, frontend and backend engineering - building useful web products and native macOS apps.',
      ),
      id: 'about-origin-story',
      leadParagraph:
        "My journey into technology began in my father's hobby room, where tinkering with computers sparked a lifelong fascination.",
      presentation: 'editorial',
      settings: {
        spacing: 'regular',
        surface: 'default',
        width: 'narrow',
      },
    },
    cloneBlockForPage(homeBlock('experienceTimeline'), 'about'),
    cloneBlockForPage(homeBlock('contactCallToAction'), 'about'),
  ],
  meta: {
    description:
      'I work across design, frontend and backend engineering - building useful web products and native macOS apps.',
    noIndex: false,
    title: 'About',
  },
  slug: 'about',
  title: 'About',
})

export const previewWorkPage = publishedPage({
  id: 3,
  layout: [
    {
      actions: [],
      blockType: 'hero',
      body: richText(
        'Selected products, native apps and developer tools from my work across design and engineering.',
      ),
      graphic: {
        intensity: 'quiet',
        motion: 'once',
        tone: 'dark',
        tokens: [],
        variant: 'workArchive',
      },
      headline: 'Work across products, apps and open source.',
      id: 'work-hero',
      settings: {
        spacing: 'generous',
        surface: 'default',
        width: 'content',
      },
      showIdentity: false,
    },
    {
      blockType: 'featureShowcase',
      cards: [
        {
          description: 'Web products shaped across design, frontend and backend engineering.',
          id: 'work-products',
          scene: 'productFlow',
          title: 'Products',
          tokens: [],
        },
        {
          description: 'Native tools built for focused desktop workflows.',
          id: 'work-macos',
          scene: 'macOSStage',
          title: 'macOS apps',
          tokens: [
            { icon: stationIcon, id: 'work-macos-station', label: 'Station' },
            { icon: frameSnapperIcon, id: 'work-macos-framesnapper', label: 'FrameSnapper' },
            { icon: dotViewerIcon, id: 'work-macos-dotviewer', label: 'dotViewer' },
          ],
        },
        {
          description: 'Packages, skills and developer tools shared through GitHub and npm.',
          id: 'work-open-source',
          link: {
            label: 'Browse npm packages',
            newTab: true,
            type: 'custom',
            url: 'https://www.npmjs.com/~stianlarsen',
          },
          scene: 'resourceHub',
          title: 'Open source',
          tokens: [{ id: 'work-open-source-npm', label: 'npm' }],
        },
      ],
      graphic: {
        intensity: 'quiet',
        motion: 'interaction',
        tone: 'dark',
        variant: 'productFlow',
      },
      heading: 'How the work takes shape.',
      id: 'work-feature-showcase',
      introduction: richText(
        'Three connected parts of my work, each with its own craft and delivery path.',
      ),
      settings: {
        spacing: 'regular',
        surface: 'default',
        width: 'wide',
      },
    },
    {
      blockType: 'graphicTransition',
      graphic: {
        intensity: 'quiet',
        motion: 'once',
        tone: 'dark',
        variant: 'inkToLight',
      },
      id: 'work-graphic-transition',
    },
    cloneBlockForPage(homeBlock('selectedWork'), 'work'),
    cloneBlockForPage(homeBlock('openSourceProjects'), 'work'),
    cloneBlockForPage(homeBlock('contactCallToAction'), 'work'),
  ],
  meta: {
    description:
      'Selected products, native macOS applications and open-source developer tools by Stian Larsen.',
    noIndex: false,
    title: 'Work',
  },
  slug: 'work',
  title: 'Work',
})

export const previewAppsPage = publishedPage({
  id: 4,
  layout: [
    {
      actions: [],
      blockType: 'hero',
      body: richText('A selection of native macOS applications built around focused workflows.'),
      graphic: {
        intensity: 'quiet',
        motion: 'once',
        tone: 'dark',
        tokens: [
          { icon: stationIcon, id: 'apps-hero-station', label: 'Station' },
          { icon: frameSnapperIcon, id: 'apps-hero-framesnapper', label: 'FrameSnapper' },
          { icon: dotViewerIcon, id: 'apps-hero-dotviewer', label: 'dotViewer' },
        ],
        variant: 'appWindows',
      },
      headline: 'Native macOS applications.',
      id: 'apps-hero',
      settings: {
        spacing: 'generous',
        surface: 'default',
        width: 'content',
      },
      showIdentity: false,
    },
    cloneBlockForPage(homeBlock('macOSApplications'), 'apps'),
    cloneBlockForPage(homeBlock('contactCallToAction'), 'apps'),
  ],
  meta: {
    description: 'Native macOS applications built by Stian Larsen for focused workflows.',
    noIndex: false,
    title: 'Apps',
  },
  slug: 'apps',
  title: 'Apps',
})

export const previewContactPage = publishedPage({
  id: 5,
  layout: [
    {
      actions: [
        {
          id: 'contact-email',
          link: {
            label: 'stian.larsen@mac.com',
            newTab: false,
            type: 'custom',
            url: 'mailto:stian.larsen@mac.com',
          },
        },
      ],
      blockType: 'hero',
      body: richText('Have a project in mind or want to say hello?'),
      graphic: {
        intensity: 'quiet',
        motion: 'once',
        tone: 'dark',
        tokens: [],
        variant: 'contactSignal',
      },
      headline: "Let's talk.",
      id: 'contact-hero',
      settings: {
        spacing: 'generous',
        surface: 'default',
        width: 'content',
      },
      showIdentity: false,
    },
  ],
  meta: {
    description: 'Have a project in mind or want to say hello?',
    noIndex: false,
    title: 'Contact',
  },
  slug: 'contact',
  title: 'Contact',
})

export const previewResourcesPage = publishedPage({
  id: 6,
  layout: [
    {
      blockType: 'resourceHero',
      description:
        'Open skills, plugins and tools for developers working with interfaces, AI agents and image handling.',
      eyebrow: 'Developer tools',
      graphic: {
        intensity: 'quiet',
        motion: 'once',
        tone: 'dark',
        tokens: [{ id: 'resources-hero-npm', label: 'npm' }],
        variant: 'resourceRegistry',
      },
      id: 'resources-hero',
      settings: {
        spacing: 'generous',
        surface: 'default',
        width: 'wide',
      },
      title: 'Resources I build and share.',
    },
    {
      blockType: 'featuredResource',
      command: 'npx skills add Stianlars1/larsen-skills',
      description:
        'Eight portable Agent Skills for interface design, motion, accessibility, visual analysis and prototyping.',
      iconOnDark: larsenSkillsDarkLogo,
      iconOnLight: larsenSkillsLightLogo,
      id: 'resources-larsen-skills',
      links: [
        {
          id: 'resources-larsen-skills-github',
          label: 'View on GitHub',
          newTab: true,
          url: 'https://github.com/Stianlars1/larsen-skills',
        },
        {
          id: 'resources-larsen-skills-install',
          label: 'Read the installation guide',
          newTab: true,
          url: 'https://github.com/Stianlars1/larsen-skills#install',
        },
      ],
      settings: {
        anchor: 'larsen-skills',
        spacing: 'regular',
        surface: 'default',
        width: 'wide',
      },
      tags: [
        { id: 'resources-larsen-skills-interface', label: 'Interface' },
        { id: 'resources-larsen-skills-motion', label: 'Motion' },
        { id: 'resources-larsen-skills-accessibility', label: 'Accessibility' },
        { id: 'resources-larsen-skills-prototyping', label: 'Prototyping' },
      ],
      title: 'Larsen Skills',
    },
    {
      blockType: 'resourceLinks',
      contentWidth: 'compact',
      description: 'Use Tinify from code, your editor or CI.',
      footer: {
        label: 'See more projects',
        newTab: false,
        textAfter: 'I build for clients and my own initiatives.',
        textBefore: 'These resources are open and built to be useful in everyday work.',
        url: '/work',
      },
      headerIconOnDark: tinifyHighContrastDarkLogo,
      headerIconOnLight: tinifyHighContrastLightLogo,
      headerIconPlacement: 'start',
      id: 'resources-tinify',
      links: [
        {
          category: 'MCP',
          command: 'npx -y @tinify-dev/mcp',
          description: 'Five image tools for Claude, Cursor, Codex and other MCP clients.',
          id: 'resources-tinify-mcp',
          newTab: true,
          title: 'MCP server',
          url: 'https://tinify.dev/mcp',
        },
        {
          category: 'NPM',
          command: 'npm install @tinify-dev/client',
          description: 'A zero-dependency client for compression, resize, crop, convert and usage.',
          id: 'resources-tinify-client',
          newTab: true,
          title: 'TypeScript client',
          url: 'https://www.npmjs.com/package/@tinify-dev/client',
        },
        {
          category: 'Plugin',
          command:
            '/plugin marketplace add Stianlars1/tinify-plugin\n/plugin install tinify@tinify',
          description: 'Tinify tools and a portable image skill bundled as a Claude plugin.',
          id: 'resources-tinify-plugin',
          newTab: true,
          title: 'Claude plugin',
          url: 'https://github.com/Stianlars1/tinify-plugin',
        },
        {
          category: 'CI',
          command: 'uses: tinify-dev/compress-action@v1',
          description: 'Check or compress images in CI without hidden git pushes.',
          id: 'resources-tinify-action',
          newTab: true,
          title: 'GitHub Action',
          url: 'https://github.com/Stianlars1/tinify-compress-action',
        },
      ],
      settings: {
        anchor: 'tinify',
        spacing: 'regular',
        surface: 'default',
        width: 'wide',
      },
      showNumbers: true,
      title: 'Tinify developer tools',
    },
  ],
  meta: {
    description:
      'Open skills, plugins and tools for developers working with interfaces, AI agents and image handling.',
    noIndex: false,
    title: 'Resources',
  },
  slug: 'resources',
  title: 'Resources',
})

export const previewPages = [
  previewPage,
  previewAboutPage,
  previewWorkPage,
  previewAppsPage,
  previewResourcesPage,
  previewContactPage,
]
