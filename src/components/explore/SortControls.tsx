import React, { useRef, useState } from 'react';
import {
  Modal,
  Pressable,
  StyleSheet,
  Text,
  View,
  ViewStyle,
} from 'react-native';
import { Check, ChevronDown } from 'lucide-react-native';
import { SortDirectionIcon } from './SortDirectionIcon';
import { ViewModeToggle } from './ViewModeToggle';
import { useExploreStore } from '../../store/useExploreStore';
import { SortField } from '../../types/place';
import { colors, radius, shadows, spacing, typography } from '../../theme';

const SORT_OPTIONS: { value: SortField; label: string }[] = [
  { value: 'default', label: 'Default' },
  { value: 'rating', label: 'Rating' },
  { value: 'distance', label: 'Distance' },
  { value: 'duration', label: 'Duration' },
];

const SORT_LABELS: Record<SortField, string> = {
  default: 'Default',
  rating: 'Rating',
  distance: 'Distance',
  duration: 'Duration',
};

export function SortControls() {
  const [open, setOpen] = useState(false);
  const [menuPosition, setMenuPosition] = useState({ top: 0, left: 0, width: 0 });
  const sortButtonRef = useRef<View>(null);
  const sortField = useExploreStore((s) => s.sortField);
  const sortDirection = useExploreStore((s) => s.sortDirection);
  const setSortField = useExploreStore((s) => s.setSortField);
  const toggleSortDirection = useExploreStore((s) => s.toggleSortDirection);

  const sortDisabled = sortField === 'default';

  const openMenu = () => {
    sortButtonRef.current?.measureInWindow((x, y, width, height) => {
      setMenuPosition({ top: y + height + spacing.xs, left: x, width: Math.max(width, 160) });
      setOpen(true);
    });
  };

  const handleSelect = (field: SortField) => {
    setSortField(field);
    setOpen(false);
  };

  return (
    <View style={styles.wrap}>
      <View style={styles.row}>
        <Pressable
          onPress={toggleSortDirection}
          disabled={sortDisabled}
          hitSlop={8}
          style={({ pressed }) => [
            styles.iconButton,
            pressed && !sortDisabled && styles.pressed,
          ]}
        >
          <SortDirectionIcon
            direction={sortDirection}
            disabled={sortDisabled}
          />
        </Pressable>

        <View ref={sortButtonRef} collapsable={false} style={styles.sortAnchor}>
          <Pressable
            onPress={openMenu}
            style={({ pressed }) => [
              styles.sortButton,
              pressed && styles.pressed,
            ]}
          >
            <Text style={styles.sortText}>Sort: {SORT_LABELS[sortField]}</Text>
            <View style={open ? styles.chevronOpen : undefined}>
              <ChevronDown size={14} color={colors.textTertiary} />
            </View>
          </Pressable>
        </View>

        <ViewModeToggle />
      </View>

      <Modal
        visible={open}
        transparent
        animationType="fade"
        onRequestClose={() => setOpen(false)}
      >
        <Pressable style={styles.modalBackdrop} onPress={() => setOpen(false)}>
          <View
            style={[
              styles.dropdown,
              {
                top: menuPosition.top,
                left: menuPosition.left,
                minWidth: menuPosition.width,
              },
            ]}
          >
            {SORT_OPTIONS.map((option) => {
              const isSelected = option.value === sortField;
              return (
                <Pressable
                  key={option.value}
                  onPress={() => handleSelect(option.value)}
                  style={({ pressed }) => [
                    styles.option,
                    isSelected && styles.optionSelected,
                    pressed && styles.pressed,
                  ]}
                >
                  <Text
                    style={[
                      styles.optionText,
                      isSelected && styles.optionTextSelected,
                    ]}
                  >
                    {option.label}
                  </Text>
                  {isSelected && <Check size={16} color={colors.primary} />}
                </Pressable>
              );
            })}
          </View>
        </Pressable>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    marginTop: spacing.sm,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 32,
    gap: spacing.sm,
  },
  iconButton: {
    height: 32,
    paddingRight: spacing.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sortAnchor: {
    justifyContent: 'center',
    flex: 1,
  },
  sortButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    height: 32,
  },
  sortText: {
    ...typography.caption,
    color: colors.textTertiary,
    lineHeight: 18,
    includeFontPadding: false,
  },
  chevronOpen: {
    transform: [{ rotate: '180deg' }],
  },
  modalBackdrop: {
    flex: 1,
  },
  dropdown: {
    position: 'absolute',
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    paddingVertical: spacing.xs,
    ...shadows.elevated,
  } as ViewStyle,
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    gap: spacing.md,
  },
  optionSelected: {
    backgroundColor: colors.background,
  },
  optionText: {
    ...typography.caption,
    color: colors.textSecondary,
  },
  optionTextSelected: {
    color: colors.primary,
    fontFamily: 'Inter_600SemiBold',
  },
  pressed: {
    opacity: 0.85,
  },
});
