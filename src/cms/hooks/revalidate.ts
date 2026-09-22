import { revalidateTag } from 'next/cache'
import type {
  CollectionAfterChangeHook,
  CollectionAfterDeleteHook,
  GlobalAfterChangeHook,
  RequestContext,
} from 'payload'

import { CMS_TAG } from '@/lib/cms/tags'

/* Expire every cached CMS read so the next request renders fresh content.

   { expire: 0 } rather than 'max': after a publish the next visitor — usually
   the editor checking the result — waits one render instead of seeing the old
   page. updateTag would do the same but only works in Server Actions, and these
   hooks run inside Payload's route handlers. */
const expireCMS = (context: RequestContext) => {
  /* The seed script and other CLI writes run outside Next, where there is no
     cache to expire and revalidateTag throws. They opt out explicitly. */
  if (context.disableRevalidate) {
    return
  }

  revalidateTag(CMS_TAG, { expire: 0 })
}

/* Drafts never reach the public site, and autosave writes one every few hundred
   milliseconds while editing. Only moving into or out of the published state
   changes what visitors see. */
export const revalidatePublished: CollectionAfterChangeHook = ({ context, doc, previousDoc }) => {
  if (doc?._status === 'published' || previousDoc?._status === 'published') {
    expireCMS(context)
  }

  return doc
}

export const revalidateOnChange: CollectionAfterChangeHook = ({ context, doc }) => {
  expireCMS(context)
  return doc
}

export const revalidateOnDelete: CollectionAfterDeleteHook = ({ context, doc }) => {
  expireCMS(context)
  return doc
}

export const revalidateGlobal: GlobalAfterChangeHook = ({ context, doc }) => {
  expireCMS(context)
  return doc
}
