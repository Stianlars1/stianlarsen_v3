import type { SerializedLinkNode } from '@payloadcms/richtext-lexical'
import {
  type JSXConvertersFunction,
  LinkJSXConverter,
  RichText as PayloadRichText,
} from '@payloadcms/richtext-lexical/react'
import Link from 'next/link'

import { toInternalPath } from '@/lib/cms/links'

type RichTextData = Parameters<typeof PayloadRichText>[0]['data']

/* Internal links carry the populated page document; resolve it the same way as
   block links. Anything else has no public URL. */
const internalDocToHref = ({ linkNode }: { linkNode: SerializedLinkNode }) => {
  const doc = linkNode.fields.doc

  if (doc?.relationTo === 'pages' && doc.value && typeof doc.value === 'object') {
    return doc.value.isHome ? '/' : `/${String(doc.value.slug)}`
  }

  return '#'
}

const anchors = LinkJSXConverter({ internalDocToHref })

/* Links to pages on this site navigate client-side like every other internal
   link — prefetched, no document reload. The rest keep Payload's plain anchor. */
const converters: JSXConvertersFunction = ({ defaultConverters }) => ({
  ...defaultConverters,
  ...anchors,
  link: (args) => {
    const { fields } = args.node
    const href =
      fields.linkType === 'internal'
        ? internalDocToHref({ linkNode: args.node })
        : (fields.url ?? '')
    const path = fields.newTab ? null : toInternalPath(href)

    if (!path) {
      return typeof anchors.link === 'function' ? anchors.link(args) : null
    }

    return <Link href={path}>{args.nodesToJSX({ nodes: args.node.children })}</Link>
  },
})

export function RichTextContent({
  className = '',
  data,
}: {
  className?: string
  data?: RichTextData | null
}) {
  return data ? (
    <div className={`rich-text ${className}`}>
      <PayloadRichText converters={converters} data={data} />
    </div>
  ) : null
}
