import React, { useCallback, useRef, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import DraggableFlatList, {
  OpacityDecorator,
  RenderItemParams,
  ScaleDecorator,
  ShadowDecorator,
} from 'react-native-draggable-flatlist';
import * as Haptics from 'expo-haptics';
import {
  CompositeNavigationProp,
  useFocusEffect,
  useNavigation,
} from '@react-navigation/native';
import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { CalendarDays, MapPin } from 'lucide-react-native';
import { PlanRowAnimation } from '../components/plan/PlanRowAnimation';
import { PlanSummaryStrip } from '../components/plan/PlanSummaryStrip';
import { TimelineItem, TimelineItemPlaceholder } from '../components/plan/TimelineItem';
import { EmptyState } from '../components/ui/EmptyState';
import { Button } from '../components/ui/Button';
import { usePlaces } from '../hooks/usePlaces';
import { useItineraryTimeline } from '../hooks/useItineraryTimeline';
import { usePlanStore } from '../store/usePlanStore';
import { useToastStore } from '../store/useToastStore';
import { toastMessages } from '../utils/toastMessages';
import { colors, shadows, spacing, typography } from '../theme';
import { ItineraryStop } from '../types/place';
import { MainTabParamList, PlanStackParamList, RootStackParamList } from '../navigation/types';

type PlanNav = CompositeNavigationProp<
  NativeStackNavigationProp<PlanStackParamList, 'PlanHome'>,
  CompositeNavigationProp<
    BottomTabNavigationProp<MainTabParamList, 'Plan'>,
    NativeStackNavigationProp<RootStackParamList>
  >
>;

function DragPlaceholder({ index }: { index: number }) {
  return <TimelineItemPlaceholder showTravelGap={index > 0} />;
}

export function PlanScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<PlanNav>();
  const { placesMap, loading } = usePlaces();
  const orderedPlaceIds = usePlanStore((s) => s.orderedPlaceIds);
  const startTimeMinutes = usePlanStore((s) => s.startTimeMinutes);
  const setStartTimeMinutes = usePlanStore((s) => s.setStartTimeMinutes);
  const reorder = usePlanStore((s) => s.reorder);
  const removePlace = usePlanStore((s) => s.removePlace);
  const restorePlace = usePlanStore((s) => s.restorePlace);
  const showToast = useToastStore((s) => s.show);
  const summary = useItineraryTimeline(placesMap);
  const removedRef = useRef<{ id: string; index: number } | null>(null);
  const lastPlaceholderIndex = useRef<number | null>(null);
  const [animToken, setAnimToken] = useState(0);

  useFocusEffect(
    useCallback(() => {
      setAnimToken((token) => token + 1);
    }, []),
  );

  const handleRemove = useCallback(
    (placeId: string, index: number) => {
      removedRef.current = { id: placeId, index };
      removePlace(placeId);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
      showToast(toastMessages.placeRemoved, {
        variant: 'undo',
        actionLabel: 'Undo',
        onAction: () => {
          if (removedRef.current) {
            restorePlace(removedRef.current.id, removedRef.current.index);
            removedRef.current = null;
          }
        },
      });
    },
    [removePlace, restorePlace, showToast],
  );

  const handleDragBegin = useCallback(() => {
    lastPlaceholderIndex.current = null;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
  }, []);

  const handlePlaceholderIndexChange = useCallback((index: number) => {
    if (lastPlaceholderIndex.current === index) {
      return;
    }
    lastPlaceholderIndex.current = index;
    Haptics.selectionAsync();
  }, []);

  const renderItem = useCallback(
    ({ item, drag, isActive, getIndex }: RenderItemParams<ItineraryStop>) => {
      const index = getIndex() ?? item.order - 1;

      return (
        <ScaleDecorator activeScale={1.04}>
          <ShadowDecorator elevation={14} radius={12} opacity={0.18}>
            <OpacityDecorator activeOpacity={0.35}>
              <PlanRowAnimation index={index} animToken={animToken}>
                <TimelineItem
                  stop={item}
                  showTravelGap={index > 0}
                  drag={drag}
                  isActive={isActive}
                  onRemove={() => handleRemove(item.placeId, item.order - 1)}
                />
              </PlanRowAnimation>
            </OpacityDecorator>
          </ShadowDecorator>
        </ScaleDecorator>
      );
    },
    [animToken, handleRemove],
  );

  if (orderedPlaceIds.length === 0) {
    return (
      <View style={[styles.container, { paddingTop: insets.top }]}>
        <Text style={styles.title}>My Plan</Text>
        <EmptyState
          icon={<MapPin size={48} color={colors.primary} />}
          title="Your day is a blank canvas"
          description="Add forts, cafes, and bazaars from Explore."
          actionLabel="Start Exploring"
          onAction={() => navigation.navigate('Explore')}
        />
      </View>
    );
  }

  if (loading || summary.totalStops === 0) {
    return (
      <View style={[styles.container, { paddingTop: insets.top }]}>
        <Text style={styles.title}>My Plan</Text>
        <Text style={styles.subtitle}>Hold and drag to reorder</Text>
      </View>
    );
  }

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <Text style={styles.title}>My Plan</Text>
      <Text style={styles.subtitle}>Hold and drag to reorder</Text>

      <PlanSummaryStrip
        summary={summary}
        startTimeMinutes={startTimeMinutes}
        onStartTimeChange={setStartTimeMinutes}
      />

      <DraggableFlatList
        data={summary.stops}
        keyExtractor={(item) => item.placeId}
        activationDistance={8}
        autoscrollThreshold={80}
        autoscrollSpeed={120}
        animationConfig={{
          damping: 22,
          stiffness: 220,
          mass: 0.35,
        }}
        onDragBegin={handleDragBegin}
        onPlaceholderIndexChange={handlePlaceholderIndexChange}
        onDragEnd={({ data }) => {
          reorder(data.map((stop) => stop.placeId));
          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        }}
        renderPlaceholder={({ index }) => <DragPlaceholder index={index} />}
        renderItem={renderItem}
        containerStyle={styles.list}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />

      <View style={styles.footer}>
        <Button
          label="View Day Summary"
          icon={<CalendarDays size={18} color="#FFFFFF" strokeWidth={2.25} />}
          onPress={() => navigation.navigate('Summary')}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  title: {
    ...typography.display,
    fontSize: 24,
    color: colors.textPrimary,
    paddingHorizontal: spacing.lg,
    marginBottom: 4,
  },
  subtitle: {
    ...typography.caption,
    color: colors.textTertiary,
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.lg,
  },
  list: {
    flex: 1,
  },
  listContent: {
    paddingBottom: spacing.md,
  },
  footer: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: spacing.md,
    backgroundColor: colors.surface,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.border,
    ...shadows.elevated,
  },
});
