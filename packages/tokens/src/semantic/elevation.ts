import type { PrimitiveTokens } from '../types';
import type { ThemeMode } from '../types';

export interface SemanticElevationLevel {
  shadow: string;
  elevation: number;
}

export interface SemanticElevation {
  none: SemanticElevationLevel;
  sm: SemanticElevationLevel;
  md: SemanticElevationLevel;
  lg: SemanticElevationLevel;
  xl: SemanticElevationLevel;
}

export function createSemanticElevation(
  primitives: PrimitiveTokens,
  mode: ThemeMode,
): SemanticElevation {
  const { elevation: e } = primitives;

  if (mode === 'light') {
    return {
      none: e.none,
      sm: e.sm,
      md: e.md,
      lg: e.lg,
      xl: e.xl,
    };
  }

  return {
    none: e.none,
    sm: { shadow: '0 1px 2px 0 rgba(0, 0, 0, 0.3)', elevation: 1 },
    md: { shadow: '0 4px 6px -1px rgba(0, 0, 0, 0.4)', elevation: 3 },
    lg: { shadow: '0 10px 15px -3px rgba(0, 0, 0, 0.5)', elevation: 6 },
    xl: { shadow: '0 20px 25px -5px rgba(0, 0, 0, 0.6)', elevation: 12 },
  };
}
