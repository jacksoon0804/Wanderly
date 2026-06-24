import { Place } from '../types/place';

const CAROUSEL_COUNT = 4;

/** Repeat the single mock image for carousel dots/swipe until real gallery data exists. */
export function getPlaceImageUrls(place: Place): string[] {
  return Array.from({ length: CAROUSEL_COUNT }, () => place.image_url);
}
