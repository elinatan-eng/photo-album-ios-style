export type MediaType = 'photo' | 'video';

export interface MediaItem {
  id: string;
  uri: string;
  type: MediaType;
  createdAt: number;
  duration?: number; // seconds, for videos
  thumbnailUri: string;
  width: number;
  height: number;
  albumId: string;
}

export interface NewMediaItemInput {
  uri: string;
  type: MediaType;
  width: number;
  height: number;
  duration?: number;
  albumId: string;
}
