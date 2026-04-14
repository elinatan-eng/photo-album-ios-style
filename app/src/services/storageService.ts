import AsyncStorage from '@react-native-async-storage/async-storage';
import {STORAGE_KEYS} from '../utils/constants';
import type {MediaItem} from '../models/media';
import type {Album} from '../models/album';

export interface StorageService {
  loadMediaList(): Promise<MediaItem[]>;
  saveMediaList(items: MediaItem[]): Promise<void>;
  loadAlbums(): Promise<Album[]>;
  saveAlbums(albums: Album[]): Promise<void>;
}

export const storageService: StorageService = {
  async loadMediaList(): Promise<MediaItem[]> {
    try {
      const raw = await AsyncStorage.getItem(STORAGE_KEYS.MEDIA_LIST);
      if (!raw) return [];
      return JSON.parse(raw) as MediaItem[];
    } catch {
      return [];
    }
  },

  async saveMediaList(items: MediaItem[]): Promise<void> {
    await AsyncStorage.setItem(STORAGE_KEYS.MEDIA_LIST, JSON.stringify(items));
  },

  async loadAlbums(): Promise<Album[]> {
    try {
      const raw = await AsyncStorage.getItem(STORAGE_KEYS.ALBUMS);
      if (!raw) return [];
      return JSON.parse(raw) as Album[];
    } catch {
      return [];
    }
  },

  async saveAlbums(albums: Album[]): Promise<void> {
    await AsyncStorage.setItem(STORAGE_KEYS.ALBUMS, JSON.stringify(albums));
  },
};