import React, { useMemo } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { usePlaces } from '../../hooks/usePlaces';
import { useExploreStore } from '../../store/useExploreStore';
import { colors, spacing, typography } from '../../theme';
import {
  formatTagLabel,
  getAvailableTagsForCategory,
} from '../../utils/tags';
import { Chip } from '../ui/Chip';

export function TagFilter() {
  const category = useExploreStore((s) => s.category);
  const selectedTags = useExploreStore((s) => s.selectedTags);
  const toggleTag = useExploreStore((s) => s.toggleTag);
  const clearTags = useExploreStore((s) => s.clearTags);
  const { places } = usePlaces();

  const availableTags = useMemo(
    () => getAvailableTagsForCategory(places, category),
    [places, category],
  );

  if (category === 'all' || availableTags.length === 0) {
    return null;
  }

  return (
    <View style={styles.wrapper}>
      <View style={styles.headerRow}>
        <Text style={styles.label}>Filter by tag</Text>
        {selectedTags.length > 0 ? (
          <Text style={styles.clear} onPress={clearTags}>
            Clear
          </Text>
        ) : null}
      </View>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.container}
        decelerationRate="fast"
      >
        {availableTags.map(({ tag, count }) => (
          <Chip
            key={tag}
            label={`${formatTagLabel(tag)} · ${count}`}
            selected={selectedTags.includes(tag)}
            compact
            onPress={() => toggleTag(tag)}
          />
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    backgroundColor: colors.background,
    paddingBottom: spacing.sm,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.xs,
  },
  label: {
    ...typography.label,
    color: colors.textTertiary,
    textTransform: 'uppercase',
  },
  clear: {
    ...typography.caption,
    color: colors.primary,
    fontFamily: 'Inter_600SemiBold',
  },
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: spacing.lg,
    paddingRight: spacing.xxxl,
    gap: spacing.sm,
  },
});
