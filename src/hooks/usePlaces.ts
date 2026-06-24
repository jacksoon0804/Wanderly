import { useEffect, useMemo, useSyncExternalStore } from 'react';
import { getPlaces } from '../services/api/placesApi';
import { Place } from '../types/place';

type PlacesSnapshot = {
  places: Place[];
  loading: boolean;
  error: string | null;
};

let snapshot: PlacesSnapshot = {
  places: [],
  loading: false,
  error: null,
};

const listeners = new Set<() => void>();
let loadPromise: Promise<void> | null = null;

function emit() {
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function getSnapshot() {
  return snapshot;
}

async function loadPlaces(force = false) {
  if (!force && snapshot.places.length > 0) {
    return;
  }

  if (!force && loadPromise) {
    return loadPromise;
  }

  snapshot = { ...snapshot, loading: true, error: null };
  emit();

  loadPromise = (async () => {
    try {
      const data = await getPlaces();
      snapshot = { places: data, loading: false, error: null };
    } catch {
      snapshot = {
        ...snapshot,
        loading: false,
        error: 'Couldn\u2019t load places',
      };
    }
    emit();
    loadPromise = null;
  })();

  return loadPromise;
}

export function usePlaces() {
  const { places, loading, error } = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getSnapshot,
  );

  useEffect(() => {
    loadPlaces();
  }, []);

  const placesMap = useMemo(
    () => new Map(places.map((place) => [place.id, place])),
    [places],
  );

  return {
    places,
    placesMap,
    loading,
    error,
    retry: () => loadPlaces(true),
  };
}
