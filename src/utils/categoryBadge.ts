import { colors } from '../theme';
import { CategoryId } from '../types/place';

function hexToRgb(hex: string) {
  const normalized = hex.replace('#', '');
  return {
    r: parseInt(normalized.slice(0, 2), 16),
    g: parseInt(normalized.slice(2, 4), 16),
    b: parseInt(normalized.slice(4, 6), 16),
  };
}

function rgba(hex: string, alpha: number) {
  const { r, g, b } = hexToRgb(hex);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function mixWithWhite(hex: string, colorWeight: number) {
  const { r, g, b } = hexToRgb(hex);
  const mix = (channel: number) =>
    Math.round(255 * (1 - colorWeight) + channel * colorWeight);
  return { r: mix(r), g: mix(g), b: mix(b) };
}

function softOverlayBackground(hex: string) {
  const { r, g, b } = mixWithWhite(hex, 0.14);
  return `rgba(${r}, ${g}, ${b}, 0.78)`;
}

export interface CategoryBadgeColors {
  backgroundColor: string;
  textColor: string;
  borderColor: string;
}

export function getCategoryBadgeColors(
  category: CategoryId,
  overlay = false,
): CategoryBadgeColors {
  const textColor = colors.category[category] ?? colors.primary;

  if (overlay) {
    return {
      backgroundColor: softOverlayBackground(textColor),
      textColor,
      borderColor: rgba(textColor, 0.2),
    };
  }

  return {
    backgroundColor: rgba(textColor, 0.14),
    textColor,
    borderColor: rgba(textColor, 0.22),
  };
}
