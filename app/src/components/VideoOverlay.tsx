import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import type {MediaItem} from '../models/media';
import {formatDuration} from '../utils/formatDuration';

interface VideoOverlayProps {
  item: MediaItem;
}

export function VideoOverlay({item}: VideoOverlayProps) {
  if (item.type !== 'video' || !item.duration) return null;
  return (
    <View style={styles.overlay}>
      <Text style={styles.playIcon}>▶</Text>
      <Text style={styles.duration}>{formatDuration(item.duration)}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    position: 'absolute',
    bottom: 6,
    right: 6,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
    borderRadius: 4,
    paddingHorizontal: 6,
    paddingVertical: 2,
    gap: 4,
  },
  playIcon: {
    color: '#fff',
    fontSize: 10,
  },
  duration: {
    color: '#fff',
    fontSize: 11,
    fontWeight: '500',
  },
});