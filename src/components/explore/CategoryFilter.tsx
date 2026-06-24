import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { getCategoriesSync } from '../../services/api/placesApi';
import { useExploreStore } from '../../store/useExploreStore';
import { FilterCategoryId } from '../../types/place';
import { colors, spacing } from '../../theme';
import { getCategoryIcon } from '../../utils/categoryIcons';
import { Chip } from '../ui/Chip';

export function CategoryFilter() {
  const category = useExploreStore((s) => s.category);
  const setCategory = useExploreStore((s) => s.setCategory);
  const categories = getCategoriesSync();

  return (
    <View style={styles.wrapper}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.container}
        decelerationRate="fast"
      >
        {categories.map((cat) => {
          const selected = category === cat.id;
          const Icon = getCategoryIcon(cat.icon);

          return (
            <Chip
              key={cat.id}
              label={cat.label}
              selected={selected}
              onPress={() => setCategory(cat.id as FilterCategoryId)}
              icon={
                <Icon
                  size={14}
                  color={selected ? '#FFFFFF' : colors.textSecondary}
                  strokeWidth={2}
                />
              }
            />
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    backgroundColor: colors.background,
    paddingBottom: spacing.md,
    minHeight: 48,
  },
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: spacing.lg,
    paddingRight: spacing.xxxl,
    paddingVertical: spacing.xs,
    gap: spacing.sm,
  },
});
