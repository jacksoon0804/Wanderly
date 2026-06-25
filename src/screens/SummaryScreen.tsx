import React, { useCallback, useEffect, useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { ArrowLeft, Clock, MapPin, Share2, Wallet } from 'lucide-react-native';
import { usePlaces } from '../hooks/usePlaces';
import { useItineraryTimeline } from '../hooks/useItineraryTimeline';
import { usePlanStore } from '../store/usePlanStore';
import { useToastStore } from '../store/useToastStore';
import { colors, radius, shadows, spacing, typography } from '../theme';
import { formatDuration, formatTimeFromMinutes } from '../utils/time';
import { estimateTotalCost } from '../utils/cost';
import { track } from '../services/analytics/analytics';
import { PlanStackParamList } from '../navigation/types';
import { CategoryBadge } from '../components/ui/CategoryBadge';
import { Button } from '../components/ui/Button';
import { ItineraryStop } from '../types/place';
import { SummaryEntryAnimation } from '../components/summary/SummaryEntryAnimation';
import { TripMapPreview } from '../components/summary/TripMapPreview';
import { toastMessages } from '../utils/toastMessages';

const TIMELINE_SECTION_OFFSET = 4;

export function SummaryScreen() {
  const insets = useSafeAreaInsets();
  const navigation =
    useNavigation<NativeStackNavigationProp<PlanStackParamList, 'Summary'>>();
  const { placesMap } = usePlaces();
  const summary = useItineraryTimeline(placesMap);
  const planCount = usePlanStore((s) => s.count());
  const [animToken, setAnimToken] = useState(0);
  const showToast = useToastStore((s) => s.show);

  useFocusEffect(
    useCallback(() => {
      setAnimToken((token) => token + 1);
    }, []),
  );

  useEffect(() => {
    track('summary_viewed', {
      stopCount: summary.totalStops,
      totalMinutes: summary.totalDurationMin,
    });
  }, [summary.totalStops, summary.totalDurationMin]);

  useEffect(() => {
    if (planCount === 0) {
      navigation.goBack();
    }
  }, [planCount, navigation]);

  const places = summary.stops.map((stop) => stop.place);
  const { total: costTotal, label: costLabel } = estimateTotalCost(places);
  const categoryBreakdown = Object.entries(summary.categoryCounts)
    .map(([cat, count]) => `${count} ${cat}`)
    .join(' · ');

  const handleShare = () => {
    track('summary_share_tapped', { stopCount: summary.totalStops });
    showToast(toastMessages.sharePlanSoon, { variant: 'info' });
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <Pressable onPress={() => navigation.goBack()} style={styles.back}>
          <ArrowLeft size={22} color={colors.textPrimary} />
        </Pressable>
        <View>
          <Text style={styles.eyebrow}>Jaipur · Today</Text>
          <Text style={styles.title}>You&apos;re all set</Text>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scroll}>
        <SummaryEntryAnimation index={0} animToken={animToken}>
          <View style={styles.statsRow}>
            <StatCard
              icon={<MapPin size={18} color={colors.primary} />}
              label="Stops"
              value={String(summary.totalStops)}
            />
            <StatCard
              icon={<Clock size={18} color={colors.primary} />}
              label="Duration"
              value={formatDuration(
                summary.totalDurationMin + summary.totalTravelMin,
              )}
            />
            <StatCard
              icon={<Wallet size={18} color={colors.primary} />}
              label="Est. spend"
              value={costTotal > 0 ? `~$${costTotal}` : 'Free'}
              sub={costLabel}
            />
          </View>
        </SummaryEntryAnimation>

        {categoryBreakdown ? (
          <SummaryEntryAnimation index={1} animToken={animToken}>
            <Text style={styles.breakdown}>{categoryBreakdown}</Text>
          </SummaryEntryAnimation>
        ) : null}

        <SummaryEntryAnimation index={2} animToken={animToken}>
          <TripMapPreview stops={summary.stops} />
        </SummaryEntryAnimation>

        <SummaryEntryAnimation index={3} animToken={animToken}>
          <Text style={styles.sectionTitle}>Your timeline</Text>
        </SummaryEntryAnimation>

        <SummaryEntryAnimation
          index={TIMELINE_SECTION_OFFSET}
          animToken={animToken}
        >
          <View style={styles.timelineStart}>
            <View style={styles.dot} />
            <Text style={styles.timeLabel}>
              Start · {formatTimeFromMinutes(summary.startMinutes)}
            </Text>
          </View>
        </SummaryEntryAnimation>

        {summary.stops.map((stop, index) => (
          <SummaryTimelineItem
            key={stop.placeId}
            stop={stop}
            index={TIMELINE_SECTION_OFFSET + 1 + index}
            animToken={animToken}
          />
        ))}

        <SummaryEntryAnimation
          index={TIMELINE_SECTION_OFFSET + 1 + summary.stops.length}
          animToken={animToken}
        >
          <View style={styles.timelineEnd}>
            <View style={[styles.dot, styles.dotEnd]} />
            <Text style={styles.timeLabel}>
              End · {formatTimeFromMinutes(summary.endMinutes)}
            </Text>
          </View>
        </SummaryEntryAnimation>
      </ScrollView>

      <View
        style={[
          styles.footer,
          { paddingBottom: Math.max(spacing.md) },
        ]}
      >
        <Button
          label="Share Plan"
          icon={<Share2 size={18} color="#FFFFFF" strokeWidth={2.25} />}
          onPress={handleShare}
        />
      </View>
    </View>
  );
}

function SummaryTimelineItem({
  stop,
  index,
  animToken,
}: {
  stop: ItineraryStop;
  index: number;
  animToken: number;
}) {
  return (
    <SummaryEntryAnimation index={index} animToken={animToken}>
      <View style={styles.timelineItem}>
        <View style={styles.timelineRail}>
          <View style={styles.timelineLine} />
          <View style={styles.timelineDot} />
        </View>
        <View style={styles.timelineCard}>
          <Text style={styles.stopTime}>
            {formatTimeFromMinutes(stop.startMinutes)} –{' '}
            {formatTimeFromMinutes(stop.endMinutes)}
          </Text>
          <Text style={styles.stopName}>{stop.place.name}</Text>
          <CategoryBadge category={stop.place.category} small />
        </View>
      </View>
    </SummaryEntryAnimation>
  );
}

function StatCard({
  icon,
  label,
  value,
  sub,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  sub?: string;
}) {
  return (
    <View style={styles.statCard}>
      {icon}
      <Text style={styles.statLabel}>{label}</Text>
      <Text style={styles.statValue}>{value}</Text>
      {sub ? <Text style={styles.statSub}>{sub}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.lg,
    gap: spacing.md,
  },
  back: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.border,
  },
  eyebrow: {
    ...typography.label,
    color: colors.primary,
    textTransform: 'uppercase',
  },
  title: {
    ...typography.heading,
    color: colors.textPrimary,
  },
  scroll: {
    paddingHorizontal: spacing.lg,
    paddingBottom: 140,
  },
  statsRow: {
    flexDirection: 'row',
    gap: spacing.md,
    marginBottom: spacing.lg,
  },
  statCard: {
    flex: 1,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    ...shadows.card,
  },
  statLabel: {
    ...typography.label,
    color: colors.textTertiary,
    marginTop: spacing.sm,
    textTransform: 'uppercase',
  },
  statValue: {
    ...typography.title,
    fontSize: 16,
    color: colors.textPrimary,
    marginTop: 2,
  },
  statSub: {
    ...typography.caption,
    fontSize: 11,
    color: colors.textTertiary,
    marginTop: 2,
  },
  breakdown: {
    ...typography.caption,
    color: colors.textSecondary,
    marginBottom: spacing.lg,
    textAlign: 'center',
  },
  sectionTitle: {
    ...typography.label,
    color: colors.textTertiary,
    textTransform: 'uppercase',
    marginTop: spacing.xxl,
    marginBottom: spacing.lg,
  },
  timelineStart: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    marginBottom: spacing.md,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: colors.success,
  },
  dotEnd: {
    backgroundColor: colors.primary,
  },
  timeLabel: {
    ...typography.caption,
    color: colors.textSecondary,
    fontFamily: 'Inter_600SemiBold',
  },
  timelineItem: {
    flexDirection: 'row',
    marginBottom: spacing.md,
  },
  timelineRail: {
    width: 20,
    alignItems: 'center',
  },
  timelineLine: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    width: 2,
    backgroundColor: colors.border,
  },
  timelineDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: colors.primary,
    marginTop: 8,
  },
  timelineCard: {
    flex: 1,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: spacing.md,
    marginLeft: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border,
    gap: 4,
  },
  stopTime: {
    ...typography.caption,
    color: colors.primary,
    fontFamily: 'Inter_600SemiBold',
  },
  stopName: {
    ...typography.title,
    fontSize: 15,
    color: colors.textPrimary,
  },
  timelineEnd: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    marginTop: spacing.sm,
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    backgroundColor: colors.background,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    gap: spacing.sm,
  },
});
