import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import * as Haptics from 'expo-haptics';
import { LayoutGrid, LayoutList } from 'lucide-react-native';
import { useExploreStore } from '../../store/useExploreStore';
import { PlaceViewMode } from '../../types/place';
import { colors, radius, spacing } from '../../theme';

export function ViewModeToggle() {
  const viewMode = useExploreStore((s) => s.viewMode);
  const setViewMode = useExploreStore((s) => s.setViewMode);

  const handleSelect = (mode: PlaceViewMode) => {
    if (mode === viewMode) return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setViewMode(mode);
  };

  return (
    <View style={styles.group}>
      <Pressable
        onPress={() => handleSelect('list')}
        accessibilityRole="button"
        accessibilityLabel="List view"
        accessibilityState={{ selected: viewMode === 'list' }}
        style={({ pressed }) => [
          styles.button,
          viewMode === 'list' && styles.buttonActive,
          pressed && styles.pressed,
        ]}
      >
        <LayoutList
          size={18}
          color={viewMode === 'list' ? colors.primary : colors.textTertiary}
        />
      </Pressable>
      <Pressable
        onPress={() => handleSelect('grid')}
        accessibilityRole="button"
        accessibilityLabel="Grid view"
        accessibilityState={{ selected: viewMode === 'grid' }}
        style={({ pressed }) => [
          styles.button,
          viewMode === 'grid' && styles.buttonActive,
          pressed && styles.pressed,
        ]}
      >
        <LayoutGrid
          size={18}
          color={viewMode === 'grid' ? colors.primary : colors.textTertiary}
        />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  group: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 2,
    gap: 2,
  },
  button: {
    width: 32,
    height: 32,
    borderRadius: radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonActive: {
    backgroundColor: colors.background,
  },
  pressed: {
    opacity: 0.85,
  },
});
