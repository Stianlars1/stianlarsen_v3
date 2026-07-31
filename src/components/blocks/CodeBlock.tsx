import { toJsxRuntime } from 'hast-util-to-jsx-runtime'
import { Fragment, jsx, jsxs } from 'react/jsx-runtime'
import { codeToHast, type BundledLanguage } from 'shiki'

import { CopyCodeButton } from '@/components/blocks/CopyCodeButton'

type CodeBlockProps = {
  code: string
  filename?: string | null
  language: BundledLanguage
}

export async function CodeBlock({ code, filename, language }: CodeBlockProps) {
  const trimmed = code.trimEnd()
  const hast = await codeToHast(trimmed, {
    defaultColor: false,
    lang: language,
    themes: {
      dark: 'github-dark',
      light: 'github-light',
    },
    transformers: [
      {
        pre(node) {
          delete node.properties.style
        },
      },
    ],
  })

  return (
    <div className="code-block">
      <div className="code-block-header">
        <span className="code-block-filename">{filename ?? language}</span>
        <CopyCodeButton code={trimmed} />
      </div>
      {toJsxRuntime(hast, { Fragment, jsx, jsxs })}
    </div>
  )
}
