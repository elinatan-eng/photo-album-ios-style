import React, {useCallback} from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';
import {launchImageLibrary} from 'react-native-image-picker';
import type {MediaItem} from '../models/media';
import {MediaGrid} from '../components/MediaGrid';
import {useMedia} from '../hooks/useMedia';
import {useAlbumsContext} from '../context/AlbumsContext';
import {ALL_PHOTOS_ALBUM_ID} from '../models/album';

interface Props {
  navigation: any;
}

export default function GalleryScreen({navigation}: Props) {
  const {media, loading} = useMedia();
  const {addMediaItem} = useAlbumsContext();

  const handleAddMedia = useCallback(async () => {
    const result = await launchImageLibrary({
      mediaType: 'mixed',
      selectionLimit: 0,
    });
    if (!result.assets?.length) return;
    for (const asset of result.assets) {
      if (!asset.uri) continue;
      const input = {
        uri: asset.uri,
        type: (asset.type ?? 'photo').startsWith('video') ? 'video' as const : 'photo' as const,
        width: asset.width ?? 0,
        height: asset.height ?? 0,
        duration: asset.duration,
        albumId: ALL_PHOTOS_ALBUM_ID,
      };
      const {mediaService} = await import('../services/mediaService');
      const item = await mediaService.addFromPicker(input);
      addMediaItem(item);
    }
  }, [addMediaItem]);

  const handleItemPress = useCallback(
    (item: MediaItem) => {
      navigation.navigate('Viewer', {item});
    },
    [navigation],
  );

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.addButton} onPress={handleAddMedia}>
        <Text style={styles.addButtonText}>+ Add Media</Text>
      </TouchableOpacity>
      {loading ? (
        <ActivityIndicator size="large" style={styles.spinner} />
      ) : (
        <MediaGrid items={media} onItemPress={handleItemPress} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: '#000'},
  addButton: {
    backgroundColor: '#007AFF',
    margin: 12,
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  addButtonText: {color: '#fff', fontWeight: '600', fontSize: 16},
  spinner: {marginTop: 40},
});