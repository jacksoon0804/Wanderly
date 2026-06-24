import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Image } from 'expo-image';
import { Check, Clock, MapPin, Plus, Star } from 'lucide-react-native';
import * as Haptics from 'expo-haptics';
import { Place, PlaceViewMode } from '../../types/place';
import { colors, radius, shadows, spacing, typography } from '../../theme';
import { formatDuration } from '../../utils/time';
import { CategoryBadge } from '../ui/CategoryBadge';
import { Button } from '../ui/Button';
import { GlassPanel } from '../ui/GlassPanel';

interface PlaceCardProps {
  place: Place;
  inPlan: boolean;
  onPress: () => void;
  onAdd: () => void;
  variant?: PlaceViewMode;
}

export function PlaceCard({
  place,
  inPlan,
  onPress,
  onAdd,
  variant = 'list',
}: PlaceCardProps) {
  const isGrid = variant === 'grid';

  const handleAdd = () => {
    if (!inPlan) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      onAdd();
    }
  };

  const openDetail = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onPress();
  };

  const iconSize = isGrid ? 11 : 14;
  const iconStroke = isGrid ? 2.5 : 2;
  const starColor = isGrid ? colors.warning : colors.accent;
  const clockColor = colors.primary;
  const pinColor = isGrid ? '#2D5A75' : colors.category.activity;

  const metaRow = (
    <View style={[styles.metaRow, isGrid && styles.metaRowGrid]}>
      <View style={[styles.metaItem, isGrid && styles.metaItemGrid]}>
        <Star
          size={iconSize}
          color={starColor}
          fill={starColor}
          strokeWidth={iconStroke}
        />
        <Text style={[styles.metaText, isGrid && styles.metaTextGrid]}>
          {place.rating.toFixed(1)}
        </Text>
      </View>
      <View style={[styles.metaItem, isGrid && styles.metaItemGrid]}>
        <Clock
          size={iconSize}
          color={clockColor}
          strokeWidth={iconStroke}
        />
        <Text style={[styles.metaText, isGrid && styles.metaTextGrid]}>
          ~{formatDuration(place.estimated_duration_min)}
        </Text>
      </View>
      <View style={[styles.metaItem, isGrid && styles.metaItemGrid]}>
        <MapPin
          size={iconSize}
          color={pinColor}
          strokeWidth={iconStroke}
        />
        <Text style={[styles.metaText, isGrid && styles.metaTextGrid]}>
          {place.distance_km} km
        </Text>
      </View>
    </View>
  );

  if (isGrid) {
    return (
      <View
        style={[styles.card, styles.cardGrid, inPlan && styles.cardInPlan]}
      >
        <Image
          source={{ uri: place.image_url }}
          style={styles.imageGrid}
          contentFit="cover"
          transition={300}
        />

        <GlassPanel
          fullBleed
          style={styles.gridGlassFull}
          contentStyle={styles.gridGlassContent}
        >
          <Pressable
            onPress={openDetail}
            accessibilityRole="button"
            accessibilityLabel={`View details for ${place.name}`}
            style={({ pressed }) => [
              styles.gridTapArea,
              pressed && styles.pressed,
            ]}
          />

          <View style={styles.gridBottom}>
            <Pressable onPress={openDetail} style={styles.gridInfoTap}>
              <Text style={styles.nameGrid} numberOfLines={2}>
                {place.name}
              </Text>
              {metaRow}
            </Pressable>

            <Pressable
              onPress={handleAdd}
              disabled={inPlan}
              style={({ pressed }) => [
                styles.gridAddButton,
                inPlan && styles.gridAddButtonAdded,
                pressed && !inPlan && styles.pressed,
              ]}
            >
              {inPlan ? (
                <Check size={14} color={colors.success} />
              ) : (
                <Plus size={14} color={colors.primary} />
              )}
            </Pressable>
          </View>
        </GlassPanel>

        <View style={styles.badgeOverlayGrid} pointerEvents="none">
          <CategoryBadge category={place.category} overlay small />
        </View>
        {inPlan && (
          <View style={styles.addedBadgeGrid} pointerEvents="none">
            <Check size={10} color="#fff" />
          </View>
        )}
      </View>
    );
  }

  return (
    <View style={[styles.card, inPlan && styles.cardInPlan]}>
      <Pressable
        onPress={openDetail}
        accessibilityRole="button"
        accessibilityLabel={`View details for ${place.name}`}
        style={({ pressed }) => [styles.tappable, pressed && styles.pressed]}
      >
        <View style={styles.imageWrap}>
          <Image
            source={{ uri: place.image_url }}
            style={styles.image}
            contentFit="cover"
            transition={300}
          />
          <View style={styles.badgeOverlay}>
            <CategoryBadge category={place.category} overlay />
          </View>
          {inPlan && (
            <View style={styles.addedBadge}>
              <Check size={14} color="#fff" />
            </View>
          )}
        </View>

        <View style={styles.content}>
          <Text style={styles.name} numberOfLines={2}>
            {place.name}
          </Text>
          {metaRow}
        </View>
      </Pressable>

      <View style={styles.footer}>
        <Button
          label={inPlan ? 'Added' : 'Add to Plan'}
          onPress={handleAdd}
          variant={inPlan ? 'secondary' : 'primary'}
          disabled={inPlan}
          compact
          style={styles.addButton}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    overflow: 'hidden',
    marginBottom: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
    ...shadows.card,
  },
  cardGrid: {
    width: '100%',
    aspectRatio: 1,
    flexDirection: 'column',
    marginBottom: spacing.md,
    position: 'relative',
  },
  cardInPlan: {
    borderColor: colors.success,
    borderWidth: 1.5,
  },
  gridGlassFull: {
    ...StyleSheet.absoluteFill,
    zIndex: 1,
  },
  gridGlassContent: {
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
  gridInfoTap: {
    gap: 4,
  },
  tappable: {
    width: '100%',
  },
  pressed: {
    opacity: 0.95,
  },
  imageWrap: {
    position: 'relative',
  },
  image: {
    width: '100%',
    height: 160,
  },
  imageGrid: {
    ...StyleSheet.absoluteFill,
    zIndex: 0,
  },
  badgeOverlay: {
    position: 'absolute',
    top: spacing.md,
    left: spacing.md,
    zIndex: 2,
  },
  badgeOverlayGrid: {
    position: 'absolute',
    top: spacing.xs,
    left: spacing.xs,
    zIndex: 2,
  },
  addedBadge: {
    position: 'absolute',
    top: spacing.md,
    right: spacing.md,
    backgroundColor: colors.success,
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 2,
  },
  addedBadgeGrid: {
    position: 'absolute',
    top: spacing.xs,
    right: spacing.xs,
    backgroundColor: colors.success,
    width: 18,
    height: 18,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 2,
  },
  content: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    paddingBottom: spacing.sm,
  },
  name: {
    ...typography.title,
    color: colors.textPrimary,
    marginBottom: spacing.sm,
  },
  nameGrid: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 12,
    lineHeight: 15,
    color: colors.textPrimary,
    includeFontPadding: false,
  },
  metaRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
  },
  metaRowGrid: {
    flexWrap: 'wrap',
    gap: 4,
    rowGap: 2,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  metaItemGrid: {
    backgroundColor: 'rgba(255, 255, 255, 0.55)',
    borderRadius: radius.sm,
    paddingHorizontal: 5,
    paddingVertical: 2,
  },
  metaText: {
    ...typography.caption,
    color: colors.textSecondary,
  },
  metaTextGrid: {
    fontSize: 10,
    lineHeight: 12,
    fontFamily: 'Inter_600SemiBold',
    color: colors.textPrimary,
    includeFontPadding: false,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.lg,
  },
  addButton: {
    minWidth: 120,
  },
  gridAddButton: {
    width: '100%',
    height: 28,
    borderRadius: radius.sm,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.7)',
    backgroundColor: 'rgba(255, 255, 255, 0.5)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  gridAddButtonAdded: {
    borderColor: colors.success,
    backgroundColor: colors.successLight,
  },
});
