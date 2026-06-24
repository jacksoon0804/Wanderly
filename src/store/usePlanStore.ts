import { create } from 'zustand';
import { DEFAULT_START_MINUTES } from '../utils/constants';
import { loadPlan, savePlan } from '../services/storage/planStorage';
import { track } from '../services/analytics/analytics';

interface PlanState {
  orderedPlaceIds: string[];
  startTimeMinutes: number;
  hydrated: boolean;
  hydrate: () => Promise<void>;
  addPlace: (id: string, placeName?: string) => void;
  removePlace: (id: string) => void;
  reorder: (orderedPlaceIds: string[]) => void;
  restorePlace: (id: string, index: number) => void;
  setStartTimeMinutes: (minutes: number) => void;
  isInPlan: (id: string) => boolean;
  count: () => number;
}

let persistTimer: ReturnType<typeof setTimeout> | null = null;

function schedulePersist(state: Pick<PlanState, 'orderedPlaceIds' | 'startTimeMinutes'>) {
  if (persistTimer) clearTimeout(persistTimer);
  persistTimer = setTimeout(() => {
    savePlan({
      orderedPlaceIds: state.orderedPlaceIds,
      startTimeMinutes: state.startTimeMinutes,
    });
  }, 300);
}

export const usePlanStore = create<PlanState>((set, get) => ({
  orderedPlaceIds: [],
  startTimeMinutes: DEFAULT_START_MINUTES,
  hydrated: false,

  hydrate: async () => {
    const saved = await loadPlan();
    if (saved) {
      set({
        orderedPlaceIds: saved.orderedPlaceIds,
        startTimeMinutes: saved.startTimeMinutes,
        hydrated: true,
      });
    } else {
      set({ hydrated: true });
    }
  },

  addPlace: (id, placeName) => {
    const { orderedPlaceIds } = get();
    if (orderedPlaceIds.includes(id)) return;

    const next = [...orderedPlaceIds, id];
    set({ orderedPlaceIds: next });
    schedulePersist({ orderedPlaceIds: next, startTimeMinutes: get().startTimeMinutes });
    track('explore_place_added', { placeId: id, name: placeName ?? id });
  },

  removePlace: (id) => {
    const next = get().orderedPlaceIds.filter((pid) => pid !== id);
    set({ orderedPlaceIds: next });
    schedulePersist({ orderedPlaceIds: next, startTimeMinutes: get().startTimeMinutes });
    track('plan_item_removed', { placeId: id });
  },

  reorder: (orderedPlaceIds) => {
    set({ orderedPlaceIds });
    schedulePersist({ orderedPlaceIds, startTimeMinutes: get().startTimeMinutes });
    track('plan_item_reordered', { count: orderedPlaceIds.length });
  },

  restorePlace: (id, index) => {
    const current = [...get().orderedPlaceIds];
    current.splice(index, 0, id);
    set({ orderedPlaceIds: current });
    schedulePersist({
      orderedPlaceIds: current,
      startTimeMinutes: get().startTimeMinutes,
    });
  },

  setStartTimeMinutes: (startTimeMinutes) => {
    set({ startTimeMinutes });
    schedulePersist({
      orderedPlaceIds: get().orderedPlaceIds,
      startTimeMinutes,
    });
    track('plan_start_time_changed', { startTimeMinutes });
  },

  isInPlan: (id) => get().orderedPlaceIds.includes(id),

  count: () => get().orderedPlaceIds.length,
}));
