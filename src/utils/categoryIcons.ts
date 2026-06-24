import {
  Coffee,
  LayoutGrid,
  Landmark,
  LucideIcon,
  ShoppingBag,
  Sparkles,
  UtensilsCrossed,
} from 'lucide-react-native';

const CATEGORY_ICONS: Record<string, LucideIcon> = {
  grid: LayoutGrid,
  landmark: Landmark,
  utensils: UtensilsCrossed,
  coffee: Coffee,
  sparkles: Sparkles,
  'shopping-bag': ShoppingBag,
};

export function getCategoryIcon(icon: string): LucideIcon {
  return CATEGORY_ICONS[icon] ?? LayoutGrid;
}
