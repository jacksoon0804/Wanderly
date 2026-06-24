import React, { useEffect } from 'react';
import { StyleSheet, ViewStyle } from 'react-native';
import { Image } from 'expo-image';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, {
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';

const MIN_SCALE = 1;
const MAX_SCALE = 4;
const ZOOM_THRESHOLD = 1.05;

interface ZoomableImageProps {
  uri: string;
  width: number;
  height: number;
  style?: ViewStyle;
  onZoomChange?: (zoomed: boolean) => void;
}

export function ZoomableImage({
  uri,
  width,
  height,
  style,
  onZoomChange,
}: ZoomableImageProps) {
  const scale = useSharedValue(1);
  const savedScale = useSharedValue(1);
  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);
  const savedTranslateX = useSharedValue(0);
  const savedTranslateY = useSharedValue(0);

  useEffect(() => {
    scale.value = 1;
    savedScale.value = 1;
    translateX.value = 0;
    translateY.value = 0;
    savedTranslateX.value = 0;
    savedTranslateY.value = 0;
    onZoomChange?.(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [uri]);

  const notifyZoom = (zoomed: boolean) => {
    onZoomChange?.(zoomed);
  };

  const resetZoom = () => {
    'worklet';
    scale.value = withTiming(1);
    savedScale.value = 1;
    translateX.value = withTiming(0);
    translateY.value = withTiming(0);
    savedTranslateX.value = 0;
    savedTranslateY.value = 0;
    if (onZoomChange) {
      runOnJS(notifyZoom)(false);
    }
  };

  const setZoomed = (zoomed: boolean) => {
    'worklet';
    if (onZoomChange) {
      runOnJS(notifyZoom)(zoomed);
    }
  };

  const pinch = Gesture.Pinch()
    .onUpdate((event) => {
      const next = savedScale.value * event.scale;
      scale.value = Math.min(MAX_SCALE, Math.max(MIN_SCALE, next));
      if (scale.value > ZOOM_THRESHOLD) {
        setZoomed(true);
      }
    })
    .onEnd(() => {
      if (scale.value <= MIN_SCALE + 0.05) {
        resetZoom();
        return;
      }
      if (scale.value >= MAX_SCALE) {
        scale.value = MAX_SCALE;
      }
      savedScale.value = scale.value;
      setZoomed(scale.value > ZOOM_THRESHOLD);
    });

  const pan = Gesture.Pan()
    .manualActivation(true)
    .onTouchesMove((_, state) => {
      if (savedScale.value > ZOOM_THRESHOLD) {
        state.activate();
      } else {
        state.fail();
      }
    })
    .onUpdate((event) => {
      translateX.value = savedTranslateX.value + event.translationX;
      translateY.value = savedTranslateY.value + event.translationY;
    })
    .onEnd(() => {
      savedTranslateX.value = translateX.value;
      savedTranslateY.value = translateY.value;
    });

  const doubleTap = Gesture.Tap()
    .numberOfTaps(2)
    .maxDuration(250)
    .onEnd(() => {
      if (savedScale.value > ZOOM_THRESHOLD) {
        resetZoom();
        return;
      }
      scale.value = withTiming(2.5);
      savedScale.value = 2.5;
      setZoomed(true);
    });

  const composed = Gesture.Simultaneous(pinch, doubleTap, pan);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: translateX.value },
      { translateY: translateY.value },
      { scale: scale.value },
    ],
  }));

  return (
    <GestureDetector gesture={composed}>
      <Animated.View style={[styles.container, { width, height }, style]}>
        <Animated.View style={[styles.imageWrap, animatedStyle]}>
          <Image
            source={{ uri }}
            style={{ width, height }}
            contentFit="contain"
            transition={200}
          />
        </Animated.View>
      </Animated.View>
    </GestureDetector>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  imageWrap: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
