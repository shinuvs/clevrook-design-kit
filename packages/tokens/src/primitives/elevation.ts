import type { PrimitiveElevation as PrimitiveElevationType } from './types';

export const PrimitiveElevation = {
  none: {
    shadow: 'none',
    elevation: 0,
  },
  sm: {
    shadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
    elevation: 1,
  },
  md: {
    shadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1)',
    elevation: 3,
  },
  lg: {
    shadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -4px rgba(0, 0, 0, 0.1)',
    elevation: 6,
  },
  xl: {
    shadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)',
    elevation: 12,
  },
} as const satisfies PrimitiveElevationType;
