import type { Footer, Media, Navigation, Page, SiteSetting } from '@/payload-types'

const richText = (...paragraphs: string[]) => ({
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
      link: { label: 'About', newTab: false, type: 'custom', url: '/design-preview#about' },
    },
    {
      id: 'work',
      link: { label: 'Work', newTab: false, type: 'custom', url: '/design-preview#work' },
    },
    {
      id: 'apps',
      link: { label: 'Apps', newTab: false, type: 'custom', url: '/design-preview#apps' },
    },
    {
      id: 'resources',
      link: { label: 'Resources', newTab: false, type: 'custom', url: '/design-preview#resources' },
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
          link: { label: 'About', newTab: false, type: 'custom', url: '/design-preview#about' },
        },
        {
          id: 'footer-work',
          link: { label: 'Work', newTab: false, type: 'custom', url: '/design-preview#work' },
        },
        {
          id: 'footer-apps',
          link: { label: 'Apps', newTab: false, type: 'custom', url: '/design-preview#apps' },
        },
        {
          id: 'footer-resources',
          link: {
            label: 'Resources',
            newTab: false,
            type: 'custom',
            url: '/design-preview#resources',
          },
        },
      ],
    },
  ],
  heading: 'Stian Larsen',
  id: 1,
  introduction: 'A compact, CMS-managed portfolio.',
  legalText: 'Built with Next.js and Payload CMS.',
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
      heading: 'Open source',
      id: 'preview-open-source',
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
      ],
      settings: {
        spacing: 'regular',
        surface: 'default',
        width: 'wide',
      },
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
  slug: 'home',
  title: 'Home',
  updatedAt: '2026-07-29T00:00:00.000Z',
} as Page
