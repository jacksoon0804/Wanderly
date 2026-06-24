import { FilterCategoryId, Place } from '../types/place';

export interface TagOption {
  tag: string;
  count: number;
}

export function formatTagLabel(tag: string): string {
  return tag
    .split('-')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ');
}

export function getAvailableTagsForCategory(
  places: Place[],
  category: FilterCategoryId,
): TagOption[] {
  const scoped =
    category === 'all'
      ? places
      : places.filter((place) => place.category === category);

  const counts = new Map<string, number>();

  for (const place of scoped) {
    for (const tag of place.tags) {
      counts.set(tag, (counts.get(tag) ?? 0) + 1);
    }
  }

  return Array.from(counts.entries())
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag));
}
