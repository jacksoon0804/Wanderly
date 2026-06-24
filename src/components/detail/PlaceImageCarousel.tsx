import React, { useCallback, useState } from 'react';
import {
  Dimensions,
  NativeScrollEvent,
  NativeSyntheticEvent,
  Pressable,
  StyleSheet,
  View,
} from 'react-native';
import { ScrollView as GHScrollView } from 'react-native-gesture-handler';
import { Image } from 'expo-image';
import { colors, spacing } from '../../theme';
import { PlaceImageViewer } from './PlaceImageViewer';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
export const CAROUSEL_HEIGHT = 240;

interface PlaceImageCarouselProps {
  images: string[];
  placeName: string;
}

export function PlaceImageCarousel({
  images,
  placeName,
}: PlaceImageCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [viewerVisible, setViewerVisible] = useState(false);
  const [viewerIndex, setViewerIndex] = useState(0);

  const openViewer = useCallback((index: number) => {
    setViewerIndex(index);
    setViewerVisible(true);
  }, []);

  const handleMomentumScrollEnd = useCallback(
    (event: NativeSyntheticEvent<NativeScrollEvent>) => {
      const index = Math.round(event.nativeEvent.contentOffset.x / SCREEN_WIDTH);
      setActiveIndex(index);
    },
    [],
  );

  return (
    <View style={styles.wrap}>
      <GHScrollView
        horizontal
        pagingEnabled
        nestedScrollEnabled
        directionalLockEnabled
        showsHorizontalScrollIndicator={false}
        bounces
        scrollEventThrottle={16}
        onMomentumScrollEnd={handleMomentumScrollEnd}
        style={styles.carouselScroll}
        contentContainerStyle={styles.carouselContent}
      >
        {images.map((uri, index) => (
          <Pressable
            key={`${uri}-${index}`}
            onPress={() => openViewer(index)}
            style={styles.slide}
            accessibilityRole="imagebutton"
            accessibilityLabel={`View photo ${index + 1} of ${images.length} for ${placeName}`}
          >
            <Image
              source={{ uri }}
              style={styles.image}
              contentFit="cover"
              transition={250}
            />
          </Pressable>
        ))}
      </GHScrollView>

      <View style={styles.dots} pointerEvents="none">
        {images.map((_, index) => (
          <View
            key={index}
            style={[styles.dot, index === activeIndex && styles.dotActive]}
          />
        ))}
      </View>

      <PlaceImageViewer
        images={images}
        initialIndex={viewerIndex}
        visible={viewerVisible}
        onClose={() => setViewerVisible(false)}
        title={placeName}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    height: CAROUSEL_HEIGHT,
    backgroundColor: colors.background,
    overflow: 'hidden',
  },
  carouselScroll: {
    flex: 1,
  },
  carouselContent: {
    height: CAROUSEL_HEIGHT,
  },
  slide: {
    width: SCREEN_WIDTH,
    height: CAROUSEL_HEIGHT,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  dots: {
    position: 'absolute',
    bottom: spacing.md,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 6,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: 'rgba(255, 255, 255, 0.45)',
  },
  dotActive: {
    width: 18,
    backgroundColor: colors.surface,
  },
});
