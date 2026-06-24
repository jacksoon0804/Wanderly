import { Place, TimelineSummary, ItineraryStop } from '../types/place';
import {
  DEFAULT_START_MINUTES,
  MAX_DAY_MINUTES,
  TRAVEL_GAP_MIN,
} from './constants';
import { estimateTotalCost } from './cost';
import { isVisitOutsideOpeningHours } from './openingHours';

const CATEGORY_LABELS: Record<string, string> = {
  landmark: 'Landmarks',
  restaurant: 'Restaurants',
  cafe: 'Cafes',
  activity: 'Activities',
  shopping: 'Shopping',
};

export function buildTimeline(
  orderedPlaceIds: string[],
  placesMap: Map<string, Place>,
  startMinutes: number = DEFAULT_START_MINUTES,
): TimelineSummary {
  const stops: ItineraryStop[] = [];
  let cursor = startMinutes;
  let totalDurationMin = 0;
  let totalTravelMin = 0;
  const categoryCounts: Record<string, number> = {};

  orderedPlaceIds.forEach((placeId, index) => {
    const place = placesMap.get(placeId);
    if (!place) return;

    if (index > 0) {
      cursor += TRAVEL_GAP_MIN;
      totalTravelMin += TRAVEL_GAP_MIN;
    }

    const start = cursor;
    const end = cursor + place.estimated_duration_min;
    cursor = end;
    totalDurationMin += place.estimated_duration_min;

    const label = CATEGORY_LABELS[place.category] ?? place.category;
    categoryCounts[label] = (categoryCounts[label] ?? 0) + 1;

    const outsideOpeningHours = isVisitOutsideOpeningHours(
      start,
      end,
      place.opening_hours,
    );

    stops.push({
      placeId,
      order: index + 1,
      startMinutes: start,
      endMinutes: end,
      place,
      outsideOpeningHours,
    });
  });

  const places = stops.map((s) => s.place);
  const { label: estimatedCostLabel } = estimateTotalCost(places);
  const openingHoursConflictCount = stops.filter(
    (stop) => stop.outsideOpeningHours,
  ).length;

  return {
    stops,
    totalStops: stops.length,
    totalDurationMin,
    totalTravelMin,
    startMinutes: startMinutes,
    endMinutes: cursor,
    exceedsMaxDuration: totalDurationMin + totalTravelMin > MAX_DAY_MINUTES,
    openingHoursConflictCount,
    categoryCounts,
    estimatedCostLabel,
  };
}
