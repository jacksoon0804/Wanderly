import AsyncStorage from '@react-native-async-storage/async-storage';
import { PLAN_STORAGE_KEY } from '../../utils/constants';

export interface PersistedPlan {
  orderedPlaceIds: string[];
  startTimeMinutes: number;
}

export async function loadPlan(): Promise<PersistedPlan | null> {
  try {
    const raw = await AsyncStorage.getItem(PLAN_STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as PersistedPlan;
  } catch {
    return null;
  }
}

export async function savePlan(plan: PersistedPlan): Promise<void> {
  try {
    await AsyncStorage.setItem(PLAN_STORAGE_KEY, JSON.stringify(plan));
  } catch {
    // Silently fail — in-memory state remains
  }
}
