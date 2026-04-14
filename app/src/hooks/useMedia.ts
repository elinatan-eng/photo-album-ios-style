import {useAlbumsContext} from '../context/AlbumsContext';
import type {MediaItem} from '../models/media';

export function useMedia(): {media: MediaItem[]; loading: boolean} {
  const {media, loading} = useAlbumsContext();
  return {media, loading};
}