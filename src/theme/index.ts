export const colors = {
  primary: '#C45C3E',
  primaryDark: '#9E3F28',
  secondary: '#E8A598',
  accent: '#D4A03C',
  background: '#FBF7F4',
  surface: '#FFFFFF',
  textPrimary: '#1C1410',
  textSecondary: '#6B5E57',
  textTertiary: '#9A8F88',
  border: '#EDE5DF',
  success: '#2D8A5F',
  successLight: '#E8F5EF',
  warning: '#C47A20',
  warningLight: '#FFF4E5',
  error: '#C0392B',
  errorLight: '#FDECEA',
  overlay: 'rgba(28, 20, 16, 0.45)',
  category: {
    landmark: '#8B4A6B',
    restaurant: '#C45C3E',
    cafe: '#7A5C3E',
    activity: '#3D6B8C',
    shopping: '#5C4A8B',
  } as Record<string, string>,
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
  huge: 40,
};

export const radius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  sheet: 24,
  full: 999,
};

export const typography = {
  display: {
    fontFamily: 'PlayfairDisplay_700Bold',
    fontSize: 28,
    lineHeight: 34,
  },
  heading: {
    fontFamily: 'PlayfairDisplay_600SemiBold',
    fontSize: 20,
    lineHeight: 26,
  },
  title: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 17,
    lineHeight: 22,
  },
  body: {
    fontFamily: 'Inter_400Regular',
    fontSize: 15,
    lineHeight: 22,
  },
  caption: {
    fontFamily: 'Inter_500Medium',
    fontSize: 13,
    lineHeight: 18,
  },
  label: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 12,
    lineHeight: 16,
    letterSpacing: 0.5,
  },
};

export const shadows = {
  card: {
    shadowColor: '#1C1410',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  elevated: {
    shadowColor: '#1C1410',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 16,
    elevation: 6,
  },
  dragging: {
    shadowColor: '#1C1410',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.18,
    shadowRadius: 24,
    elevation: 10,
  },
};
