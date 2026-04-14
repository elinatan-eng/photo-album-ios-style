export interface Album {
  id: string;
  title: string;
  createdAt: number;
}

export const ALL_PHOTOS_ALBUM_ID = 'all-photos';

export const DEFAULT_ALBUM: Album = {
  id: ALL_PHOTOS_ALBUM_ID,
  title: 'All Photos',
  createdAt: Date.now(),
};
