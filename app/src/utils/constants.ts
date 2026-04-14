export const STORAGE_KEYS = {
  MEDIA_LIST: '@photo_album/media_list',
  ALBUMS: '@photo_album/albums',
} as const;

export const GRID_CONFIG = {
  MIN_COLUMNS: 1,
  MAX_COLUMNS: 6,
  DEFAULT_COLUMNS: 4,
  MIN_ZOOM: 0.3,
  MAX_ZOOM: 2.5,
  THUMBNAIL_SIZE_SM: 80,
  THUMBNAIL_SIZE_LG: 200,
} as const;

export const ANIMATION_CONFIG = {
  PINCH_SNAP_VELOCITY: 0.5,
  RUBBER_BAND_TENSION: 0.6,
  SPRING_CONFIG: {
    damping: 15,
    stiffness: 150,
  },
} as const;
