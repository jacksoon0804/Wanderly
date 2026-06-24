import React from 'react';
import { StyleSheet, View } from 'react-native';
import { ArrowDown, ArrowUp, ArrowUpDown } from 'lucide-react-native';
import { colors } from '../../theme';
import { SortDirection } from '../../types/place';

interface SortDirectionIconProps {
  direction: SortDirection;
  disabled?: boolean;
  size?: number;
}

export function SortDirectionIcon({
  direction,
  disabled = false,
  size = 16,
}: SortDirectionIconProps) {
  const muted = colors.textTertiary;
  const active = colors.primary;

  if (disabled) {
    return (
      <View style={styles.container}>
        <ArrowUpDown size={size} color={muted} strokeWidth={1.75} />
      </View>
    );
  }

  if (direction === 'asc') {
    return (
      <View style={styles.container}>
        <ArrowUp size={size} color={active} strokeWidth={2.25} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ArrowDown size={size} color={active} strokeWidth={2.25} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: 20,
    height: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
