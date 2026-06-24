import React, { useEffect, useRef } from 'react';
import { ViewStyle } from 'react-native';
import { useSharedValue, useAnimatedStyle, withDelay, withTiming } from 'react-native-reanimated';
import Animated from 'react-native-reanimated';

const STAGGER_MS = 140;
const DURATION_MS = 550;
const OFFSET_X = -36;

interface PlanRowAnimationProps {
  index: number;
  animToken: number;
  children: React.ReactNode;
  style?: ViewStyle;
}

export function PlanRowAnimation({
  index,
  animToken,
  children,
  style,
}: PlanRowAnimationProps) {
  const translateX = useSharedValue(0);
  const lastAnimToken = useRef(0);

  useEffect(() => {
    if (animToken === 0 || animToken === lastAnimToken.current) {
      return;
    }

    lastAnimToken.current = animToken;
    const delay = index * STAGGER_MS;
    translateX.value = OFFSET_X;
    translateX.value = withDelay(delay, withTiming(0, { duration: DURATION_MS }));
    // Replay only when the screen is loaded/focused (animToken), not on reorder/remove.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [animToken]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
  }));

  return (
    <Animated.View style={[style, animatedStyle]}>{children}</Animated.View>
  );
}
