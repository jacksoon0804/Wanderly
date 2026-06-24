import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Map } from 'lucide-react-native';
import { colors, radius, shadows, spacing, typography } from '../../theme';

interface PlanBadgeProps {
  count: number;
  onPress: () => void;
  bottomOffset?: number;
}

export function PlanBadge({ count, onPress, bottomOffset = 24 }: PlanBadgeProps) {
  if (count === 0) return null;

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.badge,
        { bottom: bottomOffset },
        pressed && styles.pressed,
      ]}
    >
      <Map size={18} color="#fff" />
      <Text style={styles.text}>
        {count} {count === 1 ? 'stop' : 'stops'}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  badge: {
    position: 'absolute',
    right: spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderRadius: radius.full,
    ...shadows.elevated,
    zIndex: 10,
  },
  pressed: {
    opacity: 0.9,
    transform: [{ scale: 0.97 }],
  },
  text: {
    ...typography.caption,
    color: '#FFFFFF',
    fontFamily: 'Inter_600SemiBold',
  },
});
