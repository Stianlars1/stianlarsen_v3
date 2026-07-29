import * as migration_20260729_153537_initial from './20260729_153537_initial'
import * as migration_20260729_155044_blob_media_prefix from './20260729_155044_blob_media_prefix'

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
]
