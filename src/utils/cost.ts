import { Place, PriceLevel } from '../types/place';

const PRICE_ESTIMATES: Record<PriceLevel, number> = {
  Free: 0,
  $: 8,
  $$: 20,
  $$$: 45,
  $$$$: 90,
};

export function estimatePlaceCost(priceLevel: PriceLevel): number {
  return PRICE_ESTIMATES[priceLevel] ?? 0;
}

export function estimateTotalCost(places: Place[]): {
  total: number;
  label: string;
} {
  const total = places.reduce(
    (sum, p) => sum + estimatePlaceCost(p.price_level),
    0,
  );

  let label = 'Budget-friendly';
  if (total > 150) label = 'Splurge day';
  else if (total > 80) label = 'Moderate';
  else if (total > 30) label = 'Affordable';

  return { total, label };
}
