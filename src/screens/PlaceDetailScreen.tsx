import React, { useCallback, useEffect, useMemo, useRef } from 'react';
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import BottomSheet, {
  BottomSheetBackdrop,
  BottomSheetBackdropProps,
  BottomSheetFooter,
  BottomSheetFooterProps,
  BottomSheetScrollView,
  TouchableOpacity,
} from '@gorhom/bottom-sheet';
import * as Haptics from 'expo-haptics';
import {
  Bookmark,
  CheckCircle2,
  Clock,
  MapPin,
  MinusCircle,
  Plus,
  Share2,
  Star,
  X,
} from 'lucide-react-native';
import { usePlaces } from '../hooks/usePlaces';
import { usePlanStore } from '../store/usePlanStore';
import { useSavedStore } from '../store/useSavedStore';
import { useToastStore } from '../store/useToastStore';
import { toastMessages } from '../utils/toastMessages';
import { RootStackParamList } from '../navigation/types';
import { colors, radius, shadows, spacing, typography } from '../theme';
import { formatDuration } from '../utils/time';
import { formatTagLabel } from '../utils/tags';
import { getPlaceImageUrls } from '../utils/placeImages';
import { track } from '../services/analytics/analytics';
import { CategoryBadge } from '../components/ui/CategoryBadge';
import { EmptyState } from '../components/ui/EmptyState';
import { Button } from '../components/ui/Button';
import { PlaceImageCarousel } from '../components/detail/PlaceImageCarousel';

type PlaceDetailRoute = RouteProp<RootStackParamList, 'PlaceDetail'>;

const SHEET_HEIGHT_RATIO = 0.9;

export function PlaceDetailScreen() {
  const { placeId } = useRoute<PlaceDetailRoute>().params;
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();
  const { height: windowHeight } = useWindowDimensions();
  const bottomSheetRef = useRef<BottomSheet>(null);
  const { placesMap, loading, error, retry } = usePlaces();
  const place = placesMap.get(placeId);

  const isInPlan = usePlanStore((s) => s.isInPlan(placeId));
  const addPlace = usePlanStore((s) => s.addPlace);
  const removePlace = usePlanStore((s) => s.removePlace);
  const isSaved = useSavedStore((s) => s.isSaved(placeId));
  const toggleSaved = useSavedStore((s) => s.toggleSaved);
  const showToast = useToastStore((s) => s.show);

  const snapPoints = useMemo(
    () => [Math.round(windowHeight * SHEET_HEIGHT_RATIO)],
    [windowHeight],
  );
  const galleryImages = useMemo(
    () => (place ? getPlaceImageUrls(place) : []),
    [place],
  );

  const handleClose = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  useEffect(() => {
    if (place) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
  }, [place?.id]);

  const handleTogglePlan = useCallback(() => {
    if (!place) return;

    if (isInPlan) {
      removePlace(place.id);
      showToast(toastMessages.removedFromPlan, { variant: 'undo' });
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
      return;
    }

    addPlace(place.id, place.name);
    showToast(toastMessages.placeAdded(place.name), { variant: 'success' });
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
  }, [place, isInPlan, addPlace, removePlace, showToast]);

  const handleShare = useCallback(() => {
    if (!place) return;
    track('place_detail_shared', { placeId: place.id, name: place.name });
    Haptics.selectionAsync();
    showToast(toastMessages.placeShared(place.name), { variant: 'info' });
  }, [place, showToast]);

  const handleToggleSave = useCallback(() => {
    if (!place) return;

    const saved = toggleSaved(place.id, place.name);
    Haptics.selectionAsync();
    showToast(
      saved
        ? toastMessages.placeSaved(place.name)
        : toastMessages.placeUnsaved(place.name),
      { variant: saved ? 'success' : 'info' },
    );
  }, [place, toggleSaved, showToast]);

  const renderBackdrop = useCallback(
    (props: BottomSheetBackdropProps) => (
      <BottomSheetBackdrop
        {...props}
        disappearsOnIndex={-1}
        appearsOnIndex={0}
        opacity={0.52}
        pressBehavior="close"
      />
    ),
    [],
  );

  const renderFooter = useCallback(
    (props: BottomSheetFooterProps) => {
      if (!place) return null;

      return (
        <BottomSheetFooter {...props} bottomInset={insets.bottom}>
          <View style={styles.footer}>
            <View style={styles.secondaryRow}>
              <View style={styles.secondaryActionWrap}>
                <TouchableOpacity
                  onPress={handleShare}
                  activeOpacity={0.85}
                  style={styles.secondaryAction}
                >
                  <Share2
                    size={18}
                    color={colors.textPrimary}
                    strokeWidth={2}
                  />
                  <Text style={styles.secondaryLabel}>Share</Text>
                </TouchableOpacity>
              </View>

              <View style={styles.secondaryActionWrap}>
                <TouchableOpacity
                  onPress={handleToggleSave}
                  activeOpacity={0.85}
                  style={[
                    styles.secondaryAction,
                    isSaved && styles.secondaryActionSaved,
                  ]}
                >
                  <Bookmark
                    size={18}
                    color={isSaved ? colors.primary : colors.textPrimary}
                    fill={isSaved ? colors.primary : 'transparent'}
                    strokeWidth={2}
                  />
                  <Text
                    style={[
                      styles.secondaryLabel,
                      isSaved && styles.secondaryLabelSaved,
                    ]}
                    numberOfLines={1}
                  >
                    {isSaved ? 'Saved' : 'Save for later'}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>

            <TouchableOpacity
              onPress={handleTogglePlan}
              activeOpacity={0.9}
              style={[
                styles.planButton,
                isInPlan ? styles.planButtonRemove : styles.planButtonAdd,
              ]}
            >
              {isInPlan ? (
                <MinusCircle size={18} color={colors.error} strokeWidth={2.25} />
              ) : (
                <Plus size={18} color="#FFFFFF" strokeWidth={2.5} />
              )}
              <Text
                style={[
                  styles.planButtonLabel,
                  isInPlan
                    ? styles.planButtonLabelRemove
                    : styles.planButtonLabelAdd,
                ]}
              >
                {isInPlan ? 'Remove from Plan' : 'Add to Plan'}
              </Text>
            </TouchableOpacity>
            
          </View>
        </BottomSheetFooter>
      );
    },
    [
      place,
      insets.bottom,
      isInPlan,
      isSaved,
      handleShare,
      handleToggleSave,
      handleTogglePlan,
    ],
  );

  if (loading && !place) {
    return (
      <View style={[styles.centered, { paddingTop: insets.top }]}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  if (error || !place) {
    return (
      <View style={[styles.centered, { paddingTop: insets.top }]}>
        <EmptyState
          title="Place not found"
          description="This place may have been removed or failed to load."
          actionLabel="Go back"
          onAction={handleClose}
        />
        {error ? (
          <Button label="Retry" onPress={retry} variant="secondary" />
        ) : null}
      </View>
    );
  }

  return (
    <View style={[styles.root, { height: windowHeight }]}>
      <BottomSheet
        ref={bottomSheetRef}
        index={0}
        snapPoints={snapPoints}
        topInset={0}
        bottomInset={0}
        enablePanDownToClose
        enableDynamicSizing={false}
        onClose={handleClose}
        backdropComponent={renderBackdrop}
        footerComponent={renderFooter}
        handleIndicatorStyle={styles.handleIndicator}
        backgroundStyle={styles.sheetBackground}
        animateOnMount
      >
        <BottomSheetScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          enableFooterMarginAdjustment
          keyboardShouldPersistTaps="handled"
          nestedScrollEnabled
          overScrollMode="always"
        >
          <PlaceImageCarousel
            images={galleryImages}
            placeName={place.name}
          />

          <View style={styles.body}>
            {isInPlan ? (
              <View style={styles.inPlanBanner}>
                <CheckCircle2
                  size={16}
                  color={colors.success}
                  strokeWidth={2.25}
                />
                <Text style={styles.inPlanText}>On your Jaipur day</Text>
              </View>
            ) : null}

            <View style={styles.headerRow}>
              <CategoryBadge category={place.category} />
              <View style={styles.ratingRow}>
                <Star size={16} color={colors.accent} fill={colors.accent} />
                <Text style={styles.rating}>{place.rating.toFixed(1)}</Text>
              </View>
            </View>

            <Text style={styles.name}>{place.name}</Text>

            <View style={styles.metaGrid}>
              <MetaItem
                icon={<Clock size={16} color={colors.textTertiary} />}
                label={formatDuration(place.estimated_duration_min)}
              />
              <MetaItem
                icon={<MapPin size={16} color={colors.textTertiary} />}
                label={`${place.distance_km} km away`}
              />
              <MetaItem label={place.price_level} />
              <MetaItem label={place.opening_hours} wide />
            </View>

            <Text style={styles.sectionTitle}>About</Text>
            <Text style={styles.description}>{place.description}</Text>
            <Text style={styles.sectionTitle}>Tags</Text>
            <View style={styles.tags}>
              {place.tags.map((tag) => (
                <View key={tag} style={styles.tag}>
                  <Text style={styles.tagText}>{formatTagLabel(tag)}</Text>
                </View>
              ))}
            </View>
          </View>
        </BottomSheetScrollView>

        <View style={styles.sheetCloseOverlay} pointerEvents="box-none">
          <TouchableOpacity
            onPress={handleClose}
            activeOpacity={0.85}
            hitSlop={12}
            accessibilityRole="button"
            accessibilityLabel="Close place details"
            style={styles.closeButton}
          >
            <X size={22} color={colors.textPrimary} />
          </TouchableOpacity>
        </View>
      </BottomSheet>
    </View>
  );
}

function MetaItem({
  icon,
  label,
  wide,
}: {
  icon?: React.ReactNode;
  label: string;
  wide?: boolean;
}) {
  return (
    <View style={[styles.metaItem, wide && styles.metaWide]}>
      {icon}
      <Text style={styles.metaText} numberOfLines={wide ? 2 : 1}>
        {label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  sheetBackground: {
    backgroundColor: colors.surface,
    borderTopLeftRadius: radius.sheet,
    borderTopRightRadius: radius.sheet,
  },
  handleIndicator: {
    width: 40,
    backgroundColor: colors.border,
  },
  centered: {
    flex: 1,
    backgroundColor: colors.background,
    justifyContent: 'center',
    paddingHorizontal: spacing.lg,
  },
  scrollContent: {
    backgroundColor: colors.surface,
    paddingBottom: spacing.md,
  },
  sheetCloseOverlay: {
    position: 'absolute',
    top: spacing.md,
    right: spacing.lg,
    zIndex: 10,
    elevation: 10,
  },
  closeButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadows.elevated,
  },
  body: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    paddingBottom: spacing.xxl + spacing.lg,
    backgroundColor: colors.surface,
  },
  inPlanBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    alignSelf: 'flex-start',
    backgroundColor: colors.successLight,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.full,
    marginBottom: spacing.md,
  },
  inPlanText: {
    ...typography.caption,
    color: colors.success,
    fontFamily: 'Inter_600SemiBold',
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  rating: {
    ...typography.title,
    color: colors.textPrimary,
  },
  name: {
    ...typography.heading,
    color: colors.textPrimary,
    marginBottom: spacing.lg,
  },
  metaGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
    marginBottom: spacing.xxl,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: colors.background,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.sm,
  },
  metaWide: {
    width: '100%',
  },
  metaText: {
    ...typography.caption,
    color: colors.textSecondary,
    flexShrink: 1,
  },
  sectionTitle: {
    ...typography.label,
    color: colors.textTertiary,
    marginBottom: spacing.sm,
    textTransform: 'uppercase',
  },
  description: {
    ...typography.body,
    color: colors.textSecondary,
    marginBottom: spacing.xxl,
  },
  tags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  tag: {
    backgroundColor: colors.background,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: radius.full,
  },
  tagText: {
    ...typography.caption,
    color: colors.textSecondary,
  },
  footer: {
    width: '100%',
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: spacing.lg,
    gap: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    backgroundColor: colors.surface,
  },
  secondaryRow: {
    flexDirection: 'row',
    width: '100%',
    gap: spacing.sm,
  },
  secondaryActionWrap: {
    flex: 1,
    minWidth: 0,
  },
  secondaryAction: {
    width: '100%',
    height: 48,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingHorizontal: 12,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  secondaryActionSaved: {
    backgroundColor: '#F8EDE8',
    borderColor: colors.secondary,
  },
  secondaryLabel: {
    ...typography.caption,
    fontSize: 14,
    fontFamily: 'Inter_600SemiBold',
    color: colors.textPrimary,
    flexShrink: 1,
  },
  secondaryLabelSaved: {
    color: colors.primary,
  },
  planButton: {
    width: '100%',
    height: 48,
    borderRadius: radius.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingHorizontal: 20,
  },
  planButtonAdd: {
    backgroundColor: colors.primary,
  },
  planButtonRemove: {
    backgroundColor: colors.errorLight,
    borderWidth: 1,
    borderColor: colors.error,
  },
  planButtonLabel: {
    ...typography.caption,
    fontSize: 14,
    fontFamily: 'Inter_600SemiBold',
  },
  planButtonLabelAdd: {
    color: '#FFFFFF',
  },
  planButtonLabelRemove: {
    color: colors.error,
  },
});
