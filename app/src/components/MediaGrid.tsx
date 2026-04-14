import React, {useState, useCallback} from 'react';
import {View, FlatList, StyleSheet, useWindowDimensions} from 'react-native';
import {Gesture, GestureDetector} from 'react-native-gesture-handler';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  runOnJS,
} from 'react-native-reanimated';
import type {MediaItem} from '../models/media';
import {MediaGridItem} from './MediaGridItem';
import {GRID_CONFIG, ANIMATION_CONFIG} from '../utils/constants';

interface MediaGridProps {
  items: MediaItem[];
  onItemPress(item: MediaItem): void;
}

const {MIN_COLUMNS, MAX_COLUMNS, MIN_ZOOM, MAX_ZOOM, SPRING_CONFIG} = GRID_CONFIG;
const SNAP_COLUMNS = [6, 5, 4, 3, 2, 1] as const;

const AnimatedFlatList = Animated.createAnimatedComponent(FlatList<MediaItem>);

export function MediaGrid({items, onItemPress}: MediaGridProps) {
  const {width} = useWindowDimensions();
  const [numColumns, setNumColumns] = useState(MAX_COLUMNS);
  const scale = useSharedValue(1);

  const itemSize = (width - 4) / numColumns;

  const updateColumns = useCallback(
    (cols: number) => {
      setNumColumns(Math.max(MIN_COLUMNS, Math.min(MAX_COLUMNS, cols)));
    },
    [],
  );

  const pinchGesture = Gesture.Pinch()
    .onUpdate(e => {
      scale.value = e.scale;
    })
    .onEnd(e => {
      const ratio = scale.value;
      let idx = SNAP_COLUMNS.findIndex(c => c >= numColumns);
      if (ratio > 1 + ANIMATION_CONFIG.PINCH_SNAP_VELOCITY) idx = Math.max(0, idx - 1);
      if (ratio < 1 - ANIMATION_CONFIG.PINCH_SNAP_VELOCITY) idx = Math.min(SNAP_COLUMNS.length - 1, idx + 1);
      runOnJS(updateColumns)(SNAP_COLUMNS[idx]);
      scale.value = withSpring(1, SPRING_CONFIG);
    });

  return (
    <GestureDetector gesture={pinchGesture}>
      <Animated.View style={styles.container}>
        <FlatList
          data={items}
          keyExtractor={item => item.id}
          numColumns={numColumns}
          renderItem={({item}) => (
            <MediaGridItem
              item={item}
              itemSize={itemSize}
              onPress={onItemPress}
            />
          )}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
        />
      </Animated.View>
    </GestureDetector>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  list: {
    paddingHorizontal: 2,
  },
});