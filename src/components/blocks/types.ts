import type { Page } from '@/payload-types'

export type PageBlock = Page['layout'][number]

export type BlockOf<T extends PageBlock['blockType']> = Extract<PageBlock, { blockType: T }>

