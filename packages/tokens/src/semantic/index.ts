import type { PrimitiveTokens, ThemeMode } from '../types';
import { createSemanticColors, type SemanticColors } from './colors';
import { createSemanticTypography, type SemanticTypography } from './typography';
import { createSemanticSpacing, type SemanticSpacing } from './spacing';
import { createSemanticElevation, type SemanticElevation } from './elevation';

export interface SemanticTokens {
  color: SemanticColors;
  typography: SemanticTypography;
  spacing: SemanticSpacing;
  elevation: SemanticElevation;
  radius: PrimitiveTokens['radius'];
  motion: PrimitiveTokens['motion'];
  breakpoints: PrimitiveTokens['breakpoints'];
}

export function createSemanticTokens(
  primitives: PrimitiveTokens,
  mode: ThemeMode,
): SemanticTokens {
  return {
    color: createSemanticColors(primitives, mode),
    typography: createSemanticTypography(primitives),
    spacing: createSemanticSpacing(primitives),
    elevation: createSemanticElevation(primitives, mode),
    radius: primitives.radius,
    motion: primitives.motion,
    breakpoints: primitives.breakpoints,
  };
}

export { createSemanticColors, type SemanticColors } from './colors';
export { createSemanticTypography, type SemanticTypography, type TypographyStyle } from './typography';
export { createSemanticSpacing, type SemanticSpacing } from './spacing';
export { createSemanticElevation, type SemanticElevation } from './elevation';
