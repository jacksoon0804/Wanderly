import React from 'react';
import { Platform, StyleSheet, View, ViewStyle } from 'react-native';
import { BlurView } from 'expo-blur';

interface GlassPanelProps {
  children?: React.ReactNode;
  style?: ViewStyle;
  contentStyle?: ViewStyle;
  tint?: 'light' | 'dark' | 'default';
  intensity?: number;
  /** Lighter overlay for full-card image backgrounds */
  fullBleed?: boolean;
}

export function GlassPanel({
  children,
  style,
  contentStyle,
  tint = 'light',
  intensity,
  fullBleed = false,
}: GlassPanelProps) {
  const blurIntensity =
    intensity ?? (fullBleed ? 36 : Platform.OS === 'android' ? 56 : 72);

  return (
    <View style={[styles.shell, style]}>
      <BlurView
        intensity={blurIntensity}
        tint={tint}
        style={StyleSheet.absoluteFill}
      />
      <View
        pointerEvents="none"
        style={[
          StyleSheet.absoluteFill,
          fullBleed ? styles.fullBleedTint : styles.frostTint,
        ]}
      />
      {children ? (
        <View style={[styles.content, contentStyle]}>{children}</View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  shell: {
    overflow: 'hidden',
  },
  frostTint: {
    backgroundColor: 'rgba(255, 255, 255, 0.42)',
  },
  fullBleedTint: {
    backgroundColor: 'rgba(255, 255, 255, 0.22)',
  },
  content: {
    flex: 1,
  },
});
