type AnalyticsEvent =
  | 'explore_place_added'
  | 'explore_place_removed'
  | 'plan_item_reordered'
  | 'plan_item_removed'
  | 'plan_start_time_changed'
  | 'summary_viewed'
  | 'summary_share_tapped'
  | 'place_detail_shared'
  | 'place_saved'
  | 'place_unsaved'
  | 'filter_applied';

export function track(
  event: AnalyticsEvent,
  properties?: Record<string, string | number | boolean>,
): void {
  if (__DEV__) {
    console.log(`[analytics] ${event}`, properties ?? {});
  }
}
