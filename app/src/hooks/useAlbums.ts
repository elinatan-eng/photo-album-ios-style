import {useAlbumsContext} from '../context/AlbumsContext';
import type {Album} from '../models/album';

export function useAlbums(): Album[] {
  const {albums} = useAlbumsContext();
  return albums;
}