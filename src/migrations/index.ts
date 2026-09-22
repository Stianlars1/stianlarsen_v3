import * as migration_20260730_215801_initial from './20260730_215801_initial';
import * as migration_20260731_201025_logo_invert_fields from './20260731_201025_logo_invert_fields';
import * as migration_20260731_204205_figure_invert_fields from './20260731_204205_figure_invert_fields';
import * as migration_20260922_175605_payload_3_90_upgrade from './20260922_175605_payload_3_90_upgrade';
import * as migration_20260922_193649_remove_schedule_publish from './20260922_193649_remove_schedule_publish';

export const migrations = [
  {
    up: migration_20260730_215801_initial.up,
    down: migration_20260730_215801_initial.down,
    name: '20260730_215801_initial',
  },
  {
    up: migration_20260731_201025_logo_invert_fields.up,
    down: migration_20260731_201025_logo_invert_fields.down,
    name: '20260731_201025_logo_invert_fields',
  },
  {
    up: migration_20260731_204205_figure_invert_fields.up,
    down: migration_20260731_204205_figure_invert_fields.down,
    name: '20260731_204205_figure_invert_fields',
  },
  {
    up: migration_20260922_175605_payload_3_90_upgrade.up,
    down: migration_20260922_175605_payload_3_90_upgrade.down,
    name: '20260922_175605_payload_3_90_upgrade',
  },
  {
    up: migration_20260922_193649_remove_schedule_publish.up,
    down: migration_20260922_193649_remove_schedule_publish.down,
    name: '20260922_193649_remove_schedule_publish'
  },
];
