import { FilterCategoryId, Place, SortDirection, SortField } from '../types/place';

export function filterPlaces(
  places: Place[],
  search: string,
  category: FilterCategoryId,
  selectedTags: string[] = [],
): Place[] {
  const query = search.trim().toLowerCase();

  return places.filter((place) => {
    const matchesCategory =
      category === 'all' || place.category === category;

    if (!matchesCategory) return false;

    const matchesTags =
      selectedTags.length === 0 ||
      selectedTags.some((tag) => place.tags.includes(tag));

    if (!matchesTags) return false;
    if (!query) return true;

    const haystack = [
      place.name,
      place.description,
      ...place.tags,
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(query);
  });
}

export function sortPlaces(
  places: Place[],
  sortField: SortField,
  direction: SortDirection,
): Place[] {
  if (sortField === 'default') return [...places];

  const sorted = [...places];
  const factor = direction === 'asc' ? 1 : -1;

  switch (sortField) {
    case 'rating':
      return sorted.sort((a, b) => (a.rating - b.rating) * factor);
    case 'distance':
      return sorted.sort((a, b) => (a.distance_km - b.distance_km) * factor);
    case 'duration':
      return sorted.sort(
        (a, b) =>
          (a.estimated_duration_min - b.estimated_duration_min) * factor,
      );
    default:
      return sorted;
  }
}
