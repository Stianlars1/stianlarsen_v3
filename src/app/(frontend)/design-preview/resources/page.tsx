import Link from 'next/link'
import { notFound } from 'next/navigation'

import { themedImage } from '@/components/blocks/BlockImage'
import { CommandChip } from '@/components/blocks/CommandChip'
import { IndexRow, type IndexListItem } from '@/components/blocks/IndexRow'
import { PageHeader } from '@/components/blocks/PageHeader'

import { PreviewShell } from '../PreviewShell'

export const metadata = {
  robots: {
    follow: false,
    index: false,
  },
  title: 'Design preview - Resources',
}

const larsenSkillsLinks: IndexListItem[] = [
  {
    external: true,
    href: 'https://github.com/Stianlars1/larsen-skills',
    id: 'larsen-skills-github',
    image: themedImage('Larsen Skills logo', '/preview/larsen-skills-light.png', {
      darkUrl: '/preview/larsen-skills-dark.png',
    }),
    meta: 'GitHub',
    title: 'View on GitHub',
  },
  {
    external: true,
    href: 'https://github.com/Stianlars1/larsen-skills#install',
    id: 'larsen-skills-install',
    meta: 'Guide',
    title: 'Read the installation guide',
  },
]

const tinifyLinks: IndexListItem[] = [
  {
    command: 'npx -y @tinify-dev/mcp',
    description: 'Five image tools for Claude, Cursor, Codex and other MCP clients.',
    external: true,
    href: 'https://tinify.dev/mcp',
    id: 'tinify-mcp',
    meta: 'MCP',
    title: 'MCP server',
  },
  {
    command: 'npm install @tinify-dev/client',
    description: 'A zero-dependency client for compression, resize, crop, convert and usage.',
    external: true,
    href: 'https://www.npmjs.com/package/@tinify-dev/client',
    id: 'tinify-client',
    meta: 'npm',
    title: 'TypeScript client',
  },
  {
    command: '/plugin marketplace add Stianlars1/tinify-plugin\n/plugin install tinify@tinify',
    description: 'Tinify tools and a portable image skill bundled as a Claude plugin.',
    external: true,
    href: 'https://github.com/Stianlars1/tinify-plugin',
    id: 'tinify-plugin',
    meta: 'Plugin',
    title: 'Claude plugin',
  },
  {
    command: 'uses: tinify-dev/compress-action@v1',
    description: 'Check or compress images in CI without hidden git pushes.',
    external: true,
    href: 'https://github.com/Stianlars1/tinify-compress-action',
    id: 'tinify-action',
    meta: 'CI',
    title: 'GitHub Action',
  },
]

export default function DesignPreviewResourcesPage() {
  if (process.env.NODE_ENV === 'production') {
    notFound()
  }

  return (
    <PreviewShell>
      <PageHeader
        description="Open skills, plugins and tools for developers working with interfaces, AI agents and image handling."
        title="Resources"
      />
      <section className="section" id="larsen-skills">
        <h2>Larsen Skills</h2>
        <p>
          Eight portable Agent Skills for interface design, motion, accessibility, visual analysis
          and prototyping.
        </p>
        <CommandChip command="npx skills add Stianlars1/larsen-skills" label="Larsen Skills install" />
        <ul className="index-list">
          {larsenSkillsLinks.map((item) => (
            <IndexRow item={item} key={item.id} />
          ))}
        </ul>
      </section>
      <section className="section" id="tinify">
        <h2>Tinify developer tools</h2>
        <p>Use Tinify from code, your editor or CI.</p>
        <ul className="index-list">
          {tinifyLinks.map((item) => (
            <IndexRow item={item} key={item.id} />
          ))}
        </ul>
      </section>
      <section className="section">
        <p>
          These resources are open and built to be useful in everyday work.{' '}
          <Link href="/design-preview">See more projects</Link> I build for clients and my own
          initiatives.
        </p>
      </section>
    </PreviewShell>
  )
}
