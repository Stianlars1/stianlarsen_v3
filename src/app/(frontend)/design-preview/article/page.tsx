import Link from 'next/link'
import { notFound } from 'next/navigation'

import { CodeBlock } from '@/components/blocks/CodeBlock'
import { PageHeader } from '@/components/blocks/PageHeader'

import { PreviewShell } from '../PreviewShell'

export const metadata = {
  robots: {
    follow: false,
    index: false,
  },
  title: 'Design preview - Article',
}

const sampleCode = `type PageHeaderProps = {
  title: string
  description?: string | null
}

export function PageHeader({ description, title }: PageHeaderProps) {
  return (
    <header className="page-header">
      <h1>{title}</h1>
      {description ? <p>{description}</p> : null}
    </header>
  )
}`

export default function DesignPreviewArticlePage() {
  if (process.env.NODE_ENV === 'production') {
    notFound()
  }

  return (
    <PreviewShell>
      <PageHeader
        description="How prose, inline code and code blocks render on an article page."
        title="Article layout"
      />
      <div className="rich-text">
        <p>
          Articles use the same column, the same 16px type and the same rhythm as every other page.
          Inline references like <code>useSyncExternalStore</code> render in the mono face at 13px,
          and links keep the <Link href="/design-preview">standard underline</Link>.
        </p>
        <p>
          Code blocks carry a filename header and a copy button, and the syntax palette follows the
          active theme.
        </p>
      </div>
      <CodeBlock code={sampleCode} filename="PageHeader.tsx" language="tsx" />
      <div className="rich-text">
        <p>
          Nothing else - no pull quotes, no hero images, no decorations. If an article needs an
          image it uses the same figure treatment as the about page.
        </p>
      </div>
    </PreviewShell>
  )
}
