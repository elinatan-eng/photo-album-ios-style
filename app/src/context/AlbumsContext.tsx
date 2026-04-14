import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  type ReactNode,
} from 'react';
import type {MediaItem} from '../models/media';
import type {Album} from '../models/album';
import {DEFAULT_ALBUM} from '../models/album';
import {storageService} from '../services/storageService';
import {mediaService} from '../services/mediaService';

interface AlbumsContextState {
  albums: Album[];
  media: MediaItem[];
  loading: boolean;
  addMediaItem(item: MediaItem): void;
  refresh(): void;
}

const AlbumsContext = createContext<AlbumsContextState | null>(null);

export function AlbumsProvider({children}: {children: ReactNode}) {
  const [albums, setAlbums] = useState<Album[]>([DEFAULT_ALBUM]);
  const [media, setMedia] = useState<MediaItem[]>([]);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    setLoading(true);
    const [loadedAlbums, loadedMedia] = await Promise.all([
      storageService.loadAlbums(),
      mediaService.loadAll(),
    ]);
    if (loadedAlbums.length === 0) {
      await storageService.saveAlbums([DEFAULT_ALBUM]);
      setAlbums([DEFAULT_ALBUM]);
    } else {
      setAlbums(loadedAlbums);
    }
    setMedia(loadedMedia);
    setLoading(false);
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const addMediaItem = useCallback((item: MediaItem) => {
    setMedia(prev => [item, ...prev]);
  }, []);

  return (
    <AlbumsContext.Provider value={{albums, media, loading, addMediaItem, refresh}}>
      {children}
    </AlbumsContext.Provider>
  );
}

export function useAlbumsContext(): AlbumsContextState {
  const ctx = useContext(AlbumsContext);
  if (!ctx) throw new Error('useAlbumsContext must be used within AlbumsProvider');
  return ctx;
}