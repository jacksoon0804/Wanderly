import React, { useEffect, useRef } from 'react';
import {
  Modal,
  NativeScrollEvent,
  NativeSyntheticEvent,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { X } from 'lucide-react-native';
import { Button } from '../ui/Button';
import { colors, radius, shadows, spacing, typography } from '../../theme';
import { formatTimeFromMinutes } from '../../utils/time';

const ITEM_HEIGHT = 44;
const WHEEL_VISIBLE_ROWS = 5;
const WHEEL_HEIGHT = ITEM_HEIGHT * WHEEL_VISIBLE_ROWS;
const WHEEL_PADDING = ITEM_HEIGHT * Math.floor(WHEEL_VISIBLE_ROWS / 2);

const HOURS = Array.from({ length: 12 }, (_, index) => index + 1);
const MINUTES = Array.from({ length: 60 }, (_, index) => index);
const PERIODS = ['AM', 'PM'] as const;

type Period = (typeof PERIODS)[number];

interface TimeParts {
  hour: number;
  minute: number;
  period: Period;
}

interface StartTimePickerProps {
  visible: boolean;
  value: number;
  onClose: () => void;
  onSelect: (minutes: number) => void;
}

function minutesToParts(totalMinutes: number): TimeParts {
  const hours24 = Math.floor(totalMinutes / 60) % 24;
  const minute = totalMinutes % 60;
  const period: Period = hours24 >= 12 ? 'PM' : 'AM';
  const hour = hours24 % 12 || 12;

  return { hour, minute, period };
}

function partsToMinutes({ hour, minute, period }: TimeParts): number {
  let hours24 = hour % 12;
  if (period === 'PM') {
    hours24 += 12;
  }
  return hours24 * 60 + minute;
}

function padMinute(minute: number) {
  return minute.toString().padStart(2, '0');
}

interface WheelColumnProps<T extends string | number> {
  items: readonly T[];
  value: T;
  onChange: (value: T) => void;
  formatItem: (item: T) => string;
  width?: number;
  visible: boolean;
}

function WheelColumn<T extends string | number>({
  items,
  value,
  onChange,
  formatItem,
  width = 72,
  visible,
}: WheelColumnProps<T>) {
  const scrollRef = useRef<ScrollView>(null);
  const selectedIndex = Math.max(0, items.indexOf(value));
  const isDragging = useRef(false);

  useEffect(() => {
    if (!visible) return;
    const timer = setTimeout(() => {
      if (!isDragging.current) {
        scrollRef.current?.scrollTo({
          y: selectedIndex * ITEM_HEIGHT,
          animated: false,
        });
      }
    }, 50);
    return () => clearTimeout(timer);
  }, [selectedIndex, visible]);

  const snapToOffset = (offsetY: number) => {
    const index = Math.min(
      Math.max(Math.round(offsetY / ITEM_HEIGHT), 0),
      items.length - 1,
    );
    const snappedY = index * ITEM_HEIGHT;
    scrollRef.current?.scrollTo({ y: snappedY, animated: true });
    const next = items[index];
    if (next !== value) {
      onChange(next);
    }
  };

  const handleScrollEnd = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    isDragging.current = false;
    snapToOffset(event.nativeEvent.contentOffset.y);
  };

  return (
    <View style={[styles.wheelColumn, { width }]}>
      <ScrollView
        ref={scrollRef}
        nestedScrollEnabled
        showsVerticalScrollIndicator={false}
        snapToInterval={ITEM_HEIGHT}
        snapToAlignment="start"
        decelerationRate="fast"
        disableIntervalMomentum
        bounces={false}
        scrollEventThrottle={16}
        onScrollBeginDrag={() => {
          isDragging.current = true;
        }}
        onMomentumScrollEnd={handleScrollEnd}
        onScrollEndDrag={handleScrollEnd}
        style={styles.wheelScroll}
        contentContainerStyle={styles.wheelContent}
      >
        {items.map((item) => {
          const selected = item === value;
          return (
            <View key={String(item)} style={styles.wheelItem}>
              <Text style={[styles.wheelText, selected && styles.wheelTextSelected]}>
                {formatItem(item)}
              </Text>
            </View>
          );
        })}
      </ScrollView>
    </View>
  );
}

export function StartTimePicker({
  visible,
  value,
  onClose,
  onSelect,
}: StartTimePickerProps) {
  const insets = useSafeAreaInsets();
  const [draft, setDraft] = React.useState<TimeParts>(() => minutesToParts(value));

  useEffect(() => {
    if (visible) {
      setDraft(minutesToParts(value));
    }
  }, [visible, value]);

  const handleConfirm = () => {
    onSelect(partsToMinutes(draft));
    onClose();
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.backdrop}>
        <Pressable style={StyleSheet.absoluteFill} onPress={onClose} />

        <View
          style={[
            styles.sheet,
            { paddingBottom: Math.max(insets.bottom, spacing.lg) },
          ]}
        >
          <View style={styles.header}>
            <Text style={styles.title}>Day start time</Text>
            <Pressable onPress={onClose} hitSlop={8} style={styles.closeButton}>
              <X size={20} color={colors.textSecondary} />
            </Pressable>
          </View>

          <Text style={styles.subtitle}>
            Trip times are calculated from when you begin your day.
          </Text>

          <Text style={styles.preview}>
            {formatTimeFromMinutes(partsToMinutes(draft))}
          </Text>

          <View style={styles.wheelRow}>
            <View style={styles.selectionOverlay} pointerEvents="none" />
            <WheelColumn
              visible={visible}
              items={HOURS}
              value={draft.hour}
              onChange={(hour) => setDraft((current) => ({ ...current, hour }))}
              formatItem={(hour) => String(hour)}
              width={64}
            />
            <Text style={styles.separator}>:</Text>
            <WheelColumn
              visible={visible}
              items={MINUTES}
              value={draft.minute}
              onChange={(minute) => setDraft((current) => ({ ...current, minute }))}
              formatItem={padMinute}
              width={64}
            />
            <WheelColumn
              visible={visible}
              items={PERIODS}
              value={draft.period}
              onChange={(period) => setDraft((current) => ({ ...current, period }))}
              formatItem={(period) => period}
              width={64}
            />
          </View>

          <Button label="Set start time" onPress={handleConfirm} />
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: colors.overlay,
    justifyContent: 'flex-end',
  },
  sheet: {
    backgroundColor: colors.surface,
    borderTopLeftRadius: radius.sheet,
    borderTopRightRadius: radius.sheet,
    paddingTop: spacing.lg,
    paddingHorizontal: spacing.lg,
    ...shadows.elevated,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.xs,
  },
  title: {
    ...typography.title,
    color: colors.textPrimary,
  },
  closeButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.background,
  },
  subtitle: {
    ...typography.caption,
    color: colors.textSecondary,
    marginBottom: spacing.md,
  },
  preview: {
    ...typography.heading,
    color: colors.primary,
    textAlign: 'center',
    marginBottom: spacing.md,
  },
  wheelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: WHEEL_HEIGHT,
    marginBottom: spacing.lg,
    position: 'relative',
  },
  selectionOverlay: {
    position: 'absolute',
    left: spacing.md,
    right: spacing.md,
    top: WHEEL_PADDING,
    height: ITEM_HEIGHT,
    borderRadius: radius.md,
    backgroundColor: '#F8E8E2',
    borderWidth: 1,
    borderColor: '#F0D4CA',
  },
  wheelColumn: {
    height: WHEEL_HEIGHT,
    overflow: 'hidden',
    zIndex: 1,
  },
  wheelScroll: {
    height: WHEEL_HEIGHT,
  },
  wheelContent: {
    paddingVertical: WHEEL_PADDING,
  },
  wheelItem: {
    height: ITEM_HEIGHT,
    alignItems: 'center',
    justifyContent: 'center',
  },
  wheelText: {
    ...typography.body,
    color: colors.textTertiary,
    fontSize: 20,
  },
  wheelTextSelected: {
    color: colors.textPrimary,
    fontFamily: 'Inter_600SemiBold',
  },
  separator: {
    ...typography.heading,
    color: colors.textPrimary,
    marginHorizontal: spacing.xs,
    zIndex: 1,
  },
});
