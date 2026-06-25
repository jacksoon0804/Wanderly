import React, { useMemo, useRef } from 'react';
import {
  FlatList,
  NativeScrollEvent,
  NativeSyntheticEvent,
  RefreshControl,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import { CompositeNavigationProp, useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { PlaceCard } from '../components/explore/PlaceCard';
import { CategoryFilter } from '../components/explore/CategoryFilter';
import { TagFilter } from '../components/explore/TagFilter';
import { SortControls } from '../components/explore/SortControls';
import { PlanBadge } from '../components/explore/PlanBadge';
import { SearchBar } from '../components/ui/SearchBar';
import { PlaceCardSkeleton } from '../components/ui/Skeleton';
import { EmptyState } from '../components/ui/EmptyState';
import { usePlaces } from '../hooks/usePlaces';
import { useFilteredPlaces } from '../hooks/useItineraryTimeline';
import { useExploreStore } from '../store/useExploreStore';
import { usePlanStore } from '../store/usePlanStore';
import { useToastStore } from '../store/useToastStore';
import { toastMessages } from '../utils/toastMessages';
import { Place } from '../types/place';
import { colors, spacing, typography } from '../theme';
import { MainTabParamList, RootStackParamList } from '../navigation/types';
import { TAB_BAR_HEIGHT } from '../utils/constants';

const GRID_COLUMNS = 2;
const GRID_GUTTER = spacing.md;
const SKELETON_COUNT = { list: 4, grid: 6 } as const;

type ExploreNavigation = CompositeNavigationProp<
  BottomTabNavigationProp<MainTabParamList, 'Explore'>,
  NativeStackNavigationProp<RootStackParamList>
>;

type ListItem = Place | { id: string; skeleton: true };

function isSkeletonItem(item: ListItem): item is { id: string; skeleton: true } {
  return 'skeleton' in item;
}

export function ExploreScreen() {
  const insets = useSafeAreaInsets();
  const { width: windowWidth } = useWindowDimensions();
  const navigation = useNavigation<ExploreNavigation>();
  const { places, loading, error, retry } = usePlaces();
  const filteredPlaces = useFilteredPlaces(places);
  const search = useExploreStore((s) => s.search);
  const setSearch = useExploreStore((s) => s.setSearch);
  const selectedTags = useExploreStore((s) => s.selectedTags);
  const clearTags = useExploreStore((s) => s.clearTags);
  const viewMode = useExploreStore((s) => s.viewMode);
  const scrollOffset = useExploreStore((s) => s.scrollOffset);
  const setScrollOffset = useExploreStore((s) => s.setScrollOffset);
  const isGrid = viewMode === 'grid';
  const listRef = useRef<FlatList<ListItem>>(null);
  const isInPlan = usePlanStore((s) => s.isInPlan);
  const addPlace = usePlanStore((s) => s.addPlace);
  const planCount = usePlanStore((s) => s.count());
  const showToast = useToastStore((s) => s.show);

  const listBottomPadding = TAB_BAR_HEIGHT + insets.bottom + spacing.lg;
  const badgeBottomOffset = TAB_BAR_HEIGHT + insets.bottom + spacing.sm;

  const gridCardWidth = useMemo(
    () => (windowWidth - GRID_GUTTER * 3) / GRID_COLUMNS,
    [windowWidth],
  );

  const skeletonItems = useMemo<ListItem[]>(
    () =>
      Array.from(
        { length: isGrid ? SKELETON_COUNT.grid : SKELETON_COUNT.list },
        (_, index) => ({ id: `skeleton-${index}`, skeleton: true as const }),
      ),
    [isGrid],
  );

  const listData: ListItem[] = loading ? skeletonItems : filteredPlaces;

  const handleAdd = (placeId: string, name: string) => {
    addPlace(placeId, name);
    showToast(toastMessages.placeAdded(name), { variant: 'success' });
  };

  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    setScrollOffset(event.nativeEvent.contentOffset.y);
  };

  const handleListLayout = () => {
    if (scrollOffset > 0) {
      listRef.current?.scrollToOffset({ offset: scrollOffset, animated: false });
    }
  };

  if (error) {
    return (
      <View style={[styles.container, { paddingTop: insets.top }]}>
        <EmptyState
          title="Couldn\u2019t load places"
          description="Check your connection and try again."
          actionLabel="Retry"
          onAction={retry}
        />
      </View>
    );
  }

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.fixedHeader}>
        <View style={styles.header}>
          <Text style={styles.eyebrow}>Jaipur · Today</Text>
          <Text style={styles.title}>Plan your Jaipur day</Text>
          <SearchBar value={search} onChangeText={setSearch} />
          <SortControls />
        </View>
        <CategoryFilter />
        <TagFilter />
      </View>

      <FlatList
        ref={listRef}
        key={viewMode}
        data={listData}
        keyExtractor={(item) => item.id}
        numColumns={isGrid ? GRID_COLUMNS : 1}
        columnWrapperStyle={isGrid ? styles.gridRow : undefined}
        contentContainerStyle={[
          styles.list,
          { paddingTop: spacing.lg, paddingBottom: listBottomPadding },
        ]}
        style={styles.listScroll}
        onScroll={handleScroll}
        scrollEventThrottle={16}
        onLayout={handleListLayout}
        refreshControl={
          <RefreshControl refreshing={false} onRefresh={retry} />
        }
        ListEmptyComponent={
          loading ? null : (
            <EmptyState
              title="No places match"
              description={
                search
                  ? `No results for \u201c${search}\u201d`
                  : selectedTags.length > 0
                    ? 'No places match the selected tags. Try fewer tags or a different category.'
                    : 'Try a different category.'
              }
              actionLabel={
                search
                  ? 'Clear search'
                  : selectedTags.length > 0
                    ? 'Clear tags'
                    : undefined
              }
              onAction={
                search
                  ? () => setSearch('')
                  : selectedTags.length > 0
                    ? clearTags
                    : undefined
              }
            />
          )
        }
        renderItem={({ item }) => (
          <View
            style={
              isGrid
                ? [styles.gridCell, { width: gridCardWidth }]
                : styles.cardRow
            }
          >
            {isSkeletonItem(item) ? (
              <PlaceCardSkeleton variant={viewMode} />
            ) : (
              <PlaceCard
                place={item}
                variant={viewMode}
                inPlan={isInPlan(item.id)}
                onPress={() =>
                  navigation.navigate('PlaceDetail', { placeId: item.id })
                }
                onAdd={() => handleAdd(item.id, item.name)}
              />
            )}
          </View>
        )}
      />

      <PlanBadge
        count={planCount}
        onPress={() => navigation.navigate('Plan')}
        bottomOffset={badgeBottomOffset}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  fixedHeader: {
    zIndex: 10,
    backgroundColor: colors.background,
  },
  header: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.sm,
  },
  eyebrow: {
    ...typography.label,
    color: colors.primary,
    marginBottom: spacing.xs,
    textTransform: 'uppercase',
  },
  title: {
    ...typography.display,
    color: colors.textPrimary,
    marginBottom: spacing.lg,
  },
  listScroll: {
    flex: 1,
  },
  list: {
    paddingBottom: 0,
    flexGrow: 1,
  },
  cardRow: {
    paddingHorizontal: spacing.lg,
  },
  gridRow: {
    paddingHorizontal: GRID_GUTTER,
    justifyContent: 'space-between',
  },
  gridCell: {
    alignSelf: 'flex-start',
  },
});
