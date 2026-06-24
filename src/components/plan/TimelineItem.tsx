import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { AlertTriangle, GripVertical, X } from 'lucide-react-native';
import { ItineraryStop } from '../../types/place';
import { colors, radius, shadows, spacing, typography } from '../../theme';
import { formatDuration, formatTimeRange } from '../../utils/time';
import { CategoryBadge } from '../ui/CategoryBadge';
import { TravelGap } from './TravelGap';

interface TimelineItemProps {
  stop: ItineraryStop;
  drag: () => void;
  isActive: boolean;
  onRemove: () => void;
  showTravelGap?: boolean;
}

export function TimelineItem({
  stop,
  drag,
  isActive,
  onRemove,
  showTravelGap = false,
}: TimelineItemProps) {
  return (
    <View style={styles.row}>
      {showTravelGap ? <TravelGap /> : null}
      <View style={styles.wrapper}>
        <View style={styles.rail}>
          <View style={[styles.orderCircle, isActive && styles.orderCircleActive]}>
            <Text style={styles.orderText}>{stop.order}</Text>
          </View>
          <View style={styles.railLine} />
        </View>

        <View style={[styles.card, isActive && styles.cardActive]}>
          <Pressable onLongPress={drag} delayLongPress={100} style={styles.dragHandle}>
            <GripVertical size={20} color={isActive ? colors.primary : colors.textTertiary} />
          </Pressable>

          <View style={styles.content}>
            <View style={styles.topRow}>
              <Text style={styles.name} numberOfLines={1}>
                {stop.place.name}
              </Text>
              <Pressable onPress={onRemove} hitSlop={8}>
                <X size={18} color={colors.textTertiary} />
              </Pressable>
            </View>
            <CategoryBadge category={stop.place.category} small />
            <Text style={styles.time}>
              {formatTimeRange(stop.startMinutes, stop.endMinutes)} ·{' '}
              {formatDuration(stop.place.estimated_duration_min)}
            </Text>
            {stop.outsideOpeningHours && (
              <View style={styles.conflictRow}>
                <AlertTriangle size={12} color={colors.error} />
                <Text style={styles.conflictText}>
                  Outside opening hours ({stop.place.opening_hours})
                </Text>
              </View>
            )}
          </View>
        </View>
      </View>
    </View>
  );
}

interface TimelineItemPlaceholderProps {
  showTravelGap?: boolean;
}

export function TimelineItemPlaceholder({
  showTravelGap = false,
}: TimelineItemPlaceholderProps) {
  return (
    <View style={styles.row}>
      {showTravelGap ? <TravelGap /> : null}
      <View style={styles.wrapper}>
        <View style={styles.rail}>
          <View style={styles.placeholderCircle} />
        </View>
        <View style={styles.placeholderCard} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    width: '100%',
  },
  wrapper: {
    flexDirection: 'row',
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.sm,
  },
  rail: {
    width: 36,
    alignItems: 'center',
  },
  orderCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  orderCircleActive: {
    backgroundColor: colors.primaryDark,
    transform: [{ scale: 1.08 }],
  },
  orderText: {
    ...typography.label,
    color: '#fff',
    fontSize: 11,
  },
  railLine: {
    flex: 1,
    width: 2,
    backgroundColor: colors.border,
    marginTop: 4,
  },
  card: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
    marginLeft: spacing.sm,
    ...shadows.card,
  },
  cardActive: {
    ...shadows.dragging,
    borderColor: colors.primary,
    backgroundColor: '#FFFCFA',
  },
  dragHandle: {
    justifyContent: 'center',
    paddingRight: spacing.sm,
  },
  content: {
    flex: 1,
    gap: 4,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  name: {
    ...typography.title,
    fontSize: 15,
    color: colors.textPrimary,
    flex: 1,
    marginRight: spacing.sm,
  },
  time: {
    ...typography.caption,
    color: colors.textSecondary,
    marginTop: 2,
  },
  conflictRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 4,
    marginTop: 4,
    paddingTop: 4,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.errorLight,
  },
  conflictText: {
    ...typography.caption,
    fontSize: 11,
    color: colors.error,
    flex: 1,
  },
  placeholderCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: colors.primary,
    borderStyle: 'dashed',
    backgroundColor: '#F8E8E2',
  },
  placeholderCard: {
    flex: 1,
    minHeight: 88,
    marginLeft: spacing.sm,
    borderRadius: radius.lg,
    borderWidth: 2,
    borderColor: colors.primary,
    borderStyle: 'dashed',
    backgroundColor: '#F8E8E2',
  },
});
