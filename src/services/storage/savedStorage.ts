import AsyncStorage from '@react-native-async-storage/async-storage';
import { SAVED_STORAGE_KEY } from '../../utils/constants';

export async function loadSavedPlaceIds(): Promise<string[]> {
  try {
    const raw = await AsyncStorage.getItem(SAVED_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as string[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export async function saveSavedPlaceIds(placeIds: string[]): Promise<void> {
  try {
    await AsyncStorage.setItem(SAVED_STORAGE_KEY, JSON.stringify(placeIds));
  } catch {
    // In-memory state remains
  }
}
