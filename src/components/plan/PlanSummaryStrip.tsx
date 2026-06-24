import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { AlertTriangle, Clock3 } from 'lucide-react-native';
import { colors, radius, spacing, typography } from '../../theme';
import { TimelineSummary } from '../../types/place';
import { formatDuration, formatTimeFromMinutes } from '../../utils/time';
import { StartTimePicker } from './StartTimePicker';

interface PlanSummaryStripProps {
  summary: TimelineSummary;
  startTimeMinutes: number;
  onStartTimeChange: (minutes: number) => void;
}

export function PlanSummaryStrip({
  summary,
  startTimeMinutes,
  onStartTimeChange,
}: PlanSummaryStripProps) {
  const [pickerVisible, setPickerVisible] = useState(false);
  const totalWithTravel = summary.totalDurationMin + summary.totalTravelMin;

  return (
    <>
      <View style={styles.container}>
        <View style={styles.row}>
          <Pressable
            onPress={() => setPickerVisible(true)}
            style={({ pressed }) => [styles.statPressable, pressed && styles.pressed]}
          >
            <Stat
              label="Starts"
              value={formatTimeFromMinutes(summary.startMinutes)}
              // hint="Tap to edit"
            />
          </Pressable>
          <Stat label="Stops" value={String(summary.totalStops)} />
          <Stat label="Duration" value={formatDuration(totalWithTravel)} />
          <Stat
            label="Ends"
            value={
              summary.totalStops > 0
                ? formatTimeFromMinutes(summary.endMinutes)
                : 'Not set'
            }
          />
        </View>

        {summary.exceedsMaxDuration && (
          <View style={styles.warning}>
            <AlertTriangle size={16} color={colors.warning} />
            <Text style={styles.warningText}>
              That is quite a full day. Consider trimming a stop so you can enjoy
              each moment.
            </Text>
          </View>
        )}

        {summary.openingHoursConflictCount > 0 && (
          <View style={styles.conflictWarning}>
            <Clock3 size={16} color={colors.error} />
            <Text style={styles.conflictText}>
              {summary.openingHoursConflictCount}{' '}
              {summary.openingHoursConflictCount === 1
                ? 'stop falls'
                : 'stops fall'}{' '}
              outside opening hours. A quick time tweak in My Plan should help.
            </Text>
          </View>
        )}
      </View>

      <StartTimePicker
        visible={pickerVisible}
        value={startTimeMinutes}
        onClose={() => setPickerVisible(false)}
        onSelect={onStartTimeChange}
      />
    </>
  );
}

function Stat({
  label,
  value,
  hint,
}: {
  label: string;
  value: string;
  hint?: string;
}) {
  return (
    <View style={styles.stat}>
      <Text style={styles.statLabel}>{label}</Text>
      <Text style={styles.statValue}>{value}</Text>
      {hint ? <Text style={styles.statHint}>{hint}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.lg,
    marginHorizontal: spacing.lg,
    marginBottom: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  statPressable: {
    flex: 1,
    borderRadius: radius.sm,
  },
  pressed: {
    opacity: 0.85,
  },
  stat: {
    alignItems: 'center',
    flex: 1,
  },
  statLabel: {
    ...typography.label,
    color: colors.textTertiary,
    marginBottom: 4,
    textTransform: 'uppercase',
  },
  statValue: {
    ...typography.caption,
    color: colors.textPrimary,
    fontFamily: 'Inter_600SemiBold',
  },
  statHint: {
    ...typography.caption,
    fontSize: 10,
    color: colors.primary,
    marginTop: 2,
  },
  warning: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginTop: spacing.md,
    backgroundColor: colors.warningLight,
    padding: spacing.md,
    borderRadius: radius.sm,
  },
  warningText: {
    ...typography.caption,
    color: colors.warning,
    flex: 1,
  },
  conflictWarning: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginTop: spacing.md,
    backgroundColor: colors.errorLight,
    padding: spacing.md,
    borderRadius: radius.sm,
  },
  conflictText: {
    ...typography.caption,
    color: colors.error,
    flex: 1,
  },
});
