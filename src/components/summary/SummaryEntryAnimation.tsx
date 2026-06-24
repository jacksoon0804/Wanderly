import React, { useEffect, useRef } from 'react';
import { ViewStyle } from 'react-native';
import {
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withTiming,
} from 'react-native-reanimated';
import Animated from 'react-native-reanimated';

const STAGGER_MS = 110;
const DURATION_MS = 480;
const OFFSET_Y = 14;

interface SummaryEntryAnimationProps {
  index: number;
  animToken: number;
  children: React.ReactNode;
  style?: ViewStyle;
}

export function SummaryEntryAnimation({
  index,
  animToken,
  children,
  style,
}: SummaryEntryAnimationProps) {
  const opacity = useSharedValue(animToken > 0 ? 0 : 1);
  const translateY = useSharedValue(animToken > 0 ? OFFSET_Y : 0);
  const lastAnimToken = useRef(0);

  useEffect(() => {
    if (animToken === 0 || animToken === lastAnimToken.current) {
      return;
    }

    lastAnimToken.current = animToken;
    const delay = index * STAGGER_MS;
    opacity.value = 0;
    translateY.value = OFFSET_Y;
    opacity.value = withDelay(delay, withTiming(1, { duration: DURATION_MS }));
    translateY.value = withDelay(delay, withTiming(0, { duration: DURATION_MS }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [animToken]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ translateY: translateY.value }],
  }));

  return (
    <Animated.View style={[style, animatedStyle]}>{children}</Animated.View>
  );
}
