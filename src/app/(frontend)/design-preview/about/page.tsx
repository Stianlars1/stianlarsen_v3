import { notFound } from 'next/navigation'

import { CallToAction } from '@/components/blocks/CallToAction'
import { Figure } from '@/components/blocks/Figure'
import { IndexList, type IndexListItem } from '@/components/blocks/IndexList'
import { PageHeader } from '@/components/blocks/PageHeader'

import { PreviewShell } from '../PreviewShell'

export const metadata = {
  robots: {
    follow: false,
    index: false,
  },
  title: 'Design preview - About',
}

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

export default function DesignPreviewAboutPage() {
  if (process.env.NODE_ENV === 'production') {
    notFound()
  }

  return (
    <PreviewShell>
      <PageHeader
        description="Full stack developer and product maker in Norway."
        title="About"
      />
      <div className="rich-text">
        <p>
          My journey into technology began in my father&rsquo;s hobby room, where tinkering with
          computers sparked a lifelong fascination.
        </p>
        <p>
          Today I work across design, frontend and backend engineering - building useful web
          products and native macOS apps under{' '}
          <a href="https://www.larsenutvikling.no" rel="noreferrer" target="_blank">
            Larsen Utvikling
          </a>
          .
        </p>
      </div>
      <Figure
        caption="Stian Larsen - full stack developer and product maker in Norway."
        image={{
          alt: 'Portrait of Stian Larsen',
          height: 512,
          url: '/preview/stian-photo.jpg',
          width: 512,
        }}
        size="small"
      />
      <IndexList anchor="experience" heading="Experience" items={experience} />
      <CallToAction
        heading="Let's talk."
        link={{ href: 'mailto:stian.larsen@mac.com', label: 'stian.larsen@mac.com' }}
        text="Have a project in mind or want to say hello?"
      />
    </PreviewShell>
  )
}
