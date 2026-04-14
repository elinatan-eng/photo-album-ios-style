import React from 'react';
import {Image, StyleSheet, TouchableOpacity} from 'react-native';
import type {MediaItem} from '../models/media';
import {VideoOverlay} from './VideoOverlay';

interface MediaGridItemProps {
  item: MediaItem;
  itemSize: number;
  onPress(item: MediaItem): void;
}

export function MediaGridItem({item, itemSize, onPress}: MediaGridItemProps) {
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={() => onPress(item)}
      style={[styles.container, {width: itemSize, height: itemSize}]}>
      <Image
        source={{uri: item.thumbnailUri || item.uri}}
        style={styles.thumbnail}
        resizeMode="cover"
      />
      <VideoOverlay item={item} />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 1,
  },
  thumbnail: {
    flex: 1,
    borderRadius: 4,
    backgroundColor: '#e0e0e0',
  },
});