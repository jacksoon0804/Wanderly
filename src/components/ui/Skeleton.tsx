import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, View, ViewStyle } from 'react-native';
import { BlurView } from 'expo-blur';
import { colors, radius, spacing } from '../../theme';
import { PlaceViewMode } from '../../types/place';

interface SkeletonProps {
  width?: number | `${number}%`;
  height?: number;
  style?: ViewStyle;
}

export function Skeleton({ width = '100%', height, style }: SkeletonProps) {
  const opacity = useRef(new Animated.Value(0.4)).current;

  useEffect(() => {
    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, {
          toValue: 1,
          duration: 700,
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 0.4,
          duration: 700,
          useNativeDriver: true,
        }),
      ]),
    );
    animation.start();
    return () => animation.stop();
  }, [opacity]);

  return (
    <Animated.View
      style={[
        styles.skeleton,
        width != null && { width },
        height != null && { height },
        style,
        { opacity },
      ]}
    />
  );
}

export function PlaceCardSkeleton({ variant = 'list' }: { variant?: PlaceViewMode }) {
  const isGrid = variant === 'grid';

  if (isGrid) {
    return (
      <View style={[styles.card, styles.cardGrid]}>
        <Skeleton style={styles.imageFill} />
        <View style={styles.gridGlassFull}>
          <BlurView intensity={36} tint="light" style={StyleSheet.absoluteFill} />
          <View style={[StyleSheet.absoluteFill, styles.gridGlassTint]} />
          <View style={styles.gridGlassBody}>
            <View style={styles.gridTapArea} />
            <View style={styles.gridBottom}>
              <View style={styles.gridInfoSkeleton}>
                <Skeleton width="78%" height={10} />
                <Skeleton width="100%" height={8} style={{ marginTop: 4 }} />
              </View>
              <Skeleton width="100%" height={28} />
            </View>
          </View>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.card}>
      <Skeleton height={160} style={styles.image} />
      <View style={styles.body}>
        <Skeleton width="40%" height={14} />
        <Skeleton width="80%" height={18} style={{ marginTop: 8 }} />
        <Skeleton width="60%" height={14} style={{ marginTop: 8 }} />
        <Skeleton width="30%" height={36} style={{ marginTop: 12 }} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  skeleton: {
    backgroundColor: colors.border,
    borderRadius: radius.sm,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    overflow: 'hidden',
    marginBottom: 16,
  },
  cardGrid: {
    width: '100%',
    aspectRatio: 1,
    marginBottom: 12,
    position: 'relative',
  },
  image: {
    borderRadius: 0,
  },
  imageFill: {
    ...StyleSheet.absoluteFill,
    borderRadius: 0,
    zIndex: 0,
  },
  gridGlassFull: {
    ...StyleSheet.absoluteFill,
    zIndex: 1,
    overflow: 'hidden',
  },
  gridGlassTint: {
    backgroundColor: 'rgba(255, 255, 255, 0.22)',
  },
  gridGlassBody: {
    flex: 1,
    padding: spacing.sm,
  },
  gridTapArea: {
    flex: 1,
    minHeight: 0,
  },
  gridBottom: {
    flexShrink: 0,
    gap: spacing.sm,
  },
  gridInfoSkeleton: {
    gap: 4,
  },
  body: {
    padding: 16,
  },
});
