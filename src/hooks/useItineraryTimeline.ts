import { useMemo } from 'react';
import { useExploreStore } from '../store/useExploreStore';
import { usePlanStore } from '../store/usePlanStore';
import { Place } from '../types/place';
import { filterPlaces, sortPlaces } from '../utils/filter';
import { buildTimeline } from '../utils/timeline';

export function useFilteredPlaces(places: Place[]) {
  const search = useExploreStore((s) => s.search);
  const category = useExploreStore((s) => s.category);
  const selectedTags = useExploreStore((s) => s.selectedTags);
  const sortField = useExploreStore((s) => s.sortField);
  const sortDirection = useExploreStore((s) => s.sortDirection);

  return useMemo(() => {
    const filtered = filterPlaces(places, search, category, selectedTags);
    return sortPlaces(filtered, sortField, sortDirection);
  }, [places, search, category, selectedTags, sortField, sortDirection]);
}

export function useItineraryTimeline(placesMap: Map<string, Place>) {
  const orderedPlaceIds = usePlanStore((s) => s.orderedPlaceIds);
  const startTimeMinutes = usePlanStore((s) => s.startTimeMinutes);

  return useMemo(
    () => buildTimeline(orderedPlaceIds, placesMap, startTimeMinutes),
    [orderedPlaceIds, placesMap, startTimeMinutes],
  );
}
