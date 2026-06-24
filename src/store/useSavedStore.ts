import { create } from 'zustand';
import {
  loadSavedPlaceIds,
  saveSavedPlaceIds,
} from '../services/storage/savedStorage';
import { track } from '../services/analytics/analytics';

interface SavedState {
  savedPlaceIds: string[];
  hydrated: boolean;
  hydrate: () => Promise<void>;
  toggleSaved: (id: string, placeName?: string) => boolean;
  isSaved: (id: string) => boolean;
}

let persistTimer: ReturnType<typeof setTimeout> | null = null;

function schedulePersist(placeIds: string[]) {
  if (persistTimer) clearTimeout(persistTimer);
  persistTimer = setTimeout(() => {
    saveSavedPlaceIds(placeIds);
  }, 300);
}

export const useSavedStore = create<SavedState>((set, get) => ({
  savedPlaceIds: [],
  hydrated: false,

  hydrate: async () => {
    const savedPlaceIds = await loadSavedPlaceIds();
    set({ savedPlaceIds, hydrated: true });
  },

  toggleSaved: (id, placeName) => {
    const { savedPlaceIds } = get();
    const alreadySaved = savedPlaceIds.includes(id);
    const next = alreadySaved
      ? savedPlaceIds.filter((placeId) => placeId !== id)
      : [...savedPlaceIds, id];

    set({ savedPlaceIds: next });
    schedulePersist(next);
    track(alreadySaved ? 'place_unsaved' : 'place_saved', {
      placeId: id,
      name: placeName ?? id,
    });

    return !alreadySaved;
  },

  isSaved: (id) => get().savedPlaceIds.includes(id),
}));
