import React from 'react';
import {
  View,
  Image,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
} from 'react-native';
import {Gesture, GestureDetector} from 'react-native-gesture-handler';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import Video from 'react-native-video';
import type {MediaItem} from '../models/media';

interface Props {
  route: {params: {item: MediaItem}};
  navigation: any;
}

const {width: SCREEN_W, height: SCREEN_H} = Dimensions.get('window');
const SPRING = {damping: 15, stiffness: 150};

export default function ViewerScreen({route, navigation}: Props) {
  const {item} = route.params;

  // Pinch-to-zoom state
  const scale = useSharedValue(1);
  const savedScale = useSharedValue(1);
  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);
  const savedTranslateX = useSharedValue(0);
  const savedTranslateY = useSharedValue(0);

  const pinchGesture = Gesture.Pinch()
    .onUpdate(e => {
      scale.value = savedScale.value * e.scale;
    })
    .onEnd(() => {
      if (scale.value < 1) {
        scale.value = withSpring(1, SPRING);
        savedScale.value = 1;
        translateX.value = withSpring(0, SPRING);
        translateY.value = withSpring(0, SPRING);
        savedTranslateX.value = 0;
        savedTranslateY.value = 0;
      } else {
        savedScale.value = scale.value;
      }
    });

  const panGesture = Gesture.Pan()
    .onUpdate(e => {
      if (scale.value > 1) {
        translateX.value = savedTranslateX.value + e.translationX;
        translateY.value = savedTranslateY.value + e.translationY;
      }
    })
    .onEnd(() => {
      savedTranslateX.value = translateX.value;
      savedTranslateY.value = translateY.value;
      // Rubber-band snap-back if over-dragged
      const maxX = (SCREEN_W * (scale.value - 1)) / 2;
      const maxY = (SCREEN_H * (scale.value - 1)) / 2;
      if (Math.abs(translateX.value) > maxX) {
        translateX.value = withSpring(Math.sign(translateX.value) * maxX, SPRING);
        savedTranslateX.value = Math.sign(translateX.value) * maxX;
      }
      if (Math.abs(translateY.value) > maxY) {
        translateY.value = withSpring(Math.sign(translateY.value) * maxY, SPRING);
        savedTranslateY.value = Math.sign(translateY.value) * maxY;
      }
    });

  const composedGesture = Gesture.Simultaneous(pinchGesture, panGesture);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      {translateX: translateX.value},
      {translateY: translateY.value},
      {scale: scale.value},
    ],
  }));

  const close = () => navigation.goBack();

  return (
    <View style={styles.container}>
      <GestureDetector gesture={composedGesture}>
        <Animated.View style={[styles.mediaWrapper, animatedStyle]}>
          {item.type === 'photo' ? (
            <Image
              source={{uri: item.uri}}
              style={styles.image}
              resizeMode="contain"
            />
          ) : (
            <Video
              source={{uri: item.uri}}
              style={styles.image}
              controls
              resizeMode="contain"
            />
          )}
        </Animated.View>
      </GestureDetector>
      <TouchableOpacity style={styles.closeBtn} onPress={close}>
        <Animated.Text style={styles.closeText}>✕</Animated.Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
    justifyContent: 'center',
  },
  mediaWrapper: {
    width: SCREEN_W,
    height: SCREEN_H,
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    width: SCREEN_W,
    height: SCREEN_H * 0.8,
  },
  closeBtn: {
    position: 'absolute',
    top: 50,
    right: 20,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  closeText: {
    color: '#fff',
    fontSize: 22,
  },
});