export type CategoryId =
  | 'landmark'
  | 'restaurant'
  | 'cafe'
  | 'activity'
  | 'shopping';

export type FilterCategoryId = 'all' | CategoryId;

export type PriceLevel = '$' | '$$' | '$$$' | '$$$$' | 'Free';

export interface Place {
  id: string;
  name: string;
  category: CategoryId;
  rating: number;
  image_url: string;
  estimated_duration_min: number;
  distance_km: number;
  description: string;
  opening_hours: string;
  price_level: PriceLevel;
  tags: string[];
}

export interface Category {
  id: FilterCategoryId;
  label: string;
  icon: string;
}

export type SortField = 'default' | 'rating' | 'distance' | 'duration';
export type SortDirection = 'asc' | 'desc';
export type PlaceViewMode = 'list' | 'grid';

/** @deprecated Use SortField */
export type SortOption = SortField;

export interface ItineraryStop {
  placeId: string;
  order: number;
  startMinutes: number;
  endMinutes: number;
  place: Place;
  outsideOpeningHours: boolean;
}

export interface TimelineSummary {
  stops: ItineraryStop[];
  totalStops: number;
  totalDurationMin: number;
  totalTravelMin: number;
  startMinutes: number;
  endMinutes: number;
  exceedsMaxDuration: boolean;
  openingHoursConflictCount: number;
  categoryCounts: Record<string, number>;
  estimatedCostLabel: string;
}
