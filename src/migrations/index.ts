import * as migration_20260729_153537_initial from './20260729_153537_initial'
import * as migration_20260729_155044_blob_media_prefix from './20260729_155044_blob_media_prefix'
import * as migration_20260729_192843_resources_pages_and_navigation from './20260729_192843_resources_pages_and_navigation'
import * as migration_20260729_194315_editorial_introduction from './20260729_194315_editorial_introduction'
import * as migration_20260729_223449_portfolio_graphics_and_open_source from './20260729_223449_portfolio_graphics_and_open_source'

export const migrations = [
  {
    up: migration_20260729_153537_initial.up,
    down: migration_20260729_153537_initial.down,
    name: '20260729_153537_initial',
  },
  {
    up: migration_20260729_155044_blob_media_prefix.up,
    down: migration_20260729_155044_blob_media_prefix.down,
    name: '20260729_155044_blob_media_prefix',
  },
  {
    up: migration_20260729_192843_resources_pages_and_navigation.up,
    down: migration_20260729_192843_resources_pages_and_navigation.down,
    name: '20260729_192843_resources_pages_and_navigation',
  },
  {
    up: migration_20260729_194315_editorial_introduction.up,
    down: migration_20260729_194315_editorial_introduction.down,
    name: '20260729_194315_editorial_introduction',
  },
  {
    up: migration_20260729_223449_portfolio_graphics_and_open_source.up,
    down: migration_20260729_223449_portfolio_graphics_and_open_source.down,
    name: '20260729_223449_portfolio_graphics_and_open_source',
  },
]
