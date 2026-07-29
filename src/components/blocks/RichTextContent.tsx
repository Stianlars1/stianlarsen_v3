import { RichText as PayloadRichText } from '@payloadcms/richtext-lexical/react'

type RichTextData = Parameters<typeof PayloadRichText>[0]['data']

export function RichTextContent({
  className = '',
  data,
}: {
  className?: string
  data?: RichTextData | null
}) {
  return data ? (
    <div className={`rich-text ${className}`}>
      <PayloadRichText data={data} />
    </div>
  ) : null
}

