import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { CommonActions } from '@react-navigation/native';
import * as Haptics from 'expo-haptics';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import { colors, radius, shadows, spacing, typography } from '../theme';
import { TAB_BAR_HEIGHT } from '../utils/constants';

const PRESS_SPRING = { damping: 16, stiffness: 380, mass: 0.6 };

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

type TabItemProps = {
  focused: boolean;
  label: string;
  icon: React.ReactNode;
  badge?: number | string;
  onPress: () => void;
  onLongPress: () => void;
};

function TabItem({
  focused,
  label,
  icon,
  badge,
  onPress,
  onLongPress,
}: TabItemProps) {
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <AnimatedPressable
      accessibilityRole="button"
      accessibilityState={focused ? { selected: true } : {}}
      accessibilityLabel={label}
      onPress={onPress}
      onLongPress={onLongPress}
      onPressIn={() => {
        scale.value = withSpring(0.94, PRESS_SPRING);
      }}
      onPressOut={() => {
        scale.value = withSpring(1, PRESS_SPRING);
      }}
      style={[
        styles.tab,
        focused && styles.tabActive,
        animatedStyle,
      ]}
    >
      <View style={styles.iconWrap}>
        {icon}
        {badge != null && badge !== 0 ? (
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{badge}</Text>
          </View>
        ) : null}
      </View>
      <Text
        style={[
          styles.label,
          { color: focused ? colors.primary : colors.textTertiary },
        ]}
      >
        {label}
      </Text>
    </AnimatedPressable>
  );
}

export function WanderlyTabBar({
  state,
  descriptors,
  navigation,
  insets,
}: BottomTabBarProps) {
  return (
    <View
      style={[
        styles.bar,
        {
          paddingBottom: Math.max(insets.bottom, spacing.sm),
        },
      ]}
    >
      <View style={styles.row}>
        {state.routes.map((route, index) => {
          const { options } = descriptors[route.key];
          const label =
            typeof options.tabBarLabel === 'string'
              ? options.tabBarLabel
              : options.title ?? route.name;
          const isFocused = state.index === index;
          const color = isFocused ? colors.primary : colors.textTertiary;
          const iconSize = 22;

          const onPress = () => {
            const event = navigation.emit({
              type: 'tabPress',
              target: route.key,
              canPreventDefault: true,
            });

            if (!isFocused && !event.defaultPrevented) {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
              navigation.dispatch({
                ...CommonActions.navigate(route.name, route.params),
                target: state.key,
              });
            }
          };

          const onLongPress = () => {
            navigation.emit({
              type: 'tabLongPress',
              target: route.key,
            });
          };

          return (
            <TabItem
              key={route.key}
              focused={isFocused}
              label={label}
              badge={options.tabBarBadge}
              onPress={onPress}
              onLongPress={onLongPress}
              icon={
                options.tabBarIcon
                  ? options.tabBarIcon({
                      focused: isFocused,
                      color,
                      size: iconSize,
                    })
                  : null
              }
            />
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    backgroundColor: colors.surface,
    borderTopColor: colors.border,
    borderTopWidth: StyleSheet.hairlineWidth,
    paddingTop: spacing.sm,
    paddingHorizontal: spacing.md,
    minHeight: TAB_BAR_HEIGHT,
    ...shadows.elevated,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'stretch',
    gap: spacing.sm,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'column',
    gap: 4,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.sm,
    borderRadius: radius.lg,
    backgroundColor: 'transparent',
  },
  tabActive: {
    backgroundColor: '#F8E8E2',
    borderWidth: 1,
    borderColor: '#F0D4CA',
  },
  iconWrap: {
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  label: {
    ...typography.label,
    fontSize: 11,
    textAlign: 'center',
  },
  badge: {
    position: 'absolute',
    top: -6,
    right: -12,
    minWidth: 18,
    height: 18,
    borderRadius: 9,
    paddingHorizontal: 4,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: colors.surface,
  },
  badgeText: {
    ...typography.label,
    fontSize: 10,
    color: colors.surface,
    lineHeight: 12,
  },
});
