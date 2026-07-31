import * as migration_20260730_215801_initial from './20260730_215801_initial';
import * as migration_20260731_201025_logo_invert_fields from './20260731_201025_logo_invert_fields';
import * as migration_20260731_204205_figure_invert_fields from './20260731_204205_figure_invert_fields';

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
    name: '20260731_204205_figure_invert_fields'
  },
];
