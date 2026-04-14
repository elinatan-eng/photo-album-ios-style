export interface ThumbnailService {
  generateThumbnail(uri: string, isVideo: boolean): Promise<string>;
}

export const thumbnailService: ThumbnailService = {
  async generateThumbnail(uri: string, _isVideo: boolean): Promise<string> {
    // Placeholder: returns original URI.
    // Real implementation would extract a video frame at N seconds,
    // or resize a photo thumbnail via native module.
    return uri;
  },
};