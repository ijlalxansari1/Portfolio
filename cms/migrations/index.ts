import * as migration_20261128_145627_initial_payload from './20261128_145627_initial_payload';
import * as migration_20261128_150458_media_storage from './20261128_150458_media_storage';

export const migrations = [
  {
    up: migration_20261128_145627_initial_payload.up,
    down: migration_20261128_145627_initial_payload.down,
    name: '20261128_145627_initial_payload',
  },
  {
    up: migration_20261128_150458_media_storage.up,
    down: migration_20261128_150458_media_storage.down,
    name: '20261128_150458_media_storage'
  },
];
