import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Car } from 'lucide-react-native';
import { colors, spacing, typography } from '../../theme';
import { TRAVEL_GAP_MIN } from '../../utils/constants';

export function TravelGap() {
  return (
    <View style={styles.container}>
      <View style={styles.line} />
      <View style={styles.chip}>
        <Car size={12} color={colors.textTertiary} />
        <Text style={styles.text}>~{TRAVEL_GAP_MIN} min travel</Text>
      </View>
      <View style={styles.line} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 52,
    paddingVertical: spacing.xs,
    gap: spacing.sm,
  },
  line: {
    flex: 1,
    height: 1,
    backgroundColor: colors.border,
    borderStyle: 'dashed',
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
  },
  text: {
    ...typography.caption,
    fontSize: 11,
    color: colors.textTertiary,
  },
});
