import type { PrimitiveRadius as PrimitiveRadiusType } from './types';

export const PrimitiveRadius = {
  none: 0,
  sm: 4,
  md: 8,
  lg: 12,
  xl: 16,
  '2xl': 24,
  full: 9999,
} as const satisfies PrimitiveRadiusType;
