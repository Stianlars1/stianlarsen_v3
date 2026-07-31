import * as migration_20260730_215801_initial from './20260730_215801_initial';

export const migrations = [
  {
    up: migration_20260730_215801_initial.up,
    down: migration_20260730_215801_initial.down,
    name: '20260730_215801_initial'
  },
];
