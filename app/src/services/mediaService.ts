import {v4 as uuidv4} from 'uuid';
import type {MediaItem, NewMediaItemInput} from '../models/media';
import {storageService} from './storageService';
import {thumbnailService} from './thumbnailService';

export const mediaService = {
  async loadAll(): Promise<MediaItem[]> {
    return storageService.loadMediaList();
  },

  async addFromPicker(input: NewMediaItemInput): Promise<MediaItem> {
    const thumbnail = await thumbnailService.generateThumbnail(
      input.uri,
      input.type === 'video',
    );
    const item: MediaItem = {
      id: uuidv4(),
      uri: input.uri,
      type: input.type,
      createdAt: Date.now(),
      duration: input.duration,
      thumbnailUri: thumbnail,
      width: input.width,
      height: input.height,
      albumId: input.albumId,
    };
    const all = await storageService.loadMediaList();
    all.unshift(item);
    await storageService.saveMediaList(all);
    return item;
  },

  async remove(id: string): Promise<void> {
    const all = await storageService.loadMediaList();
    const filtered = all.filter(item => item.id !== id);
    await storageService.saveMediaList(filtered);
  },
};