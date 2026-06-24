import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { radius, typography } from '../../theme';
import { CategoryId } from '../../types/place';
import { getCategoryBadgeColors } from '../../utils/categoryBadge';

const LABELS: Record<CategoryId, string> = {
  landmark: 'Landmark',
  restaurant: 'Eat',
  cafe: 'Cafe',
  activity: 'Activity',
  shopping: 'Shopping',
};

interface CategoryBadgeProps {
  category: CategoryId;
  small?: boolean;
  /** High-contrast style for badges placed over photos */
  overlay?: boolean;
}

export function CategoryBadge({
  category,
  small,
  overlay = false,
}: CategoryBadgeProps) {
  const badgeColors = getCategoryBadgeColors(category, overlay);

  return (
    <View
      style={[
        styles.badge,
        {
          backgroundColor: badgeColors.backgroundColor,
          borderColor: badgeColors.borderColor,
        },
        overlay && styles.overlayBadge,
        small && styles.small,
      ]}
    >
      <Text
        style={[
          styles.label,
          { color: badgeColors.textColor },
          small && styles.smallLabel,
          overlay && styles.overlayLabel,
        ]}
      >
        {LABELS[category]}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: radius.full,
    alignSelf: 'flex-start',
    borderWidth: 1,
  },
  overlayBadge: {
    borderWidth: StyleSheet.hairlineWidth,
  },
  small: {
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  label: {
    ...typography.label,
    textTransform: 'uppercase',
    includeFontPadding: false,
  },
  overlayLabel: {
    fontFamily: 'Inter_500Medium',
    letterSpacing: 0.4,
  },
  smallLabel: {
    fontSize: 10,
  },
});
