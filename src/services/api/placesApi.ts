import mockData from '../../data/mock_data.json';
import { Category, Place } from '../../types/place';

const LOAD_DELAY_MS = 400;

function simulateDelay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function getPlaces(): Promise<Place[]> {
  await simulateDelay(LOAD_DELAY_MS);
  return mockData.places as Place[];
}

export async function getCategories(): Promise<Category[]> {
  return mockData.categories as Category[];
}

export function getPlacesSync(): Place[] {
  return mockData.places as Place[];
}

export function getCategoriesSync(): Category[] {
  return mockData.categories as Category[];
}
