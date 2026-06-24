import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, radius, typography } from '../../theme';

interface ChipProps {
  label: string;
  icon?: React.ReactNode;
  selected?: boolean;
  compact?: boolean;
  onPress: () => void;
}

export function Chip({
  label,
  icon,
  selected = false,
  compact = false,
  onPress,
}: ChipProps) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.chip,
        compact && styles.compact,
        selected && styles.selected,
        pressed && styles.pressed,
      ]}
    >
      <View style={styles.content}>
        {icon}
        <Text
          style={[
            styles.label,
            compact && styles.compactLabel,
            selected && styles.selectedLabel,
          ]}
          numberOfLines={1}
        >
          {label}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    flexShrink: 0,
    alignSelf: 'flex-start',
    paddingHorizontal: 14,
    paddingVertical: 8,
    minHeight: 40,
    borderRadius: radius.full,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    justifyContent: 'center',
  },
  compact: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    minHeight: 34,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  selected: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  pressed: {
    opacity: 0.85,
  },
  label: {
    ...typography.caption,
    color: colors.textSecondary,
    flexShrink: 0,
    lineHeight: 18,
    includeFontPadding: false,
    textAlignVertical: 'center',
  },
  compactLabel: {
    fontSize: 12,
    lineHeight: 16,
  },
  selectedLabel: {
    color: '#FFFFFF',
    fontFamily: 'Inter_600SemiBold',
  },
});
