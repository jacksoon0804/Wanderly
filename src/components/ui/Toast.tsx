import React, { useEffect } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, {
  FadeInUp,
  FadeOutDown,
} from 'react-native-reanimated';
import { Info, LucideIcon, RotateCcw, Sparkles } from 'lucide-react-native';
import { colors, radius, shadows, spacing, typography } from '../../theme';
import { TAB_BAR_HEIGHT } from '../../utils/constants';
import { ToastVariant, useToastStore } from '../../store/useToastStore';

const VARIANT_CONFIG: Record<
  ToastVariant,
  { icon: LucideIcon; tint: string; soft: string }
> = {
  success: {
    icon: Sparkles,
    tint: colors.success,
    soft: colors.successLight,
  },
  info: {
    icon: Info,
    tint: colors.primary,
    soft: '#F8EDE8',
  },
  undo: {
    icon: RotateCcw,
    tint: colors.warning,
    soft: colors.warningLight,
  },
};

export function Toast() {
  const insets = useSafeAreaInsets();
  const message = useToastStore((s) => s.message);
  const variant = useToastStore((s) => s.variant);
  const actionLabel = useToastStore((s) => s.actionLabel);
  const onAction = useToastStore((s) => s.onAction);
  const hide = useToastStore((s) => s.hide);

  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(hide, actionLabel ? 5500 : 3200);
    return () => clearTimeout(timer);
  }, [message, actionLabel, hide]);

  if (!message) return null;

  const config = VARIANT_CONFIG[variant];
  const Icon = config.icon;

  return (
    <View
      style={[styles.wrapper, { bottom: TAB_BAR_HEIGHT + insets.bottom + 16 }]}
      pointerEvents="box-none"
    >
      <Animated.View
        entering={FadeInUp.springify().damping(18).stiffness(180)}
        exiting={FadeOutDown.duration(180)}
        style={styles.toast}
      >
        <View style={[styles.iconWrap, { backgroundColor: config.soft }]}>
          <Icon size={18} color={config.tint} strokeWidth={2.25} />
        </View>

        <Text style={styles.message}>{message}</Text>

        {actionLabel && onAction ? (
          <Pressable
            onPress={() => {
              onAction();
              hide();
            }}
            style={({ pressed }) => [styles.actionBtn, pressed && styles.pressed]}
          >
            <Text style={[styles.action, { color: config.tint }]}>
              {actionLabel}
            </Text>
          </Pressable>
        ) : null}
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    position: 'absolute',
    left: spacing.lg,
    right: spacing.lg,
    zIndex: 100,
  },
  toast: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    ...shadows.elevated,
  },
  iconWrap: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  message: {
    ...typography.caption,
    fontSize: 14,
    lineHeight: 20,
    color: colors.textPrimary,
    flex: 1,
  },
  actionBtn: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: radius.full,
    backgroundColor: colors.background,
  },
  action: {
    ...typography.caption,
    fontFamily: 'Inter_600SemiBold',
  },
  pressed: {
    opacity: 0.8,
  },
});
